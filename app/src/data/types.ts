export type IconName =
  | 'fork-knife'
  | 'house-line'
  | 'confetti'
  | 'car-simple'
  | 'monitor-play'
  | 'heartbeat'
  | 'tag'
  | 'pencil-simple-line'
  | 'squares-four'
  | 'pulse';

export interface Category {
  id: string;
  name: string;
  icon: IconName;
  budget: number;
}

export interface CreditBank {
  id: string;
  name: string;
  last4: string;
  limit: number;
  corte: string;
  min: number;
  debt: number;
}

export interface DebitAccount {
  id: string;
  name: string;
  balance: number;
}

export interface Txn {
  id: string;
  name: string;
  catId: string | null;
  bank: string;
  amount: number;
  date: string;
}

export interface OnboardingStep {
  icon: IconName;
  title: string;
  body: string;
}

export type Screen = 'inicio' | 'movs' | 'cats' | 'bancos' | 'presup';
export type MovFilter = 'Todos' | 'Gastos' | 'Ingresos';
export type TxnKind = 'gasto' | 'ingreso';
