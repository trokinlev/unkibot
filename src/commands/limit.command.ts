import { AppContext } from "../bot";

export const limitCommand = async (ctx: AppContext) => {
  let limit: number | undefined | string = ctx.message?.text?.split(" ")[1];

  if (typeof limit !== 'string') return await ctx.reply("Error: " + limit);

  limit = parseInt(limit);

  if (ctx.session.cache.limit >= 10) {
    ctx.session.cache.limit = limit;
    await ctx.reply('The limit has been changed to ' + limit);
  } else {
    await ctx.reply('Error: ' + limit);
  }
}