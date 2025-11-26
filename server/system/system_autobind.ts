import fs from "fs";
import path from "path";

/**
 * Config file patterns to detect and update
 */
const CONFIG_PATTERNS = {
  nodeJs: ["config.js", "settings.js", ".env", "config.json"],
  python: ["config.py", "settings.py", ".env"],
};

/**
 * Update bot configuration with token and owner ID
 */
export async function updateConfig(
  folder: string,
  botToken: string,
  telegramId: string,
  version: 1 | 2
): Promise<{ success: boolean; file?: string; error?: string }> {
  const patterns = version === 1 ? CONFIG_PATTERNS.nodeJs : CONFIG_PATTERNS.python;

  for (const filename of patterns) {
    const filePath = path.join(folder, filename);
    
    if (fs.existsSync(filePath)) {
      try {
        // Create backup
        const backupPath = `${filePath}.backup`;
        fs.copyFileSync(filePath, backupPath);

        let content = fs.readFileSync(filePath, "utf-8");
        let updated = false;

        if (filename.endsWith(".js")) {
          // JavaScript config
          content = updateJsConfig(content, botToken, telegramId);
          updated = true;
        } else if (filename.endsWith(".py")) {
          // Python config
          content = updatePyConfig(content, botToken, telegramId);
          updated = true;
        } else if (filename === ".env") {
          // .env file
          content = updateEnvConfig(content, botToken, telegramId);
          updated = true;
        } else if (filename.endsWith(".json")) {
          // JSON config
          content = updateJsonConfig(content, botToken, telegramId);
          updated = true;
        }

        if (updated) {
          fs.writeFileSync(filePath, content, "utf-8");
          console.log(`Updated config file: ${filename}`);
          return { success: true, file: filename };
        }
      } catch (error: any) {
        console.error(`Error updating ${filename}:`, error.message);
        // Restore backup if exists
        const backupPath = `${filePath}.backup`;
        if (fs.existsSync(backupPath)) {
          fs.copyFileSync(backupPath, filePath);
        }
      }
    }
  }

  // If no config found, create one
  try {
    const configFile = version === 1 ? "config.js" : "config.py";
    const configPath = path.join(folder, configFile);
    
    const content = version === 1 
      ? createJsConfig(botToken, telegramId)
      : createPyConfig(botToken, telegramId);
    
    fs.writeFileSync(configPath, content, "utf-8");
    console.log(`Created new config file: ${configFile}`);
    return { success: true, file: configFile };
  } catch (error: any) {
    return { success: false, error: `Failed to create config: ${error.message}` };
  }
}

/**
 * Update JavaScript config content
 */
function updateJsConfig(content: string, botToken: string, telegramId: string): string {
  // Common patterns for bot token
  const tokenPatterns = [
    /BOT_TOKEN\s*[:=]\s*["'][^"']*["']/gi,
    /TOKEN\s*[:=]\s*["'][^"']*["']/gi,
    /botToken\s*[:=]\s*["'][^"']*["']/gi,
    /token\s*[:=]\s*["'][^"']*["']/gi,
  ];

  for (const pattern of tokenPatterns) {
    if (pattern.test(content)) {
      content = content.replace(pattern, (match) => {
        const key = match.split(/[:=]/)[0].trim();
        return `${key}: "${botToken}"`;
      });
      break;
    }
  }

  // Pattern 1: Handle owner object format (V2 bots)
  // owner: { id: 123, username: "..." } → owner: { id: 8317563450, username: "@KIFZLDEV" }
  if (content.includes("owner:") && content.includes("{")) {
    content = content.replace(
      /owner:\s*\{\s*id:\s*\d+/gi,
      `owner: { id: ${telegramId}`
    );
  }

  // Pattern 2: Replace owner array format (V1 bots)
  // owner: [anything] or OWNER_ID: [anything]
  content = content.replace(
    /\b(owner|OWNER_ID|TELEGRAM_ID|ownerId)\s*:\s*\[[^\]]*\]/gi,
    `$1: [${telegramId}]`
  );

  // Pattern 3: Replace owner simple format
  // owner: "number" or owner: 'number' → owner: [number]
  content = content.replace(
    /\b(owner|OWNER_ID|TELEGRAM_ID|ownerId)\s*:\s*["']?\d+["']?/gi,
    `$1: [${telegramId}]`
  );

  return content;
}

/**
 * Update Python config content
 */
function updatePyConfig(content: string, botToken: string, telegramId: string): string {
  // Python patterns
  const tokenPatterns = [
    /BOT_TOKEN\s*=\s*["'][^"']*["']/gi,
    /TOKEN\s*=\s*["'][^"']*["']/gi,
    /bot_token\s*=\s*["'][^"']*["']/gi,
  ];

  const ownerPatterns = [
    /OWNER_ID\s*=\s*["']?\d*["']?/gi,
    /owner_id\s*=\s*["']?\d*["']?/gi,
    /TELEGRAM_ID\s*=\s*["']?\d*["']?/gi,
    /ADMIN_ID\s*=\s*["']?\d*["']?/gi,
  ];

  for (const pattern of tokenPatterns) {
    if (pattern.test(content)) {
      content = content.replace(pattern, (match) => {
        const key = match.split("=")[0].trim();
        return `${key} = "${botToken}"`;
      });
      break;
    }
  }

  for (const pattern of ownerPatterns) {
    if (pattern.test(content)) {
      content = content.replace(pattern, (match) => {
        const key = match.split("=")[0].trim();
        return `${key} = "${telegramId}"`;
      });
      break;
    }
  }

  return content;
}

/**
 * Update .env config content
 */
function updateEnvConfig(content: string, botToken: string, telegramId: string): string {
  const lines = content.split("\n");
  const result: string[] = [];
  let tokenSet = false;
  let ownerSet = false;

  for (const line of lines) {
    let newLine = line;
    
    if (line.match(/^(BOT_TOKEN|TOKEN)=/i)) {
      newLine = `BOT_TOKEN=${botToken}`;
      tokenSet = true;
    } else if (line.match(/^(OWNER_ID|TELEGRAM_ID|ADMIN_ID)=/i)) {
      newLine = `OWNER_ID=${telegramId}`;
      ownerSet = true;
    }
    
    result.push(newLine);
  }

  if (!tokenSet) {
    result.push(`BOT_TOKEN=${botToken}`);
  }
  if (!ownerSet) {
    result.push(`OWNER_ID=${telegramId}`);
  }

  return result.join("\n");
}

/**
 * Update JSON config content
 */
function updateJsonConfig(content: string, botToken: string, telegramId: string): string {
  try {
    const config = JSON.parse(content);
    const telegramIdNum = parseInt(telegramId, 10);
    
    // Try common key names for token
    if ("botToken" in config) config.botToken = botToken;
    if ("token" in config) config.token = botToken;
    if ("BOT_TOKEN" in config) config.BOT_TOKEN = botToken;
    
    // Owner/ID must be array of numbers for .includes() to work
    if ("ownerId" in config) config.ownerId = [telegramIdNum];
    if ("owner" in config) config.owner = [telegramIdNum];
    if ("OWNER_ID" in config) config.OWNER_ID = [telegramIdNum];
    if ("telegramId" in config) config.telegramId = [telegramIdNum];
    
    return JSON.stringify(config, null, 2);
  } catch {
    return content;
  }
}

/**
 * Create new JavaScript config file
 */
function createJsConfig(botToken: string, telegramId: string): string {
  // V2 format: owner object with id and username
  return `// KIFZLDEV BOT CLOUD - Auto-generated config
module.exports = {
  BOT_TOKEN: "${botToken}",
  owner: {
    id: ${telegramId},
    username: "@KIFZLDEV"
  },
  PREFIX: ".",
};
`;
}

/**
 * Create new Python config file
 */
function createPyConfig(botToken: string, telegramId: string): string {
  return `# KIFZLDEV BOT CLOUD - Auto-generated config
BOT_TOKEN = "${botToken}"
OWNER_ID = "${telegramId}"
PREFIX = "."
`;
}
