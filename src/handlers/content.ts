import { BotContext } from '../bot';
import { sendDocument, sendVideoLink, sendTestLink, sendCourseLink } from '../utils/helpers';

// ─── Утилита: меню с кнопками текст/видео ─────────────────────────────────────

async function textVideoMenu(
  ctx: BotContext,
  title: string,
  textBtn: string,
  videoBtn: string
): Promise<void> {
  await ctx.reply(
    `<b><i>${title}</i></b>\n\nВыберите формат обучающего материала:\n\nДля возврата в начало нажмите /home\n\nДля возврата к списку разделов нажмите /back`,
    {
      parse_mode: 'HTML',
      reply_markup: {
        keyboard: [[{ text: textBtn }, { text: videoBtn }]],
        resize_keyboard: true,
      },
    }
  );
}

// ─── Главный обработчик текстовых сообщений ────────────────────────────────────

/**
 * Обрабатывает все текстовые сообщения, соответствующие пунктам меню.
 * Возвращает true, если сообщение было обработано.
 */
export async function handleContentMessage(ctx: BotContext): Promise<boolean> {
  if (!ctx.message || !('text' in ctx.message)) return false;
  const text = ctx.message.text;
  const chatId = ctx.chat!.id;

  switch (text) {
    // ── Для стажёров ──────────────────────────────────────────────────────────
    case 'Для стажеров':
      await ctx.reply('Выберите интересующий раздел\n\nДля возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [[{ text: 'Памятка стажера' }]],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Памятка стажера':
      await sendDocument(ctx, 'Памятка для курьеров и водителей.pdf', 'Ознакомьтесь с памяткой для стажеров:');
      return true;

    // ── Базовое обучение ──────────────────────────────────────────────────────
    case 'Базовое обучение':
      await ctx.reply('Выберите интересующий раздел\n\nДля возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Программа Базового обучения' }],
            [{ text: 'Начало рабочего дня' }, { text: 'Расходные материалы' }],
            [{ text: 'Накладная' }, { text: 'Доставка лично в руки' }],
            [{ text: 'Доставка с возвратом' }, { text: 'Забор за наличные деньги' }],
            [{ text: 'Завершение рабочего дня' }, { text: 'Грузы с терморежимом' }],
            [{ text: 'Клиент на особом контроле' }],
            [{ text: 'Тест по базовому обучению' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Программа Базового обучения':
      await sendDocument(ctx, 'study_program.pdf', 'Ознакомьтесь с программой базового обучения:');
      return true;

    case 'Начало рабочего дня':
      await textVideoMenu(ctx, 'Начало рабочего дня', 'Начало рабочего дня (текст)', 'Начало рабочего дня (видео)');
      return true;

    case 'Начало рабочего дня (текст)':
      await sendDocument(ctx, 'start_day.pdf', 'Ознакомьтесь с порядком действий в начале рабочего дня:');
      return true;

    case 'Начало рабочего дня (видео)':
      await sendVideoLink(ctx, 'Начало рабочего дня',
        'https://drive.google.com/file/d/10hm8iQ8OyytR-phHhQmwh25Lr2BUtDpR/view?usp=drive_link',
        { backButton: true, footer: false });
      return true;

    case 'Расходные материалы':
      await textVideoMenu(ctx, 'Расходные материалы', 'Расходные материалы (текст)', 'Расходные материалы (видео)');
      return true;

    case 'Расходные материалы (текст)':
      await sendDocument(ctx, 'expend_materials.pdf', 'Ознакомьтесь с порядком работы с расходными материалами:');
      return true;

    case 'Расходные материалы (видео)':
      await sendVideoLink(ctx, 'Расходные материалы',
        'https://drive.google.com/file/d/1c55YdtzeFyOfyQIQRVcqdFOTZYgnh7c6/view?usp=drive_link',
        { backButton: true, footer: false });
      return true;

    case 'Накладная':
      await textVideoMenu(ctx, 'Накладная', 'Накладная (текст)', 'Накладная (видео)');
      return true;

    case 'Накладная (текст)':
      await sendDocument(ctx, 'invoice.pdf', 'Ознакомьтесь с порядком работы с накладными:');
      return true;

    case 'Накладная (видео)':
      await sendVideoLink(ctx, 'Накладная',
        'https://drive.google.com/file/d/1ddLAjq9t8mki7M-Dr33pv_Z4SkJ1H_Cq/view?usp=drive_link',
        { backButton: true, footer: false });
      return true;

    case 'Доставка лично в руки':
      await textVideoMenu(ctx, 'Доставка лично в руки', 'Доставка лично в руки (текст)', 'Доставка лично в руки (видео)');
      return true;

    case 'Доставка лично в руки (текст)':
      await sendDocument(ctx, 'deliv_person.pdf', 'Ознакомьтесь с порядком работы при доставке лично в руки:');
      return true;

    case 'Доставка лично в руки (видео)':
      await sendVideoLink(ctx, 'Доставка лично в руки',
        'https://drive.google.com/file/d/1dT0o7FTahiWOPKY3UmyBmHy4g-5xS7cE/view?usp=drive_link',
        { backButton: true, footer: false });
      return true;

    case 'Доставка с возвратом':
      await textVideoMenu(ctx, 'Доставка с возвратом', 'Доставка с возвратом. ВСД/ВПД', 'Доставка с возвратом (видео)');
      return true;

    case 'Доставка с возвратом. ВСД/ВПД':
      await sendDocument(ctx, 'delivery_VSD.pdf', 'Ознакомьтесь с учебным материалом:');
      return true;

    case 'Доставка с возвратом (видео)':
      await sendVideoLink(ctx, 'Доставка с возвратом',
        'https://drive.google.com/file/d/1VA0TZDJV9cfCTiR93vHnOQ9U2mix0QR-/view?usp=drive_link',
        { backButton: true, footer: false });
      return true;

    case 'Забор за наличные деньги':
      await textVideoMenu(ctx, 'Забор за наличные деньги', 'Забор за наличные деньги (текст)', 'Забор за наличные деньги (видео)');
      return true;

    case 'Забор за наличные деньги (текст)':
      await sendDocument(ctx, 'reception_cash.pdf', 'Ознакомьтесь с порядком работы при заборе за наличные деньги:');
      return true;

    case 'Забор за наличные деньги (видео)':
      await ctx.reply(
        'Материал на доработке...\n\nДля возврата в начало нажмите /home\n\nДля возврата к списку разделов нажмите /back',
        { parse_mode: 'HTML' }
      );
      return true;

    case 'Завершение рабочего дня':
      await textVideoMenu(ctx, 'Завершение рабочего дня', 'Завершение рабочего дня (текст)', 'Завершение рабочего дня (видео)');
      return true;

    case 'Завершение рабочего дня (текст)':
      await sendDocument(ctx, 'end_day.pdf', 'Ознакомьтесь с порядком работы при завершении рабочего дня:');
      return true;

    case 'Завершение рабочего дня (видео)':
      await sendVideoLink(ctx, 'Завершение рабочего дня',
        'https://drive.google.com/file/d/1dA_x8cU2_WElcrfJehb5uRgGJnsHo921/view?usp=drive_link',
        { backButton: true, footer: false });
      return true;

    case 'Грузы с терморежимом':
      await sendDocument(ctx, 'termo.pdf', 'Ознакомьтесь с учебным материалом:');
      return true;

    case 'Клиент на особом контроле':
      await sendDocument(ctx, 'client_special_control.pdf', 'Ознакомьтесь с учебным материалом:');
      return true;

    case 'Тест по базовому обучению':
      await sendTestLink(ctx, 'Базовое тестирование', 'https://short.startexam.com/B6HL1SHQ');
      return true;

    // ── МПК ───────────────────────────────────────────────────────────────────
    case 'МПК':
      await ctx.reply('Выберите интересующий раздел\n\nДля возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Работа в МПК' }, { text: 'Схема трейсов' }],
            [{ text: 'Электронные чеки' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Схема трейсов':
      await sendDocument(ctx, 'traces_scheme.pdf', 'Ознакомьтесь со схемой трейсов:');
      return true;

    case 'Работа в МПК':
      await sendDocument(ctx, 'mobile_app.pdf', 'Ознакомьтесь с презентацией по работе в мобильном приложении:');
      return true;

    case 'Электронные чеки':
      await sendDocument(ctx, 'e_chek.pdf', 'Ознакомьтесь с инструкцией по работе с интернет-магазинами (электронные чеки):');
      return true;

    // ── СБП ───────────────────────────────────────────────────────────────────
    case 'СБП':
      await ctx.reply('<b><i>СБП</i></b>\n\nВыберите раздел:\n\nДля возврата назад нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Памятка по СБП' }, { text: 'Инструкция по СБП' }],
            [{ text: 'Скрипт для курьеров по СБП' }, { text: 'Видео урок СБП' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Памятка по СБП':
      await sendDocument(ctx, 'fast_pay_reminder.pdf', 'Ознакомьтесь порядком действий при оплате через СБП:');
      return true;

    case 'Инструкция по СБП':
      await sendDocument(ctx, 'fast_pay_manual.pdf', 'Ознакомьтесь порядком действий при оплате через СБП:');
      return true;

    case 'Скрипт для курьеров по СБП':
      await sendDocument(ctx, 'fast_pay_script.pdf', 'Ознакомьтесь со скриптом для курьеров при оплате через СБП:');
      return true;

    case 'Видео урок СБП':
      await sendVideoLink(ctx, 'Видео урок СБП',
        'https://drive.google.com/file/d/10LCh0FJMRv8Axt4Lyc3UzIXxpDllxPQA/view?usp=drive_link');
      return true;

    // ── Для наставника ────────────────────────────────────────────────────────
    case 'Для наставника':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Видео урок для наставников' }, { text: 'Презентация для наставников' }],
            [{ text: 'Памятка для наставников' }, { text: 'Тест для наставников' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Видео урок для наставников':
      await sendVideoLink(ctx, 'Видео урок для наставников',
        'https://drive.google.com/file/d/1MSDuS72YwKESSEI9FR08-HAGR5qCbMh-/view?usp=drive_link');
      return true;

    case 'Презентация для наставников':
      await sendDocument(ctx, 'mentors_presentation.pdf', 'Ознакомьтесь с презентацией для наставников:');
      return true;

    case 'Памятка для наставников':
      await sendDocument(ctx, 'mentors_reminder.pdf', 'Ознакомьтесь с памяткой для наставников:');
      return true;

    case 'Тест для наставников':
      await sendTestLink(ctx, 'Тест для наставников', 'https://short.startexam.com/-491kseC');
      return true;

    // ── Система трейсов ───────────────────────────────────────────────────────
    case 'Система трейсов':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Трейсы для курьеров' }, { text: 'Трейсы для диспетчера' }],
            [{ text: 'Трейсы для логиста' }, { text: 'Практические кейсы' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Трейсы для курьеров':
      await sendDocument(ctx, 'traces-courier.pdf', 'Ознакомьтесь с новой системой трейсов:', false);
      await sendDocument(ctx, 'traces_scheme.pdf', undefined, true);
      return true;

    case 'Трейсы для диспетчера':
      await sendDocument(ctx, 'disp_traces_presentation.pdf', 'Ознакомьтесь с новой системой трейсов для диспетчеров:');
      return true;

    case 'Трейсы для логиста':
      await sendDocument(ctx, 'traces_logist.pdf', 'Ознакомьтесь с новой системой трейсов для логистов:');
      return true;

    case 'Практические кейсы':
      await sendDocument(ctx, 'traces_practic_cases.pdf', 'Ознакомьтесь с практическими кейсами:');
      return true;

    // ── Самоинкассация ────────────────────────────────────────────────────────
    case 'Самоинкассация':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Самоинкассация Москва и МО' }, { text: 'Самоинкассация Регионы' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Самоинкассация Москва и МО':
      await sendDocument(ctx, 'self_collection_region_msk_sber.pdf',
        'Ознакомьтесь с порядком действий при самоинкассации в Москве и МО:', false);
      await sendDocument(ctx, 'self_collection_MKB.pdf', undefined, false);
      await sendDocument(ctx, 'self_collection_eleksnet.pdf', undefined, true);
      return true;

    case 'Самоинкассация Регионы':
      await sendDocument(ctx, 'self_collection_region_sber.pdf',
        'Ознакомьтесь с порядком действий при самоинкассации в регионах:', false);
      await sendVideoLink(ctx, 'Самоинкассация Регионы',
        'https://drive.google.com/file/d/1eUNFf6wzOsibqOHQFhpYj5OspkcgXPVy/view?usp=drive_link');
      return true;

    // ── Casarte ───────────────────────────────────────────────────────────────
    case 'Casarte':
      await sendDocument(ctx, 'casarte_presentation.pdf', undefined, false);
      await sendDocument(ctx, 'casarte_reminder.pdf', undefined, true);
      return true;

    // ── ТЕСТЫ ─────────────────────────────────────────────────────────────────
    case 'ТЕСТЫ':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Тест по базовому обучению' }],
            [{ text: 'Тест Джамилько' }],
            [{ text: 'Тест Температурные грузы' }],
            [{ text: 'Тест ВСД / ВПД' }],
            [{ text: 'Тест Акт осмотра/Акт несоответствия' }],
            [{ text: 'Тест Просвещение' }],
            [{ text: 'Тест Привязка грузовых мест' }],
            [{ text: 'Тест Авито' }],
            [{ text: 'Тест по МПК' }],
            [{ text: 'Тест Доставка WB' }],
            [{ text: 'Тест Обращение с грузом' }],
            [{ text: 'Тест Международное отправление' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Тест Джамилько':
      await sendTestLink(ctx, 'Тест Джамилько', 'https://short.startexam.com/secVT8QM');
      return true;

    case 'Тест Температурные грузы':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Тест Температурные грузы для курьеров' }],
            [{ text: 'Тест Температурные грузы для диспетчеров' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Тест ВСД / ВПД':
      await sendTestLink(ctx, 'Тест ВСД / ВПД', 'https://short.startexam.com/rFE5wIiY');
      return true;

    case 'Тест Просвещение':
      await sendTestLink(ctx, 'Тест Просвещение', 'https://short.startexam.com/zwSgs6RW');
      return true;

    case 'Тест Привязка грузовых мест':
      await sendTestLink(ctx, 'Тест Привязка грузовых мест', 'https://short.startexam.com/XzTylbnc');
      return true;

    case 'Тест Авито':
      await sendTestLink(ctx, 'Тест Авито', 'https://short.startexam.com/yDSp-xOX');
      return true;

    case 'Тест по МПК':
      await sendTestLink(ctx, 'Тест по МПК', 'https://short.startexam.com/6y2pPKPj');
      return true;

    case 'Тест Доставка WB':
      await sendTestLink(ctx, 'Тест Доставка WB', 'https://short.startexam.com/_3YcfcWV');
      return true;

    case 'Тест Обращение с грузом':
      await sendTestLink(ctx, 'Тест Обращение с грузом', 'https://short.startexam.com/oLnz0VFV');
      return true;

    case 'Тест Международное отправление':
      await sendTestLink(ctx, 'Тест Международное отправление', 'https://short.startexam.com/vldFLnRd');
      return true;

    case 'Тест Акт осмотра/Акт несоответствия':
      await sendTestLink(ctx, 'Тест Акт осмотра/Акт несоответствия', 'https://short.startexam.com/KZNee4D8');
      return true;

    // ── ВСД / ВПД ─────────────────────────────────────────────────────────────
    case 'ВСД / ВПД':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Памятка по заполнению ВСД клиентов JTI, Нестле' }],
            [{ text: 'Презентация ВСД / ВПД' }, { text: 'Тест ВСД / ВПД' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Памятка по заполнению ВСД клиентов JTI, Нестле':
      await sendDocument(ctx, 'VSD_reminder.pdf', 'Ознакомьтесь с памяткой по заполнению ВСД клиентов JTI, Нестле:');
      return true;

    case 'Презентация ВСД / ВПД':
      await sendDocument(ctx, 'VSD_presentation.pdf', 'Ознакомьтесь с презентацией ВСД / ВПД:');
      return true;

    // ── Просвещение ───────────────────────────────────────────────────────────
    case 'Просвещение':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Просвещение (текст)' }, { text: 'Просвещение (видео)' }],
            [{ text: 'Тест Просвещение' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Просвещение (текст)':
      await sendDocument(ctx, 'Просвещение текст.pdf', 'Ознакомьтесь с презентацией:');
      return true;

    case 'Просвещение (видео)':
      await sendVideoLink(ctx, 'Просвещение (видео)',
        'https://drive.google.com/file/d/1xwI9PlqM-YebjaMjOBKdyu3CzsFeh2sm/view?usp=sharing');
      return true;

    // ── Джамилько ─────────────────────────────────────────────────────────────
    case 'Джамилько':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Презентация Джамилько' }, { text: 'Видео Джамилько' }],
            [{ text: 'Тест Джамилько' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Презентация Джамилько':
      await sendDocument(ctx, 'jamilco_presentation.pdf', 'Ознакомьтесь с презентацией Джамилько:');
      return true;

    case 'Видео Джамилько':
      await sendVideoLink(ctx, 'Джамилько',
        'https://drive.google.com/file/d/1lG3ykpqKgnjaM53ShjYHT20fQacuQm7N/view?usp=drive_link');
      return true;

    // ── Температурные грузы ───────────────────────────────────────────────────
    case 'Температурные грузы':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Температурные грузы для курьеров' }],
            [{ text: 'Температурные грузы для диспетчеров' }],
            [{ text: 'Температурные грузы видео' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Температурные грузы для курьеров':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Температурные грузы Памятка для курьеров' }],
            [{ text: 'Тест Температурные грузы для курьеров' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Температурные грузы Памятка для курьеров':
      await sendDocument(ctx, 'temper_courier_reminder.pdf', 'Ознакомьтесь с памяткой по работе с температурными грузами:');
      return true;

    case 'Тест Температурные грузы для курьеров':
      await sendTestLink(ctx, 'Тест Температурные грузы для курьеров', 'https://short.startexam.com/tIx4yKMY');
      return true;

    case 'Температурные грузы для диспетчеров':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Температурные грузы Памятка для диспетчеров' }],
            [{ text: 'Температурные грузы презентация' }],
            [{ text: 'Тест Температурные грузы для диспетчеров' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Температурные грузы Памятка для диспетчеров':
      await sendDocument(ctx, 'temper_dispatcher_reminder.pdf', 'Ознакомьтесь с памяткой по работе с температурными грузами:');
      return true;

    case 'Температурные грузы презентация':
      await sendDocument(ctx, 'temper_presentation.pdf', 'Ознакомьтесь с презентацией по работе с температурными грузами:');
      return true;

    case 'Тест Температурные грузы для диспетчеров':
      await sendTestLink(ctx, 'Тест Температурные грузы для диспетчеров', 'https://short.startexam.com/X5bWMGgg');
      return true;

    case 'Температурные грузы видео':
      await sendVideoLink(ctx, 'Температурные грузы',
        'https://drive.google.com/file/d/1GEdgGAA9cK9FKqJzeGCta0CvmIPirtvT/view?usp=drive_link');
      return true;

    // ── Акт осмотра / Акт несоответствия ─────────────────────────────────────
    case 'Акт осмотра/Акт несоответствия':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Обучение Акт осмотра/Акт несоответствия' }],
            [{ text: 'Форма Акт осмотра/Акт несоответствия' }],
            [{ text: 'Тест Акт осмотра/Акт несоответствия' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Обучение Акт осмотра/Акт несоответствия':
      await sendDocument(ctx, 'inspection_act_presentation.pdf', 'Ознакомьтесь с презентацией:');
      return true;

    case 'Форма Акт осмотра/Акт несоответствия':
      await sendDocument(ctx, 'inspection_act_regulation.pdf', 'Ознакомьтесь с инструкциями:');
      return true;

    // ── РЕСТОР ────────────────────────────────────────────────────────────────
    case 'РЕСТОР':
      await sendDocument(ctx, 'restor_instruction.pdf', 'Инструкция по доставке техники:');
      return true;

    // ── СТОПы ─────────────────────────────────────────────────────────────────
    case 'СТОПы':
      await sendDocument(ctx, 'stops_reminder.pdf', 'Памятка по СТОПам:');
      return true;

    // ── Диспетчер ─────────────────────────────────────────────────────────────
    case 'Диспетчер':
      await ctx.reply('Выберите интересующий раздел\n\nДля возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [[{ text: 'КМОЗГ' }]],
          resize_keyboard: true,
        },
      });
      return true;

    case 'КМОЗГ':
      await sendVideoLink(ctx, 'КМОЗГ',
        'https://drive.google.com/file/d/1vSZXKtBs9o6EYfQjtIzKFm47DQg9irig/view?usp=drive_link');
      return true;

    // ── Обучение по ошибкам ───────────────────────────────────────────────────
    case 'Обучение по ошибкам':
      await sendDocument(ctx, 'mistakes.pdf', 'Презентация по работе над ошибками:');
      return true;

    // ── Охрана труда ──────────────────────────────────────────────────────────
    case 'Охрана труда':
      await ctx.reply('Выберите интересующий раздел\n\nДля возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Охрана труда. Основной раздел' }],
            [{ text: 'Личная безопасность при проведении работ' }],
            [{ text: 'Электробезопасность' }],
            [{ text: 'Производственная санитария и личная гигиена' }],
            [{ text: 'Средства индивидуальной защиты' }],
            [{ text: 'Аварийные ситуации' }],
            [{ text: 'Первая помощь пострадавшим' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Охрана труда. Основной раздел':
      await sendDocument(ctx, 'labor_protection/1. Памятка «Вводный инструктаж по охране труда».pdf',
        'Охрана труда. Основной раздел:');
      return true;

    case 'Личная безопасность при проведении работ':
      await sendDocument(ctx, 'labor_protection/1.1. Памятка «Меры безопасности при передвижении в помещениях».pdf',
        'Личная безопасность при проведении работ:', false);
      await sendDocument(ctx, 'labor_protection/1.2. Памятка «Выполнение погрузочно-разгрузочных работ».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/1.3. Памятка «Использование погрузчика».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/1.4. Памятка «Безопасное обращение с оборудованием и инструментом».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/1.5. Памятка «Безопасное управление корпоративным транспортом».pdf', undefined, true);
      return true;

    case 'Электробезопасность':
      await sendDocument(ctx, 'labor_protection/2.1. Памятка «Требования электробезопасности».pdf', 'Электробезопасность:');
      return true;

    case 'Производственная санитария и личная гигиена':
      await sendDocument(ctx, 'labor_protection/3.1. Памятка «Производственная санитария и гигиена труда».pdf',
        'Производственная санитария и личная гигиена:');
      return true;

    case 'Средства индивидуальной защиты':
      await sendDocument(ctx, 'labor_protection/4.1. Памятка «Использование и применение СИЗ».pdf',
        'Средства индивидуальной защиты:');
      return true;

    case 'Аварийные ситуации':
      await sendDocument(ctx, 'labor_protection/5.1. Памятка «Действия при аварии».pdf', 'Аварийные ситуации:', false);
      await sendDocument(ctx, 'labor_protection/5.2. Памятка «Действия при пожаре».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/5.3. Памятка «Действия в условиях теругроз».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/5.4. Памятка «Действия при стихийных бедствиях».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/5.5. Памятка «Действия при аварии на транспорте».pdf', undefined, true);
      return true;

    case 'Первая помощь пострадавшим':
      await sendDocument(ctx, 'labor_protection/6.1. Памятка «ПП при кровотечениях».pdf', 'Первая помощь пострадавшим:', false);
      await sendDocument(ctx, 'labor_protection/6.2. Памятка «ПП при проникающих ранениях».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/6.3. Памятка «ПП при вывихах и переломах».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/6.4. Памятка «ПП при ожогах и обморожениях».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/6.5. Памятка «ПП при отравлениях».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/6.6. Памятка «ПП при ОНСД».pdf', undefined, false);
      await sendDocument(ctx, 'labor_protection/6.7. Памятка «Реанимация пострадавшего».pdf', undefined, true);
      return true;

    // ── Правила парковки ──────────────────────────────────────────────────────
    case 'Правила парковки':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Памятка по использованию «Паркоматики»' }],
            [{ text: 'Видео «Паркоматика»' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Памятка по использованию «Паркоматики»':
      await sendDocument(ctx, 'parking_reminder.pdf', 'Памятка по использованию «Паркоматики»:');
      return true;

    case 'Видео «Паркоматика»':
      await sendVideoLink(ctx, 'Видео «Паркоматика»', 'https://clck.ru/3Kuu4v');
      return true;

    // ── Привязка грузовых мест ────────────────────────────────────────────────
    case 'Привязка грузовых мест при сборе. Сдача в ячейку':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Инструкция привязка грузовых мест' }],
            [{ text: 'Видео привязка грузовых мест' }],
            [{ text: 'Тест Привязка грузовых мест' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Инструкция привязка грузовых мест':
      await sendDocument(ctx, 'binding_instruction.pdf', 'Инструкция привязка грузовых мест:');
      return true;

    case 'Видео привязка грузовых мест':
      await sendVideoLink(ctx, 'Видео привязка грузовых мест', 'https://clck.ru/3MHPAU');
      return true;

    // ── Обновление МПК ────────────────────────────────────────────────────────
    case 'Обновление МПК':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Инструкция Обновление МПК' }],
            [{ text: 'Видео Обновление МПК' }],
            [{ text: 'Тест по МПК' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Инструкция Обновление МПК':
      await sendDocument(ctx, 'updateApp.pdf', 'Инструкция Обновление МПК:');
      return true;

    case 'Видео Обновление МПК':
      await sendVideoLink(ctx, 'Видео Обновление МПК', 'https://clck.ru/3N2mJ2');
      return true;

    // ── Авито ─────────────────────────────────────────────────────────────────
    case 'Авито':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Инструкция Авито' }, { text: 'Видео Авито' }],
            [{ text: 'Доработка «Сканирование марки Авито»' }, { text: 'ВГХ груза Авито с ПВЗ' }],
            [{ text: 'Что делать, если' }, { text: 'Тест Авито' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Доработка «Сканирование марки Авито»':
      await sendDocument(ctx, 'avito_scan.pdf', 'Доработка «Сканирование марки Авито»:');
      return true;

    case 'ВГХ груза Авито с ПВЗ':
      await sendDocument(ctx, 'avito_VGH.pdf', 'ВГХ груза Авито с ПВЗ:');
      return true;

    case 'Инструкция Авито':
      await sendDocument(ctx, 'avito_courier_instruction.pdf', 'Инструкция Авито:');
      return true;

    case 'Видео Авито':
      await sendVideoLink(ctx, 'Видео Авито', 'https://clck.ru/3MUfpA');
      return true;

    case 'Что делать, если':
      await sendDocument(ctx, 'avito_faq.pdf', 'Что делать, если:');
      return true;

    // ── Доставка WB ───────────────────────────────────────────────────────────
    case 'Доставка WB':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Доставка WB памятка' }],
            [{ text: 'Доставка WB видео' }],
            [{ text: 'Тест Доставка WB' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Доставка WB памятка':
      await sendDocument(ctx, 'wb_reminder.pdf', 'Доставка WB памятка:');
      return true;

    case 'Доставка WB видео':
      await sendVideoLink(ctx, 'Доставка WB видео', 'https://clck.ru/3NrmW3');
      return true;

    // ── Обращение с грузом ────────────────────────────────────────────────────
    case 'Обращение с грузом':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Обращение с грузом обучение' }],
            [{ text: 'Тест Обращение с грузом' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Обращение с грузом обучение':
      await sendCourseLink(ctx, 'Обращение с грузом',
        'https://new-acc-space-10788.ispring.ru/app/preview/c8801dac-f136-11f0-a1ce-e6f33385bf97');
      return true;

    // ── Международное отправление ─────────────────────────────────────────────
    case 'Международное отправление':
      await ctx.reply(
        '<b><i>Международное отправление</i></b>\n\nВыберите формат обучающего материала:\n\nДля возврата в начало нажмите /home',
        {
          parse_mode: 'HTML',
          reply_markup: {
            keyboard: [
              [{ text: 'Международное отправление (текст)' }, { text: 'Международное отправление (видео)' }],
              [{ text: 'Тест Международное отправление' }],
            ],
            resize_keyboard: true,
          },
        }
      );
      return true;

    case 'Международное отправление (текст)':
      await sendDocument(ctx, 'international_shipping.pdf',
        'Ознакомьтесь с порядком работы при международном отправлении:');
      return true;

    case 'Международное отправление (видео)':
      await sendVideoLink(ctx, 'Международное отправление',
        'https://drive.google.com/file/d/1zsgs04VACCAGVrQcRK1j6BlNopSBdwOb/view?usp=drive_link');
      return true;

    // ── Программа «Лучший сотрудник» ─────────────────────────────────────────
    case 'Программа "Лучший сотрудник"':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [[{ text: '1-е полугодие 2025' }]],
          resize_keyboard: true,
        },
      });
      return true;

    case '1-е полугодие 2025':
      await ctx.reply('Для возврата нажмите /home', {
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [
            [{ text: 'Лучшие сотрудники Департамента доставки 1-е полугодие' }],
            [{ text: 'Лучшие сотрудники Департамента регионального развития 1-е полугодие' }],
          ],
          resize_keyboard: true,
        },
      });
      return true;

    case 'Лучшие сотрудники Департамента доставки 1-е полугодие':
      await sendDocument(ctx, 'best_1_half_msk.pdf',
        'Лучшие сотрудники Департамента доставки 1-е полугодие:');
      return true;

    case 'Лучшие сотрудники Департамента регионального развития 1-е полугодие':
      await sendDocument(ctx, 'best_1_half_reg.pdf',
        'Лучшие сотрудники Департамента регионального развития 1-е полугодие:');
      return true;

    // ── Неизвестная команда ───────────────────────────────────────────────────
    default:
      return false;
  }
}
