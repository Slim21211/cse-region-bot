import { Telegraf, Context, session } from 'telegraf';

// ─── Session shape ────────────────────────────────────────────────────────────

export interface BotSession {
  /** Шаг регистрации */
  regStep?: 'name' | 'surname' | 'city';
  regName?: string;
  regSurname?: string;

  /** Ожидание контента для рассылки (только для admins) */
  awaitingBroadcast?: boolean;
}

export interface BotContext extends Context {
  session: BotSession;
}

// ─── Bot factory ──────────────────────────────────────────────────────────────

const token = process.env.BOT_TOKEN;
if (!token) throw new Error('BOT_TOKEN is not set in environment!');

export const bot = new Telegraf<BotContext>(token);

// Простая in-memory сессия (можно заменить на redis/sqlite при необходимости)
bot.use(session<BotSession, BotContext>({ defaultSession: (): BotSession => ({}) }));
