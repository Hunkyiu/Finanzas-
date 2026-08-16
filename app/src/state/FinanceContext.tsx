import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { BANKS, BASE_INGRESOS, CATEGORIES, DEBIT_ACCOUNTS, FLOW_SHAPE, buildSeedTxns } from '../data/seed';
import type { BankDef, CategoryDef, CategoryId, Txn, TxnKind } from '../data/types';
import { loadJSON, saveJSON } from './storage';

export interface CategoryComputed extends CategoryDef {
  spent: number;
  movs: number;
  share: number; // 0-100
}

export interface BankComputed extends BankDef {
  currentDebt: number;
  pctUsed: number; // 0-100
  paid: boolean;
}

interface FinanceContextValue {
  oculto: boolean;
  toggleOculto: () => void;

  onboarded: boolean;
  finishOnboarding: () => void;

  transactions: Txn[];
  addTransaction: (input: { kind: TxnKind; amount: number; catId: CategoryId | null; bank: string }) => void;

  categories: CategoryComputed[];
  ingresos: number;
  gastos: number;
  balance: number;
  ahorroPct: number;

  banks: BankComputed[];
  deudaTotal: number;
  markBankPaid: (bankName: string) => void;

  debitAccounts: typeof DEBIT_ACCOUNTS;

  flow: number[];

  presupTotal: number;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [oculto, setOculto] = useState(() => loadJSON('oculto', false));
  const [onboarded, setOnboarded] = useState(() => loadJSON('onboarded', false));
  const [paid, setPaid] = useState<Record<string, boolean>>(() => loadJSON('paid', {}));
  const [transactions, setTransactions] = useState<Txn[]>(() => {
    const stored = loadJSON<Txn[] | null>('transactions', null);
    if (stored && stored.length) return stored;
    const seeded = buildSeedTxns();
    saveJSON('transactions', seeded);
    return seeded;
  });

  function toggleOculto() {
    setOculto((prev) => {
      const next = !prev;
      saveJSON('oculto', next);
      return next;
    });
  }

  function finishOnboarding() {
    setOnboarded(true);
    saveJSON('onboarded', true);
  }

  function markBankPaid(bankName: string) {
    setPaid((prev) => {
      const next = { ...prev, [bankName]: true };
      saveJSON('paid', next);
      return next;
    });
  }

  function addTransaction(input: { kind: TxnKind; amount: number; catId: CategoryId | null; bank: string }) {
    const cat = input.catId ? CATEGORIES.find((c) => c.id === input.catId) : null;
    const signedAmount = input.kind === 'gasto' ? -Math.abs(input.amount) : Math.abs(input.amount);
    const txn: Txn = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: input.kind === 'gasto' ? (cat?.name ?? 'Gasto') : 'Ingreso manual',
      catId: input.kind === 'gasto' ? input.catId : null,
      bank: input.bank,
      amount: signedAmount,
      date: new Date().toISOString(),
    };
    setTransactions((prev) => {
      const next = [txn, ...prev];
      saveJSON('transactions', next);
      return next;
    });
  }

  const value = useMemo<FinanceContextValue>(() => {
    const userTxns = transactions.filter((t) => !t.isSeed);
    const extraSpentByCat = (id: CategoryId) =>
      userTxns.filter((t) => t.amount < 0 && t.catId === id).reduce((a, t) => a + Math.abs(t.amount), 0);
    const extraIngresos = userTxns.filter((t) => t.amount > 0).reduce((a, t) => a + t.amount, 0);

    const ingresos = BASE_INGRESOS + extraIngresos;
    const categoriesRaw = CATEGORIES.map((c) => ({ ...c, spent: c.baseSpent + extraSpentByCat(c.id), movs: c.baseMovs }));
    const gastos = categoriesRaw.reduce((a, c) => a + c.spent, 0);
    const categories: CategoryComputed[] = categoriesRaw.map((c) => ({
      ...c,
      share: gastos > 0 ? Math.round((c.spent / gastos) * 100) : 0,
    }));
    const balance = ingresos - gastos;
    const ahorroPct = ingresos > 0 ? Math.max(0, Math.round((balance / ingresos) * 100)) : 0;

    const banks: BankComputed[] = BANKS.map((b) => {
      const isPaid = !!paid[b.name];
      const currentDebt = isPaid ? b.debt - b.min : b.debt;
      return { ...b, currentDebt, pctUsed: Math.round((currentDebt / b.limit) * 100), paid: isPaid };
    });
    const deudaTotal = banks.reduce((a, b) => a + b.currentDebt, 0);

    const flowScale = balance / FLOW_SHAPE[FLOW_SHAPE.length - 1];
    const flow = FLOW_SHAPE.map((v) => v * flowScale);

    const presupTotal = CATEGORIES.reduce((a, c) => a + c.budget, 0);

    return {
      oculto,
      toggleOculto,
      onboarded,
      finishOnboarding,
      transactions,
      addTransaction,
      categories,
      ingresos,
      gastos,
      balance,
      ahorroPct,
      banks,
      deudaTotal,
      markBankPaid,
      debitAccounts: DEBIT_ACCOUNTS,
      flow,
      presupTotal,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oculto, onboarded, paid, transactions]);

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance(): FinanceContextValue {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within a FinanceProvider');
  return ctx;
}
