import type { VercelRequest, VercelResponse } from '@vercel/node';
import '../src/setup'; // регистрирует все обработчики
import { bot } from '../src/setup';

// Vercel вызывает эту функцию на каждый POST от Telegram
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'POST') {
    const secret = process.env.WEBHOOK_SECRET;

    // Проверяем секретный токен, если задан
    if (secret) {
      const incoming = req.headers['x-telegram-bot-api-secret-token'];
      if (incoming !== secret) {
        return res.status(403).send('Forbidden');
      }
    }

    try {
      await bot.handleUpdate(req.body);
      return res.status(200).send('OK');
    } catch (e) {
      console.error('Webhook error:', e);
      return res.status(500).send('Error');
    }
  }

  // GET — health-check
  return res.status(200).send('Bot is alive 🤖');
}
