export type CategoryId =
  | 'comida'
  | 'hogar'
  | 'ocio'
  | 'transporte'
  | 'suscripciones'
  | 'salud';

export type IconName =
  | 'fork-knife'
  | 'house-line'
  | 'confetti'
  | 'car-simple'
  | 'monitor-play'
  | 'heartbeat'
  | 'arrow-down-left'
  | 'credit-card'
  | 'bank'
  | 'pencil-simple-line'
  | 'squares-four'
  | 'pulse';

export interface CategoryDef {
  id: CategoryId;
  name: string;
  icon: IconName;
  baseSpent: number;
  budget: number;
  baseMovs: number;
}

export interface BankDef {
  name: string;
  debt: number;
  limit: number;
  corte: string;
  min: number;
  last4: string;
}

export interface DebitAccount {
  name: string;
  balance: number;
}

export interface Txn {
  id: string;
  name: string;
  catId: CategoryId | null;
  bank: string;
  amount: number;
  date: string;
  isSeed?: boolean;
}

export interface OnboardingStep {
  icon: IconName;
  title: string;
  body: string;
}

export type Screen = 'inicio' | 'movs' | 'cats' | 'bancos' | 'presup';
export type MovFilter = 'Todos' | 'Gastos' | 'Ingresos';
export type TxnKind = 'gasto' | 'ingreso';
