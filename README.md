# Фонд імені Марселя — демо-сайт

Демонстраційний сайт благодійного фонду допомоги тваринам.
**Концепт для портфоліо. Фонд не існує: усі збори, цифри, історії та звіти вигадані. Справжні платежі не підключено.**

Марсель — справжній пес автора проєкту, символ і натхнення бренду. Йому свідомо не вигадано жодної історії.

Стек: [Astro](https://astro.build) 7 + [Tailwind CSS](https://tailwindcss.com) 4.
Дизайн-концепція «Теплий жетон».

## Запуск

```bash
npm install
npm run dev      # локальний сервер http://localhost:4321
npm run build    # статична збірка в dist/
npm run preview  # перегляд зібраної версії
```

Потрібен Node.js 22 або новіший.

## Структура

```
astro.config.mjs          налаштування Astro + плагін Tailwind
public/favicon.svg        фавікон (тимчасовий жетон)
src/
  styles/
    tokens.css            ДИЗАЙН-ТОКЕНИ: кольори, шрифти, шкала, радіуси, тіні, ритм
    global.css            підключення Tailwind, шрифтів, базові стилі, фокус, reduced-motion
  layouts/
    BaseLayout.astro      каркас сторінки: <head>, демо-смуга, навігація, футер
  components/
    brand/
      MarselTag.astro     тимчасова графічна концепція жетона Марселя
      Logo.astro          жетон + назва фонду
    layout/
      DemoBanner.astro    демо-смуга (згортається, але не зникає)
      Header.astro        навігація + мобільне меню
      Footer.astro        футер із демо-застереженнями
    home/                 секції головної: Hero, StatsBand, Fundraisers (+ FundraiserCard),
                          HowItWorks, Mission, RescueStories, Transparency, WaysToHelp
    donate/
      DonateDialog.astro  демо-донат у 3 кроки (без оплати й платіжних даних)
    ui/
      Photo.astro         оптимізоване демо-фото з підписом джерела
      Button.astro        кнопки: primary / dark / outline / text, розміри lg / md / sm
      Badge.astro         бейдж-жетон: «Приклад», «Терміново», статуси
      Chip.astro          тег-фільтр / чип суми
      ProgressBar.astro   прогрес збору з лапкою і відсотком текстом
      Section.astro       секція з єдиним ритмом, контейнером і заголовком
      PhotoCredit.astro   підпис автора та джерела фото
      Icon.astro          іконки Phosphor (Bold), вбудовуються під час збірки
  assets/photos/          демо-фото з Unsplash (ілюстративні, не підопічні фонду)
  data/
    site.ts               назва, навігація, тексти демо-застережень
    types.ts              типи демо-даних
    photos.ts             фото, alt-тексти, автори та посилання Unsplash
    fundraisers.ts        демо-збори, фільтри, суми для донату
    stats.ts              демо-статистика
    steps.ts              кроки «Як працює допомога»
    mission.ts            місія та цінності
    stories.ts            демо-історії порятунку
    reports.ts            демо-звітність і розподіл коштів
    help.ts               інші способи допомогти
  pages/
    index.astro           головна сторінка
    ui-kit.astro          службова сторінка для перевірки токенів і компонентів
```

## Правила

- Кольори, шрифти й радіуси змінюються лише в `src/styles/tokens.css`.
- Кожен демо-запис у `src/data` має `isDemo: true` і показується з бейджем «Приклад».
- Кожне фото має автора та джерело (`PhotoCredit`).
- Жетон Марселя тимчасовий і не зображує конкретну собаку.
