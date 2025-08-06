import { ObjectId } from "mongodb";
import { AppContext } from "../bot";
import { getDb } from "../database/mongodb";
import { startCallbackQuery } from "./start.cbquery";

export const nextCallbackQuery = async (ctx: AppContext) => {
  await ctx.answerCallbackQuery();
  const cardId = ctx.match?.[1];

  const db = getDb();
  const collection = db.collection("cards");

  await collection.updateOne(
    { _id: new ObjectId(cardId) },
    { $set: { answer: true } }
  );

  await startCallbackQuery(ctx);
}