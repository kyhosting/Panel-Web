import { spawn, ChildProcess, exec } from "child_process";
import path from "path";
import fs from "fs";
import type { Bot, User } from "@shared/schema";
import type { IStorage } from "../storage";
import { storage } from "../storage";
import { cloneRepository, getBotFolderPath } from "./system_github";
import { updateConfig } from "./system_autobind";
import { notifyAdmin } from "./system_notifications";

interface BotProcess {
  botId: string;
  botToken: string;
  folder: string;
  version: 1 | 2;
  process: ChildProcess;
  restartCount: number;
  lastRestart: Date;
}

class ProcessManager {
  private processes: Map<string, BotProcess> = new Map();
  private maxRestarts = 10;
  private storage: IStorage;

  constructor(storage: IStorage) {
    this.storage = storage;
  }

  /**
   * Deploy a new bot (clone, configure, install, start)
   */
  async deployBot(bot: Bot, user: User): Promise<{ folderPath: string; pid: number }> {
    const folderPath = getBotFolderPath(bot.userId, bot.id);
    const version: 1 | 2 = (bot.version === 2) ? 2 : 1;

    console.log(`Deploying bot ${bot.id} (V${version}) to ${folderPath}...`);

    // Clone repository
    const cloneResult = await cloneRepository(version, folderPath);
    if (!cloneResult.success) {
      throw new Error(cloneResult.error || "Failed to clone repository");
    }

    // Update config
    const configResult = await updateConfig(folderPath, bot.botToken, bot.telegramId, version);
    if (!configResult.success) {
      throw new Error(configResult.error || "Failed to update config");
    }

    // Install dependencies
    await this.installDependencies(folderPath, version);

    // Start the bot
    const pid = await this.startBot(bot, folderPath, version);

    return { folderPath, pid };
  }

  /**
   * Install dependencies for bot
   */
  private async installDependencies(folder: string, version: 1 | 2): Promise<void> {
    if (version === 1) {
      // Install npm dependencies for V1
      return new Promise((resolve, reject) => {
        const command = "npm install";
        const timeout = 120000; // 2 min for npm
        const options = { cwd: folder, shell: "/bin/bash" as any, timeout };

        console.log(`[V1] Installing dependencies: ${command} in ${folder}`);

        const proc = exec(command, options, (error: any, stdout: any, stderr: any) => {
          if (error) {
            console.error(`[V1] Install error: ${error.message}`);
            console.error(`[V1] STDERR: ${stderr}`);
            reject(new Error(`Dependency install failed: ${error.message}`));
            return;
          }
          console.log(`[V1] Dependencies installed successfully for ${folder}`);
          if (stdout) console.log(`[V1] Install output: ${stdout.slice(0, 200)}`);
          resolve();
        });

        // Log output in real time
        proc.stdout?.on("data", (data) => {
          console.log(`[V1] Install: ${data.toString().trim()}`);
        });
        proc.stderr?.on("data", (data) => {
          console.log(`[V1] Install output: ${data.toString().trim()}`);
        });
      });
    } else {
      // V2: Create virtual environment and install dependencies
      return new Promise((resolve, reject) => {
        console.log(`[V2] Creating virtual environment in ${folder}`);
        const venvPath = path.join(folder, "venv");

        // Create venv
        const createVenvCmd = `python3 -m venv ${venvPath}`;
        exec(createVenvCmd, { cwd: folder, timeout: 60000 }, (error: any) => {
          if (error) {
            console.error(`[V2] Failed to create venv: ${error.message}`);
            reject(new Error(`Virtual environment creation failed: ${error.message}`));
            return;
          }

          console.log(`[V2] Virtual environment created. Installing dependencies...`);
          
          // Install dependencies in venv
          const pipPath = path.join(venvPath, "bin", "pip");
          const pythonPath = path.join(venvPath, "bin", "python3");
          
          // Install required packages
          const packages = [
            "numpy==1.24.3",
            "python-telegram-bot==20.7",
            "vobject==0.9.6.1",
            "pandas==2.0.3",
            "openpyxl==3.1.2",
            "python-dateutil==2.8.2"
          ];
          
          const installCmd = `${pipPath} install --no-cache-dir ${packages.join(" ")}`;
          const options = { cwd: folder, shell: "/bin/bash" as any, timeout: 180000 };
          
          console.log(`[V2] Installing packages: ${installCmd}`);
          
          const proc = exec(installCmd, options, (error: any, stdout: any, stderr: any) => {
            if (error) {
              console.error(`[V2] Package install error: ${error.message}`);
              console.error(`[V2] STDERR: ${stderr}`);
              reject(new Error(`Package installation failed: ${error.message}`));
              return;
            }
            
            console.log(`[V2] Dependencies installed successfully in virtual environment`);
            if (stdout) console.log(`[V2] Install output: ${stdout.slice(0, 300)}`);
            
            // Verify telegram module
            const verifyCmd = `${pythonPath} -c "import telegram; print('Telegram module OK')"`;
            exec(verifyCmd, { cwd: folder }, (error: any, stdout: any) => {
              if (error) {
                console.error(`[V2] Verification failed: ${error.message}`);
                reject(new Error(`Telegram module verification failed: ${error.message}`));
                return;
              }
              console.log(`[V2] ${stdout.trim()}`);
              resolve();
            });
          });

          // Log output in real time
          proc.stdout?.on("data", (data) => {
            const output = data.toString().trim();
            if (output && !output.includes("Collecting")) console.log(`[V2] Install: ${output}`);
          });
          proc.stderr?.on("data", (data) => {
            const output = data.toString().trim();
            if (output) console.log(`[V2] Install: ${output}`);
          });
        });
      });
    }
  }

  /**
   * Start a bot process
   */
  private async startBot(bot: Bot, folder: string, version: 1 | 2): Promise<number> {
    const botId = bot.id;
    const botToken = bot.botToken;

    // Stop existing process if any
    await this.stopBotById(botId);

    // Determine entry point
    const entryPoints = version === 1 
      ? ["index.js", "main.js", "bot.js", "app.js"]
      : ["main.py", "bot.py", "app.py", "run.py"];

    let entryPoint = "";
    for (const file of entryPoints) {
      if (fs.existsSync(path.join(folder, file))) {
        entryPoint = file;
        break;
      }
    }

    if (!entryPoint) {
      throw new Error(`No entry point found in ${folder}. Available files: ${fs.readdirSync(folder).join(", ")}`);
    }

    // Determine command and args based on version
    let command: string;
    let args: string[];

    if (version === 1) {
      command = "node";
      args = [entryPoint];
    } else {
      // V2: Use venv Python interpreter
      const venvPythonPath = path.join(folder, "venv", "bin", "python3");
      command = venvPythonPath;
      args = [entryPoint];
    }

    console.log(`[${version === 1 ? "V1" : "V2"}] Starting bot ${botId}: ${command} ${args.join(" ")} in ${folder}`);
    console.log(`[${version === 1 ? "V1" : "V2"}] Bot token: ${botToken.slice(0, 10)}...`);

    // Build environment for bot process
    const botEnv = {
      ...process.env,
      BOT_TOKEN: botToken,
      TELEGRAM_BOT_TOKEN: botToken,
    };

    const proc = spawn(command, args, {
      cwd: folder,
      detached: false,
      stdio: ["ignore", "pipe", "pipe"],
      env: botEnv,
    });

    // Handle spawn error (e.g., command not found)
    proc.on("error", (err: any) => {
      console.error(`[${botId}] Spawn error: ${err.message}`);
      // Don't throw here - let the process handle it via exit event
    });

    // Handle output
    proc.stdout?.on("data", (data) => {
      console.log(`[${botId}] STDOUT: ${data.toString().trim()}`);
    });

    proc.stderr?.on("data", (data) => {
      console.log(`[${botId}] STDERR: ${data.toString().trim()}`);
    });

    // Handle exit
    proc.on("exit", async (code) => {
      console.log(`Bot ${botId} exited with code ${code}`);
      const botProcess = this.processes.get(botId);
      
      if (botProcess && code !== 0) {
        // Update bot status to error in database
        try {
          await this.storage.updateBot(botId, { status: "error" });
          console.log(`[${botId}] Status updated to error in database`);
        } catch (err) {
          console.error(`Failed to update bot status to error: ${err}`);
        }

        // Auto-restart logic
        if (botProcess.restartCount < this.maxRestarts) {
          console.log(`Auto-restarting bot ${botId} (attempt ${botProcess.restartCount + 1}/${this.maxRestarts})`);
          setTimeout(async () => {
            try {
              // Use stored bot info for restart
              const mockBot: Bot = {
                id: botProcess.botId,
                botToken: botProcess.botToken,
                userId: "",
                botName: "",
                telegramId: "",
                version: botProcess.version,
                status: "running",
                pid: null,
                restartCount: 0,
                folderPath: botProcess.folder,
                lastStarted: new Date(),
                createdAt: new Date(),
              };
              await this.startBot(mockBot, botProcess.folder, botProcess.version);
              botProcess.restartCount++;
              botProcess.lastRestart = new Date();
            } catch (err) {
              console.error(`Failed to restart bot ${botId}:`, err);
            }
          }, 5000);
        } else {
          // Notify admin of excessive restarts
          await notifyAdmin(`BOT_ERROR: Bot ${botId} exceeded max restarts (${this.maxRestarts})`);
        }
      }
    });

    // Store process reference
    this.processes.set(botId, {
      botId,
      botToken,
      folder,
      version,
      process: proc,
      restartCount: 0,
      lastRestart: new Date(),
    });

    return proc.pid || 0;
  }

  /**
   * Stop a bot by Bot object
   */
  async stopBot(bot: Bot): Promise<void> {
    await this.stopBotById(bot.id);
  }

  /**
   * Stop a bot by ID
   */
  private async stopBotById(botId: string): Promise<void> {
    const botProcess = this.processes.get(botId);
    if (botProcess) {
      try {
        botProcess.process.kill("SIGTERM");
        // Give it time to gracefully shut down
        await new Promise(resolve => setTimeout(resolve, 2000));
        if (!botProcess.process.killed) {
          botProcess.process.kill("SIGKILL");
        }
      } catch (err) {
        console.error(`Error stopping bot ${botId}:`, err);
      }
      this.processes.delete(botId);
    }
  }

  /**
   * Restart a bot
   */
  async restartBot(bot: Bot, user: User): Promise<void> {
    const folderPath = bot.folderPath || getBotFolderPath(bot.userId, bot.id);
    const version = user.premium ? 2 : 1;

    if (!fs.existsSync(folderPath)) {
      // Need to redeploy
      await this.deployBot(bot, user);
    } else {
      await this.startBot(bot, folderPath, version);
    }
  }

  /**
   * Stop all bots for a user
   */
  async stopAllUserBots(userId: string): Promise<void> {
    const entries = Array.from(this.processes.entries());
    for (const [botId] of entries) {
      // We need to check if this bot belongs to the user
      // For now, stop all bots that match the pattern
      if (botId.includes(userId)) {
        await this.stopBotById(botId);
      }
    }
  }

  /**
   * Get running bot count
   */
  getRunningCount(): number {
    return this.processes.size;
  }

  /**
   * Check if a bot is running
   */
  isRunning(botId: string): boolean {
    return this.processes.has(botId);
  }

  /**
   * Verify Python dependencies are available
   */
  private async verifyPythonDependencies(): Promise<boolean> {
    return new Promise((resolve) => {
      // Try to import telegram module to verify it's available
      const verifyCommand = `python3 -c "import telegram; print('OK')"`;
      const timeout = 10000; // 10 sec timeout
      const options = { shell: "/bin/bash" as any, timeout };

      const proc = exec(verifyCommand, options, (error: any, stdout: any) => {
        if (error) {
          console.error(`[V2] Python telegram module NOT found: ${error.message}`);
          resolve(false);
          return;
        }
        if (stdout.includes("OK")) {
          console.log(`[V2] Python telegram module verified successfully`);
          resolve(true);
        } else {
          console.error(`[V2] Python telegram module verification failed`);
          resolve(false);
        }
      });

      proc.stdout?.on("data", (data) => {
        console.log(`[V2] Verify output: ${data.toString().trim()}`);
      });
    });
  }
}

export const processManager = new ProcessManager(storage);
