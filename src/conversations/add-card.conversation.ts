import { Conversation } from "@grammyjs/conversations";
import { AppContext, AppConversation } from "../bot";
import { InlineKeyboard } from "grammy";
import { getDb } from "../database/mongodb";
import { Card } from "../commands/start.command";
import { ObjectId } from "mongodb";

export async function addCardConversation(
  conversation: AppConversation,
  ctx: AppContext
) {
  await ctx.reply("Введите текст карточки:");
  const cardTextCtx = await conversation.waitFor("message:text");
  const cardText = cardTextCtx.message.text;

  await ctx.reply("Введите ответ на карточку:");
  const cardAnswerCtx = await conversation.waitFor("message:text");
  const cardAnswer = cardAnswerCtx.message.text;

  await ctx.reply("Введите пример:", {
    reply_markup: new InlineKeyboard().text("Пропустить", "skip_example"),
  });

  let example: string | undefined = undefined;
  const exampleCtx = await conversation.wait();
  if (exampleCtx.message?.text) {
    example = exampleCtx.message.text;
  } else if (exampleCtx.callbackQuery?.data === "skip_example") {
    await exampleCtx.answerCallbackQuery();
    example = undefined;
  }

  await ctx.reply("Введите ответ на пример:", {
    reply_markup: new InlineKeyboard().text(
      "Пропустить",
      "skip_example_answer"
    ),
  });

  let exampleAnswer: string | undefined = undefined;
  const exampleAnswerCtx = await conversation.wait();
  if (exampleAnswerCtx.message?.text) {
    exampleAnswer = exampleAnswerCtx.message.text;
  } else if (exampleAnswerCtx.callbackQuery?.data === "skip_example_answer") {
    await exampleAnswerCtx.answerCallbackQuery();
    exampleAnswer = undefined;
  }

  const collection = getDb().collection<Card>("cards");

  collection.insertOne({
    _id: new ObjectId(),
    userTelegramId: ctx.from?.id!,
    text: cardText,
    answerText: cardAnswer,
    group: "english",
    answer: false,
    createdAt: new Date(),
    example,
    answerExaple: exampleAnswer,
  });

  await ctx.reply("Карточка добавлена!", {
    reply_markup: undefined,
  });
}
