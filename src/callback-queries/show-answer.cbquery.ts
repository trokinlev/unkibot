import { ObjectId } from "mongodb";
import { AppContext } from "../bot";
import { getDb } from "../database/mongodb";
import { Card } from "../commands/start.command";
import { InlineKeyboard } from "grammy";

export const showAnswerCallbackQuery = async (ctx: AppContext) => {
  await ctx.answerCallbackQuery();
  const cardId = ctx.match?.[1];

  const db = getDb();
  const collection = db.collection("cards");
  const card = await collection.findOne<Card>({ _id: new ObjectId(cardId) });

  if (!card) return;

  let text = `#${card.group}\n${card.text}`;

  text += `\n\nОтвет:\n<b>${card.answerText}</b>`;
  
  if (card.transcription) {
    text += `\n\n[${card.transcription}]`;
  }
    
  if (card.example) {
    text += `\n\n<pre>${card.answerText}</pre>`;
  }


  await ctx.editMessageText(text, {
    reply_markup: new InlineKeyboard().text(
      "Дальше",
      "next " + card._id
    ),
    parse_mode: "HTML",
  });

  await collection.updateOne({ _id: new ObjectId(cardId) }, {$set: { answer: false }});
}
