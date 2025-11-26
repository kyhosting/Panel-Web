import axios from "axios";

const TELEGRAM_API = "https://api.telegram.org/bot";

/**
 * Send a message to a specific Telegram user
 */
export async function sendTelegramMessage(telegramId: string, message: string): Promise<boolean> {
  const token = process.env.ADMIN_NOTIFY_TOKEN;
  
  if (!token) {
    console.error("ADMIN_NOTIFY_TOKEN not configured");
    return false;
  }

  try {
    const url = `${TELEGRAM_API}${token}/sendMessage`;
    const response = await axios.post(url, {
      chat_id: telegramId,
      text: message,
      parse_mode: "HTML",
    });
    
    return response.data.ok === true;
  } catch (error: any) {
    console.error(`Failed to send Telegram message to ${telegramId}:`, error.message);
    return false;
  }
}

/**
 * Notify admin with a message
 */
export async function notifyAdmin(message: string): Promise<boolean> {
  const adminId = process.env.ADMIN_TELEGRAM_ID;
  
  if (!adminId) {
    console.error("ADMIN_TELEGRAM_ID not configured");
    return false;
  }

  const formattedMessage = `[KIFZLDEV BOT CLOUD - ADMIN]\n${message}\n\nTime: ${new Date().toISOString()}`;
  return sendTelegramMessage(adminId, formattedMessage);
}

/**
 * Send notification types
 */
export async function sendNotification(
  type: "BOT_STARTED" | "BOT_ERROR" | "BOT_STOPPED" | "UPGRADE_REQUEST" | "UPGRADE_SUCCESS" | "NEW_USER" | "OTP",
  data: Record<string, any>
): Promise<boolean> {
  let message = "";

  switch (type) {
    case "BOT_STARTED":
      message = `✅ BOT STARTED\nBot: ${data.botName}\nUser: ${data.username}\nVersion: V${data.version}`;
      break;
    case "BOT_ERROR":
      message = `❌ BOT ERROR\nBot: ${data.botName}\nUser: ${data.username}\nError: ${data.error}`;
      break;
    case "BOT_STOPPED":
      message = `⏹️ BOT STOPPED\nBot: ${data.botName}\nUser: ${data.username}`;
      break;
    case "UPGRADE_REQUEST":
      message = `💎 UPGRADE REQUEST\nUser: ${data.username}\nEmail: ${data.email}\nID: ${data.userId}`;
      break;
    case "UPGRADE_SUCCESS":
      message = `🎉 UPGRADE SUCCESS\nUser: ${data.username} upgraded to Premium V2`;
      break;
    case "NEW_USER":
      message = `👤 NEW USER\nUsername: ${data.username}\nEmail: ${data.email}\nMethod: ${data.method}`;
      break;
    case "OTP":
      // OTP is sent to user, not admin
      if (data.telegramId && data.otp) {
        return sendTelegramMessage(
          data.telegramId,
          `[KIFZLDEV BOT CLOUD]\nKode Verifikasi Anda: ${data.otp}\nBerlaku 5 menit.`
        );
      }
      return false;
    default:
      message = JSON.stringify(data);
  }

  return notifyAdmin(message);
}
