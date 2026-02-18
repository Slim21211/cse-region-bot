import { BotContext } from '../bot';
import { ADMIN_IDS } from '../config';

/** Главное меню (/home) */
export async function handleHome(ctx: BotContext): Promise<void> {
  const isAdmin = ADMIN_IDS.includes(ctx.from!.id);

  const keyboard = [
    [{ text: 'Для стажеров' }, { text: 'Базовое обучение' }],
    [{ text: 'МПК' }, { text: 'Просвещение' }],
    [{ text: 'СБП' }, { text: 'Для наставника' }],
    [{ text: 'ВСД / ВПД' }, { text: 'Самоинкассация' }],
    [{ text: 'ТЕСТЫ' }, { text: 'Casarte' }],
    [{ text: 'Система трейсов' }, { text: 'Джамилько' }],
    [{ text: 'Температурные грузы' }, { text: 'Программа "Лучший сотрудник"' }],
    [{ text: 'Акт осмотра/Акт несоответствия' }, { text: 'РЕСТОР' }],
    [{ text: 'Диспетчер' }, { text: 'СТОПы' }],
    [{ text: 'Правила парковки' }, { text: 'Обучение по ошибкам' }],
    [{ text: 'Авито' }, { text: 'Охрана труда' }],
    [{ text: 'Доставка WB' }, { text: 'Обращение с грузом' }],
    [{ text: 'Привязка грузовых мест при сборе. Сдача в ячейку' }, { text: 'Обновление МПК' }],
    [{ text: 'Международное отправление' }],
    ...(isAdmin ? [[{ text: 'Функции для администраторов' }]] : []),
  ];

  await ctx.reply('Выберите раздел:', {
    parse_mode: 'HTML',
    reply_markup: { keyboard, resize_keyboard: true },
  });
}

/** Меню Базового обучения (/back) */
export async function handleBack(ctx: BotContext): Promise<void> {
  const keyboard = [
    [{ text: 'Программа Базового обучения' }],
    [
      { text: 'Начало рабочего дня' },
      { text: 'Расходные материалы' },
    ],
    [
      { text: 'Накладная' },
      { text: 'Доставка лично в руки' },
    ],
    [
      { text: 'Доставка с возвратом' },
      { text: 'Забор за наличные деньги' },
    ],
    [
      { text: 'Завершение рабочего дня' },
      { text: 'Грузы с терморежимом' },
    ],
    [{ text: 'Клиент на особом контроле' }],
    [{ text: 'Тест по базовому обучению' }],
  ];

  await ctx.reply(
    'Выберите интересующий раздел\n\nДля возврата нажмите /home',
    {
      parse_mode: 'HTML',
      reply_markup: { keyboard, resize_keyboard: true },
    }
  );
}
