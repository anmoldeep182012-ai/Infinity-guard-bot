'use strict';

const { Markup } = require('telegraf');
const { homepage } = require('../../package.json');

const message = `\\
Hello. I'm <b>Infinity Guard</b>.

I help group admins keep their communities organised and protected with moderation tools, anti-spam checks and network-wide administration.

Use /commands to explore what I can do.

Add me to your group as an administrator and grant the permissions needed for moderation.
`;

/** @param { import('../../typings/context').ExtendedContext } ctx */
const helpHandler = ctx => {
  if (ctx.chat.type !== 'private') return null;
  return ctx.replyWithHTML(
    message,
    Markup.inlineKeyboard([
      Markup.button.url('∞ Infinity Guard source', homepage),
    ]),
  );
};

module.exports = helpHandler;
