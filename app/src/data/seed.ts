import type { IconName, OnboardingStep } from './types';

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

export const ICON_CHOICES: IconName[] = ['fork-knife', 'house-line', 'confetti', 'car-simple', 'monitor-play', 'heartbeat', 'tag'];
