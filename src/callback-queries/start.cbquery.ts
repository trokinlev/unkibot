import { InlineKeyboard } from "grammy";
import { AppContext } from "../bot";
import { getDb } from "../database/mongodb";
import { Card } from "../commands/start.command";

const findCard = async (ctx: AppContext): Promise<Card | null> => {
  const db = await getDb();
  const collection = db.collection<Card>("cards");
  const isHardMode = Math.random() < 0.8;

  const pipeline = [
    {
      $match: {
        _id: { $nin: ctx.session.cache.data },
        answer: isHardMode ? false : true,
      },
    },
    { $sample: { size: 1 } },
  ];

  const result = await collection.aggregate<Card>(pipeline).toArray();
  const card = result[0] || null;

  if (card) {
    ctx.session.cache.add(card._id);
  }

  return card;
};


export const startCallbackQuery = async (ctx: AppContext) => {
  let card: Card | null;

  try {
    card = await findCard(ctx);

    if (!card) {
      return ctx.reply(`Карточка не найдена!`);
    }
  } catch (err) {
    await ctx.answerCallbackQuery({ text: "Ошибка поиска" });
    return;
  }

  let text = `#${card.group}\n<b>${card.text}</b>`;

  if (card.transcription) {
    text += `\n\n[${card.transcription}]`;
  }
  
  if (card.example) {
    text += `\n\n<pre>${card.example}</pre>`;
  }

  await ctx.reply(text, {
    reply_markup: new InlineKeyboard()
      .text("Показать ответ", "show-answer " + card._id)
      .row()
      .text("Дальше", "start"),
    parse_mode: "HTML",
  });
}