'use strict';

/** @param { import('../typings/context').ExtendedContext } ctx */
const unmatchedHandler = async ctx => {
  ctx.state[unmatchedHandler.unmatched] = true;
  if (ctx.chat && ctx.chat.type === 'private') {
    await ctx.reply("I couldn't recognise that command. Use /help to see how Infinity Guard works.");
  }
};

unmatchedHandler.unmatched = Symbol('unmatchedHandler.unmatched');
module.exports = unmatchedHandler;
