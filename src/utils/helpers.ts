import { BotContext } from '../bot';
import fs from 'fs';
import path from 'path';

const DOCS_DIR = path.resolve(process.cwd(), 'Documents');

/**
 * Отправляет документ из папки Documents.
 * @param ctx      — контекст Telegraf
 * @param docPath  — относительный путь внутри Documents/, например 'Памятка для курьеров.pdf'
 * @param caption  — текст перед документом (если нужен)
 * @param footer   — если true, добавляет «Для возврата нажмите /home»
 */
export async function sendDocument(
  ctx: BotContext,
  docPath: string,
  caption?: string,
  footer = true
): Promise<void> {
  const fullPath = path.join(DOCS_DIR, docPath);

  if (!fs.existsSync(fullPath)) {
    await ctx.reply(`⚠️ Файл не найден: ${docPath}`);
    return;
  }

  if (caption) {
    await ctx.reply(caption, { parse_mode: 'HTML' });
  }

  await ctx.replyWithDocument({ source: fullPath });

  if (footer) {
    await ctx.reply('Для возврата нажмите /home', { parse_mode: 'HTML' });
  }
}

/**
 * Отправляет inline-кнопку со ссылкой на видео.
 */
export async function sendVideoLink(
  ctx: BotContext,
  title: string,
  videoUrl: string,
  options: { backButton?: boolean; footer?: boolean } = {}
): Promise<void> {
  const { backButton = false, footer = true } = options;

  await ctx.reply(`<b>${title}</b>\nДля просмотра видео перейдите по ссылке:`, {
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [[{ text: 'Смотреть видео', url: videoUrl }]],
    },
  });

  if (footer) {
    await ctx.reply('Для возврата нажмите /home', { parse_mode: 'HTML' });
  }
  if (backButton) {
    await ctx.reply('Для возврата нажмите /back');
  }
}

/**
 * Отправляет inline-кнопку для прохождения теста.
 */
export async function sendTestLink(ctx: BotContext, title: string, url: string): Promise<void> {
  await ctx.reply('Перейдите по ссылке, чтобы пройти тестирование:', {
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [[{ text: title, url }]],
    },
  });
  await ctx.reply('Для возврата в меню нажмите /home');
}

/**
 * Отправляет inline-кнопку для прохождения онлайн-курса.
 */
export async function sendCourseLink(ctx: BotContext, title: string, url: string): Promise<void> {
  await ctx.reply('Перейдите по ссылке, чтобы пройти обучение:', {
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [[{ text: title, url }]],
    },
  });
  await ctx.reply('Для возврата в меню нажмите /home');
}

/** Клавиатура с кнопками текст/видео для разделов */
export function textVideoKeyboard(textLabel: string, videoLabel: string) {
  return {
    keyboard: [[{ text: textLabel }, { text: videoLabel }]],
    resize_keyboard: true as const,
  };
}
