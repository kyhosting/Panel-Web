import simpleGit from "simple-git";
import fs from "fs";
import path from "path";

const V1_REPO = "https://github.com/kyhosting/Fzl-bot.git";
const V2_REPO = "https://github.com/kyhosting/Kifzlbot.git";
const BOTS_DIR = path.join(process.cwd(), "bots");

// Ensure bots directory exists
if (!fs.existsSync(BOTS_DIR)) {
  fs.mkdirSync(BOTS_DIR, { recursive: true });
}

/**
 * Clone a bot repository to the specified folder
 */
export async function cloneRepository(
  version: 1 | 2,
  targetFolder: string
): Promise<{ success: boolean; error?: string }> {
  const repoUrl = version === 1 ? V1_REPO : V2_REPO;
  const git = simpleGit();

  try {
    // Create parent directory if needed
    const parentDir = path.dirname(targetFolder);
    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }

    // Remove existing folder if present
    if (fs.existsSync(targetFolder)) {
      fs.rmSync(targetFolder, { recursive: true, force: true });
    }

    console.log(`Cloning ${version === 1 ? "V1 (NodeJS)" : "V2 (Python)"} to ${targetFolder}...`);
    await git.clone(repoUrl, targetFolder, ["--depth", "1"]);

    // Check anti-rename protection
    const antiRenameCheck = await checkAntiRename(targetFolder);
    if (!antiRenameCheck.valid) {
      // Rollback - delete folder
      fs.rmSync(targetFolder, { recursive: true, force: true });
      return { 
        success: false, 
        error: "Anti-rename check failed: KIFZLDEV identifier removed from repository" 
      };
    }

    return { success: true };
  } catch (error: any) {
    console.error("Clone error:", error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Check for anti-rename protection
 * Scans repo for KIFZLDEV string to ensure developer credit not removed
 */
export async function checkAntiRename(
  folder: string
): Promise<{ valid: boolean; files?: string[] }> {
  const filesToCheck = [
    "index.js",
    "main.js",
    "bot.js",
    "main.py",
    "bot.py",
    "config.js",
    "config.py",
    "package.json",
    "README.md",
  ];

  const foundInFiles: string[] = [];
  
  try {
    for (const file of filesToCheck) {
      const filePath = path.join(folder, file);
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, "utf-8");
        if (content.includes("KIFZLDEV") || content.includes("kifzldev") || content.includes("kyhosting")) {
          foundInFiles.push(file);
        }
      }
    }

    // If found in at least one file, consider it valid
    return { 
      valid: foundInFiles.length > 0,
      files: foundInFiles
    };
  } catch (error: any) {
    console.error("Anti-rename check error:", error.message);
    return { valid: false };
  }
}

/**
 * Pull latest changes for existing bot folder
 */
export async function pullRepository(
  folder: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const git = simpleGit(folder);
    await git.pull();
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Get the bots directory path
 */
export function getBotsDirectory(): string {
  return BOTS_DIR;
}

/**
 * Generate bot folder path
 */
export function getBotFolderPath(userId: string, botId: string): string {
  return path.join(BOTS_DIR, userId, botId);
}
