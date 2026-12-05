import { Context, Middleware } from "telegraf";
import { addGroup } from "../../stores/group";
import { admin } from "../../stores/user";
import { isMaster } from "../../utils/config";

const addedToGroupHandler: Middleware<Context> = async (ctx, next) => {
  const wasAdded = ctx.message?.new_chat_members?.some(
    (user) => user.username === ctx.me
  );
  if (wasAdded && isMaster(ctx.from)) {
    await admin(ctx.from!);
    const link = ctx.chat!.username
      ? `https://t.me/${ctx.chat!.username.toLowerCase()}`
      : await ctx.exportChatInviteLink().catch(() => "");
    if (!link) {
      await ctx.replyWithHTML(
        "⚠️ <b>Infinity Guard could not export this group's invite link.</b>\n" +
          "The group may not appear in /groups. Grant invite-link permissions and run /showgroup."
      );
    }
    const { id, title, type } = ctx.chat!;
    await addGroup({ id, link, title, type });
    await ctx.replyWithHTML(
      "∞ <b>Infinity Guard is ready to help manage this group.</b>"
    );
  }
  return next();
};

export = addedToGroupHandler;
