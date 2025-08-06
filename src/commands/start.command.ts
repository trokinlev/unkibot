import { ObjectId } from "mongodb";
import { AppContext } from "../bot";
import { getDb } from "../database/mongodb";
import { InlineKeyboard } from "grammy";

export interface Card {
  _id: ObjectId;
  text: string;
  userTelegramId: number,
  answerText: string;
  transcription?: string;
  group: string;
  
  example?: string;
  answerExaple?: string;

  answer: boolean;
  createdAt: Date;
}

export const startCommand = async (ctx: AppContext) => {
  ctx.reply(`
📚 Привет! Я помогу тебе отработать нужные вопросы с <b>помощью карточек</b>.

📝 <b>Добавляй свои карточки</b>, повторяй их по системе <b>интервальных повторений</b> и <b>отслеживай прогресс</b>.
`,
    {
      reply_markup: new InlineKeyboard().text("Начать", "start").row().text("Добавить", "add-card"),
      parse_mode: "HTML",
    }
  );
}

// export const questionCommand = async (ctx: AppContext) => {
//   const db = getDb();
//   const collection = db.collection<Question>("questions");

//   const useAnswerFalse = Math.random() < 0.6;

//   const query = {
//     answer: useAnswerFalse,
//     _id: { $nin: cache.data },
//   };

//   let question = await collection
//     .aggregate([
//       { $match: query },
//       { $sample: { size: 1 } },
//     ])
//     .toArray();

//   if (question.length === 0 && useAnswerFalse) {
//     const fallbackQuery = {
//       answer: true,
//       _id: { $nin: cache.data },
//     };

//     question = await collection
//       .aggregate([{ $match: fallbackQuery }, { $sample: { size: 1 } }])
//       .toArray();
//   }

//   if (question.length === 0) {
//     return await ctx.reply("❌ Вопросов больше нет.");
//   }

//   const q = question[0];
//   cache.add(q._id);

//   // 5. Отправляем пользователю
//   await ctx.reply(
//     `
// <b>${q.text}</b>

// [${q.transcription}]
//   `,
//     {
//       parse_mode: "HTML",
//       reply_markup: new InlineKeyboard()
//         .text("🧾Показать перевод", "show_translation " + q._id)
//         .row()
//         .text("Дальше 🔜", "next " + q._id),
//     }
//   );
// };