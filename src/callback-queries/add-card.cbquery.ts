import { AppContext } from "../bot";

export const addCardCallbackQuery = async (ctx: AppContext) => {
  await ctx.conversation.enter("add-card");
}