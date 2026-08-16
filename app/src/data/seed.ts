import type { BankDef, CategoryDef, DebitAccount, OnboardingStep, Txn } from './types';

export const CATEGORIES: CategoryDef[] = [
  { id: 'comida', name: 'Comida', icon: 'fork-knife', baseSpent: 5840, budget: 7000, baseMovs: 24 },
  { id: 'hogar', name: 'Hogar', icon: 'house-line', baseSpent: 6200, budget: 6500, baseMovs: 3 },
  { id: 'ocio', name: 'Ocio', icon: 'confetti', baseSpent: 2821, budget: 2500, baseMovs: 9 },
  { id: 'transporte', name: 'Transporte', icon: 'car-simple', baseSpent: 2310, budget: 3000, baseMovs: 18 },
  { id: 'suscripciones', name: 'Suscripciones', icon: 'monitor-play', baseSpent: 1189, budget: 1200, baseMovs: 6 },
  { id: 'salud', name: 'Salud', icon: 'heartbeat', baseSpent: 980, budget: 2000, baseMovs: 4 },
];

export const BANKS: BankDef[] = [
  { name: 'Nu', debt: 8420, limit: 25000, corte: '12 sep', min: 420, last4: '4821' },
  { name: 'BBVA', debt: 15300, limit: 40000, corte: '28 ago', min: 765, last4: '0937' },
  { name: 'Santander', debt: 6780, limit: 30000, corte: '20 ago', min: 340, last4: '5514' },
  { name: 'Rappi', debt: 2150, limit: 12000, corte: '5 sep', min: 110, last4: '2260' },
  { name: 'Plata', debt: 1240, limit: 15000, corte: '8 sep', min: 65, last4: '7703' },
  { name: 'DiDi', debt: 950, limit: 10000, corte: '15 sep', min: 50, last4: '1198' },
];

export const BANK_CHIPS = [...BANKS.map((b) => b.name), 'Efectivo'];

export const DEBIT_ACCOUNTS: DebitAccount[] = [
  { name: 'BBVA Débito', balance: 12300 },
  { name: 'Nu Débito', balance: 4150 },
];

export const ONBOARDING: OnboardingStep[] = [
  {
    icon: 'pencil-simple-line',
    title: 'Registra cada peso',
    body: 'Anota gastos e ingresos en segundos con el botón +. Sin cuentas, sin fricción.',
  },
  {
    icon: 'squares-four',
    title: 'Organiza por categoría y banco',
    body: 'Divide tus gastos por tipo y asigna cada movimiento a la tarjeta o banco que usaste.',
  },
  {
    icon: 'pulse',
    title: 'Cuida tu salud financiera',
    body: 'Compara ingresos contra gastos cada mes y controla cuánto debes en cada tarjeta.',
  },
];

export const FLOW_SHAPE = [0, 800, 1400, 900, 2600, 2100, 3400, 4100, 3600, 5200, 4700, 6100, 7400, 6900, 9160];

export const BASE_INGRESOS = 28500;

function daysAgo(n: number): string {
  const d = new Date();
  d.setHours(9, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

/** Seed transactions, anchored to "today" so the demo always reads as Hoy / Ayer / a recent date. */
export function buildSeedTxns(): Txn[] {
  const raw: Array<[string, CategoryDef['id'] | null, string, number, number]> = [
    ['Uber', 'transporte', 'DiDi', -87.5, 0],
    ['Chedraui', 'comida', 'BBVA', -642.3, 0],
    ['Spotify', 'suscripciones', 'Nu', -129, 0],
    ['Nómina', null, 'BBVA Débito', 14250, 1],
    ['Farmacia Guadalajara', 'salud', 'Plata', -235, 1],
    ['Tacos El Güero', 'comida', 'Nu', -180, 1],
    ['Renta', 'hogar', 'BBVA Débito', -6200, 3],
    ['Proyecto freelance', null, 'Nu Débito', 2000, 3],
    ['Gasolina', 'transporte', 'Santander', -750, 3],
    ['Cinépolis', 'ocio', 'Rappi', -389, 3],
  ];
  return raw.map(([name, catId, bank, amount, ago], i) => ({
    id: `seed-${i}`,
    name,
    catId: catId as CategoryDef['id'] | null,
    bank,
    amount,
    date: daysAgo(ago),
    isSeed: true,
  }));
}
