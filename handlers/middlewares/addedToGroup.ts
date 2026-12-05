import { Context, Middleware } from "telegraf";
import { addGroup } from "../../stores/group";
import { admin } from "../../stores/user";
import { isMaster } from "../../utils/config";

const addedToGroupHandler: Middleware<Context> = async (ctx, next) => {
  const wasAdded = ctx.message?.new_chat_members?.some(
    (user) => user.username === ctx.me
  );

  if (wasAdded && ctx.chat && ctx.chat.type.endsWith("group")) {
    // Group registration is open: any Telegram user may add the bot.
    // Exporting an invite link is optional; failure must not block registration.
    const link = ctx.chat.username
      ? `https://t.me/${ctx.chat.username.toLowerCase()}`
      : await ctx.exportChatInviteLink().catch(() => "");

    const { id, title, type } = ctx.chat;
    await addGroup({
      id,
      link,
      title: title || "Untitled group",
      type,
    });

    // Only the configured owner receives network-admin status automatically.
    if (ctx.from && isMaster(ctx.from)) {
      await admin(ctx.from);
    }

    await ctx.replyWithHTML(
      "∞ <b>Infinity Guard is registered in this group.</b>\n" +
      "Promote the bot to an administrator and grant the permissions it needs for moderation."
    );
  }

  return next();
};

export = addedToGroupHandler;
