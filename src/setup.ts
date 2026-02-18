import { bot } from './bot';
import { analyticsMiddleware } from './middleware/analytics';
import { handleStart, handleRegistrationStep } from './handlers/registration';
import { handleHome, handleBack } from './handlers/home';
import {
  handleSend,
  handleConfirmSend,
  handleCancelSend,
  handleBroadcastStatus,
  handleBroadcastInput,
  handleAdminMenu,
  handleAdminCallbacks,
} from './handlers/admin';
import { handleContentMessage } from './handlers/content';

// Middleware
bot.use(analyticsMiddleware);

// Команды
bot.command('start', handleStart);
bot.command('home', handleHome);
bot.command('back', handleBack);
bot.command('send', handleSend);
bot.command('confirm_send', handleConfirmSend);
bot.command('cancel_send', handleCancelSend);
bot.command('broadcast_status', handleBroadcastStatus);

// Callback-запросы (admin inline-кнопки)
bot.on('callback_query', handleAdminCallbacks);

// Текстовые сообщения: регистрация → рассылка → контент
bot.on('message', async (ctx, next) => {
  if (await handleRegistrationStep(ctx)) return;
  if (await handleBroadcastInput(ctx)) return;

  if ('text' in ctx.message && ctx.message.text === 'Функции для администраторов') {
    await handleAdminMenu(ctx);
    return;
  }

  if (await handleContentMessage(ctx)) return;

  return next();
});

// Fallback
bot.on('text', async (ctx) => {
  await ctx.reply(
    'Для возврата в начало нажмите /home\n\n' +
      'Если у Вас возникли вопросы, ответы на которые Вы не нашли в этом боте, ' +
      'обратитесь в Отдел обучения и развития\n\n' +
      'Для продолжения работы переключите клавиатуру на кнопки и выберите один из разделов ниже:'
  );
});

export { bot };
