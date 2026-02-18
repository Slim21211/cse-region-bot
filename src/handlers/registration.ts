import { BotContext } from '../bot';
import { findUser, createUser } from '../database/db';

export async function handleStart(ctx: BotContext): Promise<void> {
  const userId = ctx.from!.id;
  const existing = await findUser(userId);

  if (existing) {
    await ctx.reply(
      `Приветствуем, ${existing.name} ${existing.surname}!\n\n Для начала обучения нажмите /home`,
      { parse_mode: 'HTML' }
    );
    return;
  }

  ctx.session.regStep = 'name';
  await ctx.reply(
    'Добро пожаловать в команду компании <i>Курьер Сервис Экспресс!</i>\n\n' +
      'Вы подписались на обучающий бот компании.\n\n' +
      ' Введите ваше имя:',
    { parse_mode: 'HTML' }
  );
}

export async function handleRegistrationStep(
  ctx: BotContext
): Promise<boolean> {
  const step = ctx.session.regStep;
  if (!step) return false;

  const text = (
    ctx.message as import('telegraf/types').Message.TextMessage
  ).text.trim();

  if (step === 'name') {
    ctx.session.regName = text;
    ctx.session.regStep = 'surname';
    await ctx.reply('Введите вашу фамилию:');
    return true;
  }

  if (step === 'surname') {
    ctx.session.regSurname = text;
    ctx.session.regStep = 'city';
    await ctx.reply('Введите ваш город:');
    return true;
  }

  if (step === 'city') {
    const name = ctx.session.regName!;
    const surname = ctx.session.regSurname!;
    const city = text;
    const userId = ctx.from!.id;

    await createUser(userId, name, surname, city);

    delete ctx.session.regStep;
    delete ctx.session.regName;
    delete ctx.session.regSurname;

    await ctx.reply(
      `Спасибо, ${name} ${surname}!\n\n Для начала обучения нажмите /home`,
      { parse_mode: 'HTML' }
    );
    return true;
  }

  return false;
}
