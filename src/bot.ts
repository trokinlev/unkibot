import { Bot, Context, session, SessionFlavor } from "grammy";
import { Conversation, ConversationFlavor, conversations } from "@grammyjs/conversations";
import { composer } from "./composer";
import { ObjectId } from "mongodb";

interface SessionData {
  cache: {
    limit: number;
    data: ObjectId[];
    add(id: ObjectId): void;
  };
}
export type AppContext = ConversationFlavor<
  Context & SessionFlavor<SessionData>
>;
export type AppConversation = Conversation<AppContext, AppContext>;


const bot = new Bot<AppContext>(process.env.BOT_TOKEN!);

function initial(): SessionData {
  return {
    cache: {
      limit: 10,
      data: [],

      add(id: ObjectId) {
        if (this.data.includes(id)) return;

        if (this.data.length > this.limit) {
          this.data.shift();
        }

        this.data.push(id);
      },
    },
  };
}

bot.use(session({ initial }));
bot.use(conversations());
bot.use(composer);

bot.catch((err) => {
  console.error("Ошибка:", err);
});

export { bot };
