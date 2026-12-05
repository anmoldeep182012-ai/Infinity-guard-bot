'use strict';

const { managesGroup, migrateGroup, addGroup } = require('../../stores/group');
const { chats = {} } = require('../../utils/config').config;

const leaveUnmanagedHandler = async (ctx, next) => {
  if (!ctx.message) return next();

  if (ctx.message.migrate_from_chat_id) {
    return migrateGroup(ctx.message.migrate_from_chat_id, ctx.chat.id);
  }

  if (ctx.chat.type === 'private' || !ctx.chat.type.endsWith('group')) {
    return next();
  }

  if (Object.values(chats).includes(ctx.chat.id)) return next();

  // Backfill groups that were already hosting the bot before open registration.
  const registered = await managesGroup({ id: ctx.chat.id });
  if (!registered) {
    const link = ctx.chat.username
      ? `https://t.me/${ctx.chat.username.toLowerCase()}`
      : await ctx.exportChatInviteLink().catch(() => '');

    await addGroup({
      id: ctx.chat.id,
      link,
      title: ctx.chat.title || 'Untitled group',
      type: ctx.chat.type,
    });
  }

  return next();
};

module.exports = leaveUnmanagedHandler;
