# CSE Region Bot — Node.js / Telegraf

Переписанный Telegram-бот на Node.js + TypeScript с использованием библиотеки **Telegraf**.

---

## Структура проекта

```
cse-region-bot/
├── src/
│   ├── index.ts                  # Точка входа (polling или webhook)
│   ├── bot.ts                    # Инициализация бота и типы сессии
│   ├── config.ts                 # ID администраторов
│   ├── database/
│   │   └── db.ts                 # SQLite: схема, запросы
│   ├── middleware/
│   │   └── analytics.ts          # Логирование сообщений
│   ├── handlers/
│   │   ├── registration.ts       # /start + мастер регистрации
│   │   ├── home.ts               # /home, /back
│   │   ├── admin.ts              # /send, /confirm_send, рассылка, подсчёт
│   │   └── content.ts            # Все разделы обучения
│   └── utils/
│       └── helpers.ts            # sendDocument, sendVideoLink, sendTestLink
├── Documents/                    # PDF-файлы (переносите вручную)
│   ├── labor_protection/         # Подпапка для охраны труда
│   └── *.pdf
├── .env.example
├── package.json
└── tsconfig.json
```

---

## Настройка

1. Скопируйте `.env.example` в `.env` и заполните переменные:

```env
BOT_TOKEN=ваш_токен

# Режим: local (polling) или webhook
MODE=local

# Только для webhook:
WEBHOOK_URL=https://your-server.com
WEBHOOK_PATH=/hook
WEBHOOK_SECRET=mysecretstring123456
PORT=3000
```

2. Перенесите PDF-файлы из папки `Documents/` оригинального проекта в папку `Documents/` нового проекта.

---

## Структура папки Documents

```
Documents/
├── Памятка для курьеров и водителей.pdf
├── study_program.pdf
├── start_day.pdf
├── expend_materials.pdf
├── invoice.pdf
├── deliv_person.pdf
├── delivery_VSD.pdf
├── reception_cash.pdf
├── end_day.pdf
├── termo.pdf
├── client_special_control.pdf
├── traces_scheme.pdf
├── mobile_app.pdf
├── e_chek.pdf
├── fast_pay_reminder.pdf
├── fast_pay_manual.pdf
├── fast_pay_script.pdf
├── mentors_presentation.pdf
├── mentors_reminder.pdf
├── traces-courier.pdf
├── disp_traces_presentation.pdf
├── traces_logist.pdf
├── traces_practic_cases.pdf
├── self_collection_region_msk_sber.pdf
├── self_collection_MKB.pdf
├── self_collection_eleksnet.pdf
├── self_collection_region_sber.pdf
├── casarte_presentation.pdf
├── casarte_reminder.pdf
├── VSD_reminder.pdf
├── VSD_presentation.pdf
├── Просвещение текст.pdf
├── jamilco_presentation.pdf
├── temper_courier_reminder.pdf
├── temper_dispatcher_reminder.pdf
├── temper_presentation.pdf
├── inspection_act_presentation.pdf
├── inspection_act_regulation.pdf
├── restor_instruction.pdf
├── stops_reminder.pdf
├── parking_reminder.pdf
├── binding_instruction.pdf
├── updateApp.pdf
├── avito_scan.pdf
├── avito_VGH.pdf
├── avito_courier_instruction.pdf
├── avito_faq.pdf
├── wb_reminder.pdf
├── international_shipping.pdf
├── mistakes.pdf
├── best_1_half_msk.pdf
├── best_1_half_reg.pdf
└── labor_protection/
    ├── 1. Памятка «Вводный инструктаж по охране труда».pdf
    ├── 1.1. Памятка «Меры безопасности при передвижении в помещениях».pdf
    ├── 1.2. Памятка «Выполнение погрузочно-разгрузочных работ».pdf
    ├── 1.3. Памятка «Использование погрузчика».pdf
    ├── 1.4. Памятка «Безопасное обращение с оборудованием и инструментом».pdf
    ├── 1.5. Памятка «Безопасное управление корпоративным транспортом».pdf
    ├── 2.1. Памятка «Требования электробезопасности».pdf
    ├── 3.1. Памятка «Производственная санитария и гигиена труда».pdf
    ├── 4.1. Памятка «Использование и применение СИЗ».pdf
    ├── 5.1. Памятка «Действия при аварии».pdf
    ├── 5.2. Памятка «Действия при пожаре».pdf
    ├── 5.3. Памятка «Действия в условиях теругроз».pdf
    ├── 5.4. Памятка «Действия при стихийных бедствиях».pdf
    ├── 5.5. Памятка «Действия при аварии на транспорте».pdf
    ├── 6.1. Памятка «ПП при кровотечениях».pdf
    ├── 6.2. Памятка «ПП при проникающих ранениях».pdf
    ├── 6.3. Памятка «ПП при вывихах и переломах».pdf
    ├── 6.4. Памятка «ПП при ожогах и обморожениях».pdf
    ├── 6.5. Памятка «ПП при отравлениях».pdf
    ├── 6.6. Памятка «ПП при ОНСД».pdf
    └── 6.7. Памятка «Реанимация пострадавшего».pdf
```

---

## Запуск

```bash
# Установка зависимостей
npm install

# Локально (polling, для разработки)
npm run dev

# Продакшн (сборка + запуск)
npm run build
npm start
```

---

## Деплой на сервер (вебхук)

Установите в `.env`:

```env
MODE=webhook
WEBHOOK_URL=https://your-domain.com
WEBHOOK_PATH=/hook
WEBHOOK_SECRET=mysecretstring123456
PORT=3000
```

Запустите бот. Он сам зарегистрирует вебхук при старте.

---

## Добавление администраторов

Откройте `src/config.ts` и добавьте `user_id` в массив `ADMIN_IDS`:

```ts
export const ADMIN_IDS: number[] = [349682954, 223737494, ваш_id];
```

---

## Команды администратора

| Команда             | Описание                                  |
|---------------------|-------------------------------------------|
| `/send`             | Запустить рассылку (текст или фото)       |
| `/confirm_send`     | Подтвердить рассылку                      |
| `/cancel_send`      | Отменить рассылку                         |
| `/broadcast_status` | Статус последней рассылки                 |
| Функции для администраторов | Меню через кнопки (рассылка + подсчёт) |
