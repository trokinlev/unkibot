import { Composer, InlineKeyboard } from "grammy";
import { startCommand } from "./commands/start.command";
import { AppContext } from "./bot";
import { startCallbackQuery } from "./callback-queries/start.cbquery";
import { showAnswerCallbackQuery } from "./callback-queries/show-answer.cbquery";
import { nextCallbackQuery } from "./callback-queries/next.cbquery";
import { createConversation } from "@grammyjs/conversations";
import { addCardConversation } from "./conversations/add-card.conversation";
import { addCardCallbackQuery } from "./callback-queries/add-card.cbquery";

const composer = new Composer<AppContext>();

composer.use(createConversation(addCardConversation, "add-card"));

composer.command("start", startCommand);

composer.callbackQuery("start", startCallbackQuery);
composer.callbackQuery(/^show-answer (\w+)$/, showAnswerCallbackQuery);
composer.callbackQuery(/^next (\w+)$/, nextCallbackQuery);
composer.callbackQuery("add-card", addCardCallbackQuery);

export { composer };
