import { bot } from "./bot";
import { initMongo } from "./database/mongodb";

async function main() {
  await initMongo();

  bot.start();
}

main();