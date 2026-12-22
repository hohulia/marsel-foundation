/** Демо-звітність. Суми, статті витрат і статуси вигадані. */
import type { Allocation, ReportRow } from './types';

export const allocationPeriod = 'Листопад 2026';

export const allocation: Allocation[] = [
  { label: 'Лікування та операції', amount: 189700, color: 'coral' },
  { label: 'Корм', amount: 98900, color: 'honey' },
  { label: 'Стерилізація та щеплення', amount: 74200, color: 'peach' },
  { label: 'Перетримка й транспорт', amount: 49500, color: 'sage-light' },
];

export const reports: ReportRow[] = [
  { period: 'Листопад 2026', total: 412300, highlights: '14 операцій, 2,1 т корму', status: 'in_review', isDemo: true },
  { period: 'Жовтень 2026', total: 386900, highlights: '11 операцій, 38 стерилізацій', status: 'published', isDemo: true },
  { period: 'Вересень 2026', total: 341500, highlights: '9 операцій, 1,7 т корму', status: 'published', isDemo: true },
];

export const transparencyPoints = [
  'Кожен збір має кошторис ще до старту',
  'Чеки й акти з клінік публікуємо протягом 14 днів після закриття',
  'Залишки переходять на наступний збір того ж напряму',
];
