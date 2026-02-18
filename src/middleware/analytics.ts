import { MiddlewareFn } from 'telegraf';
import { BotContext } from '../bot';
import { logMessage } from '../database/db';

export const analyticsMiddleware: MiddlewareFn<BotContext> = async (
  ctx,
  next
) => {
  if (ctx.message && 'text' in ctx.message) {
    const date = new Date(ctx.message.date * 1000);
    const formatted = date.toLocaleString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    const { id, first_name, last_name } = ctx.from!;
    const text = ctx.message.text;

    console.log(
      `[${formatted}] User ${id} (${first_name} ${last_name ?? ''}): ${text}`
    );
    // fire-and-forget, не блокируем обработку сообщения
    logMessage(id, first_name, last_name, text, formatted).catch(console.error);
  }

  return next();
};
