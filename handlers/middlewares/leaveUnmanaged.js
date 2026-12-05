'use strict';

const { managesGroup, migrateGroup } = require('../../stores/group');
const { chats = {} } = require('../../utils/config').config;
const pkg = require('../../package.json');

const caption = `\\
This group is not registered with Infinity Guard.

To use this bot, add it to a group you manage and configure it through the owner account.
`;

const inline_keyboard = [[{
  text: '∞ Infinity Guard',
  url: pkg.homepage,
}]];
const reply_markup = JSON.stringify({ inline_keyboard });

/** @param { import('telegraf').Context } ctx */
const leaveUnmanagedHandler = async (ctx, next) => {
  if (!ctx.message) return next();
  if (ctx.message.migrate_from_chat_id) {
    return migrateGroup(ctx.message.migrate_from_chat_id, ctx.chat.id);
  }

  if (
    ctx.chat.type === 'private' ||
    Object.values(chats).includes(ctx.chat.id) ||
    await managesGroup({ id: ctx.chat.id })
  ) return next();

  try {
    await ctx.replyWithHTML(caption, { reply_markup });
  } catch (err) {
    // The bot may not have permission to send a message.
  }
  await ctx.telegram.leaveChat(ctx.chat.id);
  return next();
};

module.exports = leaveUnmanagedHandler;
