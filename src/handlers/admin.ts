import { BotContext } from '../bot';
import { ADMIN_IDS } from '../config';
import {
  countUsers,
  createBroadcast,
  deleteUser,
  getAllUserIds,
  getBroadcast,
  getLastBroadcast,
  updateBroadcastProgress,
  updateBroadcastStatus,
  BroadcastContent,
} from '../database/db';
import { Message } from 'telegraf/types';

const pendingBroadcast = new Map<number, BroadcastContent>();

export async function handleSend(ctx: BotContext): Promise<void> {
  if (!ADMIN_IDS.includes(ctx.from!.id)) {
    await ctx.reply('Вы не можете делать рассылку в этом боте');
    return;
  }
  ctx.session.awaitingBroadcast = true;
  await ctx.reply(
    'Отправьте сообщение для рассылки: текст или картинку с подписью.'
  );
}

export async function handleBroadcastInput(ctx: BotContext): Promise<boolean> {
  if (!ctx.session.awaitingBroadcast) return false;
  if (!ADMIN_IDS.includes(ctx.from!.id)) return false;

  const msg = ctx.message as Message;

  if ('photo' in msg && msg.photo) {
    const fileId = msg.photo[msg.photo.length - 1].file_id;
    const caption = msg.caption ?? '';
    pendingBroadcast.set(ctx.from!.id, {
      type: 'photo',
      file_id: fileId,
      caption,
    });
  } else if ('text' in msg && msg.text) {
    pendingBroadcast.set(ctx.from!.id, { type: 'text', text: msg.text });
  } else {
    await ctx.reply('Поддерживаются только текст и фото с подписью.');
    return true;
  }

  ctx.session.awaitingBroadcast = false;
  await ctx.reply(
    'Подтвердите рассылку командой /confirm_send, или отправьте /cancel_send, чтобы отменить.'
  );
  return true;
}

export async function handleConfirmSend(ctx: BotContext): Promise<void> {
  const adminId = ctx.from!.id;
  const content = pendingBroadcast.get(adminId);

  if (!content) {
    await ctx.reply('Отсутствует сообщение для рассылки.');
    return;
  }

  const total = await countUsers();
  const broadcastId = await createBroadcast(adminId, content, total);
  pendingBroadcast.delete(adminId);

  await ctx.reply(`Рассылка запущена для ${total} пользователей.`);
  runBroadcast(ctx, broadcastId).catch((e) =>
    console.error('Broadcast error:', e)
  );
}

export async function handleCancelSend(ctx: BotContext): Promise<void> {
  if (!ADMIN_IDS.includes(ctx.from!.id)) {
    await ctx.reply('Вы не можете отменить рассылку в этом боте.');
    return;
  }
  pendingBroadcast.delete(ctx.from!.id);
  ctx.session.awaitingBroadcast = false;
  await ctx.reply('Рассылка отменена.');
}

export async function handleBroadcastStatus(ctx: BotContext): Promise<void> {
  if (!ADMIN_IDS.includes(ctx.from!.id)) return;

  const row = await getLastBroadcast();
  if (!row) {
    await ctx.reply('Нет данных о рассылках.');
    return;
  }

  const { status, total_users, sent_count, failed_count, blocked_count } = row;

  if (status === 'processing') {
    await ctx.reply(
      `🔄 Рассылка в процессе:\nОтправлено: ${sent_count}/${total_users}\nОшибок: ${failed_count}\nЗаблокировали: ${blocked_count}`
    );
  } else if (status === 'completed') {
    await ctx.reply(
      `✅ Последняя рассылка завершена:\nВсего: ${total_users}\nУспешно: ${sent_count}\nОшибок: ${failed_count}\nЗаблокировали: ${blocked_count}`
    );
  } else {
    await ctx.reply(`Статус рассылки: ${status}`);
  }
}

export async function countActiveUsers(ctx: BotContext): Promise<void> {
  const userIds = await getAllUserIds();
  const total = userIds.length;

  await ctx.reply(
    'Подсчёт активных пользователей начат. Пожалуйста, подождите...'
  );
  const progressMsg = await ctx.reply(
    `Проверено 0 из ${total} пользователей...`
  );

  let active = 0;
  const inactive: number[] = [];

  for (let i = 0; i < userIds.length; i++) {
    const uid = userIds[i];
    try {
      await ctx.telegram.sendChatAction(uid, 'typing');
      active++;
    } catch {
      inactive.push(uid);
    }

    if ((i + 1) % 50 === 0 || i + 1 === total) {
      try {
        await ctx.telegram.editMessageText(
          ctx.chat!.id,
          progressMsg.message_id,
          undefined,
          `Проверено ${i + 1} из ${total} пользователей...`
        );
      } catch {
        /* ignore */
      }
    }

    await sleep(30);
  }

  await Promise.all(inactive.map((uid) => deleteUser(uid)));

  await ctx.reply(
    `Подсчёт завершён!\n\nВсего пользователей: ${total}\nАктивных: ${active}\nУдалено неактивных: ${inactive.length}\n/home`
  );
}

export async function handleAdminMenu(ctx: BotContext): Promise<void> {
  await ctx.reply('Выберите команду:\n\nДля возврата нажмите /home', {
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Отправить сообщение в бот', callback_data: 'admin_send' }],
        [
          {
            text: 'Посчитать активных пользователей',
            callback_data: 'admin_count',
          },
        ],
      ],
    },
  });
}

export async function handleAdminCallbacks(ctx: BotContext): Promise<void> {
  if (!ctx.callbackQuery || !('data' in ctx.callbackQuery)) return;
  const data = ctx.callbackQuery.data;
  await ctx.answerCbQuery();
  if (data === 'admin_send') await handleSend(ctx);
  else if (data === 'admin_count') await countActiveUsers(ctx);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runBroadcast(
  ctx: BotContext,
  broadcastId: number
): Promise<void> {
  const row = await getBroadcast(broadcastId);
  if (!row) return;

  const adminId = row.admin_id;
  const content: BroadcastContent = row.content;
  const userIds = await getAllUserIds();

  await updateBroadcastStatus(broadcastId, 'processing');

  let success = 0;
  let failed = 0;
  let blocked = 0;

  const progressMsg = await ctx.telegram.sendMessage(
    adminId,
    `Начинаю рассылку для ${userIds.length} пользователей...`
  );

  for (let i = 0; i < userIds.length; i++) {
    const uid = userIds[i];
    try {
      if (content.type === 'text') {
        await ctx.telegram.sendMessage(uid, content.text!);
      } else if (content.type === 'photo') {
        await ctx.telegram.sendPhoto(uid, content.file_id!, {
          caption: content.caption,
        });
      }
      success++;
    } catch (e: any) {
      const errMsg = e?.message ?? '';
      if (
        errMsg.includes('bot was blocked by the user') ||
        errMsg.includes('user is deactivated')
      ) {
        blocked++;
        await deleteUser(uid);
      }
      failed++;
    }

    if ((i + 1) % 50 === 0) {
      try {
        const pct = (((i + 1) / userIds.length) * 100).toFixed(1);
        await ctx.telegram.editMessageText(
          adminId,
          progressMsg.message_id,
          undefined,
          `Отправлено ${i + 1}/${userIds.length} (${pct}%)\nУспешно: ${success}\nОшибок: ${failed}\nЗаблокировали: ${blocked}`
        );
      } catch {
        /* ignore */
      }
      await updateBroadcastProgress(broadcastId, success, failed, blocked);
    }

    await sleep(50);
  }

  await updateBroadcastStatus(broadcastId, 'completed');
  await updateBroadcastProgress(broadcastId, success, failed, blocked);

  try {
    await ctx.telegram.deleteMessage(adminId, progressMsg.message_id);
  } catch {
    /* ignore */
  }

  await ctx.telegram.sendMessage(
    adminId,
    `✅ Рассылка завершена.\n\nВсего пользователей: ${userIds.length}\nУспешно: ${success}\nОшибок: ${failed}\nЗаблокировали бота: ${blocked}\n/home`
  );
}
