import { Bot } from "grammy";
import dotenv from "dotenv";

dotenv.config();

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error("TELEGRAM_BOT_TOKEN is not set.");
  process.exit(1);
}

const bot = new Bot(token);

bot.command("start", (ctx) => ctx.reply("Welcome to DoggyeBag OrderHub Bot!"));

bot.on("message", (ctx) => ctx.reply("I received your message."));

bot.start();
console.log("Bot is running...");