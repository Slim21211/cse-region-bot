import 'dotenv/config';
import { bot } from './setup';

// Локально всегда polling
bot.launch();
console.log('🚀 Бот запущен в режиме polling (локально)');

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
