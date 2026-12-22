/** Демо-збори. Тварини, суми та терміни вигадані. */
import type { Fundraiser, FilterKey } from './types';

export const fundraisers: Fundraiser[] = [
  {
    slug: 'operatsiia-dlia-reksa',
    animalName: 'Рекс',
    title: 'Операція на задній лапі для Рекса',
    excerpt:
      'Рекса знайшли біля траси з переломом. Без операції лапа не зростеться правильно. Потрібні остеосинтез, пластина й два тижні стаціонару.',
    animal: 'dog',
    topic: 'treatment',
    goal: 48000,
    raised: 31200,
    daysLeft: 6,
    urgent: true,
    photo: 'rex',
    isDemo: true,
  },
  {
    slug: 'ochi-dlia-tofi',
    animalName: 'Тофі',
    title: 'Лікування очей для кота Тофі',
    excerpt: 'Хронічний кон’юнктивіт і виразка рогівки. Курс крапель, огляди офтальмолога й корекція харчування.',
    animal: 'cat',
    topic: 'treatment',
    goal: 14500,
    raised: 9860,
    daysLeft: 12,
    photo: 'tofi',
    isDemo: true,
  },
  {
    slug: 'sterylizatsiia-kotiachoi-rodyny',
    animalName: 'Кошенята з Подолу',
    title: 'Стерилізація та вакцинація п’ятьох кошенят',
    excerpt: 'Родину кошенят забрали з підвалу. Перед пошуком дому їм потрібні щеплення, чипування й стерилізація.',
    animal: 'cat',
    topic: 'sterilization',
    goal: 18000,
    raised: 6300,
    daysLeft: 21,
    photo: 'kittens',
    isDemo: true,
  },
  {
    slug: 'korm-na-zymu',
    animalName: '42 собаки притулку',
    title: 'Корм на зиму для партнерського притулку',
    excerpt: 'Взимку собаки їдять більше. Збираємо на 1,2 тонни сухого корму на три місяці.',
    animal: 'dog',
    topic: 'food',
    goal: 96000,
    raised: 70100,
    daysLeft: 18,
    photo: 'shelter',
    isDemo: true,
  },
  {
    slug: 'vaktsynatsiia-ryzhyka',
    animalName: 'Рижик',
    title: 'Щеплення й обробка від паразитів для Рижика',
    excerpt: 'Тримісячне кошеня з дачного кооперативу. Базові щеплення і корм до моменту адопції.',
    animal: 'cat',
    topic: 'treatment',
    goal: 4200,
    raised: 3650,
    daysLeft: 4,
    photo: 'ryzhyk',
    isDemo: true,
  },
  {
    slug: 'liza-reabilitatsiia',
    animalName: 'Ліза',
    title: 'Реабілітація суглобів для літньої Лізи',
    excerpt: 'Ліза прожила 11 років на ланцюгу. Тепер у неї курс фізіотерапії, хондропротектори й ортопедичний лежак.',
    animal: 'dog',
    topic: 'treatment',
    goal: 22000,
    raised: 5400,
    daysLeft: 30,
    photo: 'liza',
    isDemo: true,
  },
];

export const filters: { key: FilterKey; label: string; icon: string }[] = [
  { key: 'all', label: 'Усі', icon: 'squares-four' },
  { key: 'dogs', label: 'Собаки', icon: 'dog' },
  { key: 'cats', label: 'Коти', icon: 'cat' },
  { key: 'treatment', label: 'Лікування', icon: 'first-aid' },
  { key: 'food', label: 'Корм', icon: 'bowl-food' },
  { key: 'sterilization', label: 'Стерилізація', icon: 'scissors' },
];

/** Ключі фільтрів, яким відповідає збір (для data-filters у розмітці) */
export const filterKeysOf = (f: Fundraiser): FilterKey[] => [
  'all',
  f.animal === 'dog' ? 'dogs' : 'cats',
  f.topic,
];

/** Суми-підказки для демо-донату */
export const donationPresets = [100, 250, 500, 1000];
