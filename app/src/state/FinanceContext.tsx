import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Category, CreditBank, DebitAccount, IconName, Txn, TxnKind } from '../data/types';
import { newId } from '../utils/id';
import { loadJSON, saveJSON } from './storage';

export interface CategoryComputed extends Category {
  spent: number;
  movs: number;
  share: number; // 0-100
}

export interface BankComputed extends CreditBank {
  pctUsed: number; // 0-100
}

interface FinanceContextValue {
  oculto: boolean;
  toggleOculto: () => void;

  onboarded: boolean;
  finishOnboarding: () => void;

  transactions: Txn[];
  addTransaction: (input: { kind: TxnKind; amount: number; catId: string | null; bank: string }) => void;

  categories: CategoryComputed[];
  addCategory: (input: { name: string; icon: IconName; budget: number }) => void;
  updateCategory: (id: string, input: { name: string; icon: IconName; budget: number }) => void;
  removeCategory: (id: string) => void;

  ingresos: number;
  gastos: number;
  balance: number;
  ahorroPct: number;

  banks: BankComputed[];
  addBank: (input: { name: string; last4: string; limit: number; corte: string; min: number; debt: number }) => void;
  removeBank: (id: string) => void;
  recordPayment: (id: string, amount: number) => void;
  deudaTotal: number;

  debitAccounts: DebitAccount[];
  addDebitAccount: (input: { name: string; balance: number }) => void;
  removeDebitAccount: (id: string) => void;

  flow: number[];
  presupTotal: number;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

function buildMonthlyFlow(transactions: Txn[]): number[] {
  const now = new Date();
  const daysSoFar = now.getDate();
  const dailyNet = new Array(daysSoFar).fill(0);
  for (const t of transactions) {
    const d = new Date(t.date);
    if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()) {
      dailyNet[d.getDate() - 1] += t.amount;
    }
  }
  const flow = [0];
  let running = 0;
  for (let i = 0; i < daysSoFar; i++) {
    running += dailyNet[i];
    flow.push(running);
  }
  return flow;
}

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [oculto, setOculto] = useState(() => loadJSON('oculto', false));
  const [onboarded, setOnboarded] = useState(() => loadJSON('onboarded', false));
  const [categories, setCategories] = useState<Category[]>(() => loadJSON('categories', []));
  const [banks, setBanks] = useState<CreditBank[]>(() => loadJSON('banks', []));
  const [debitAccounts, setDebitAccounts] = useState<DebitAccount[]>(() => loadJSON('debitAccounts', []));
  const [transactions, setTransactions] = useState<Txn[]>(() => loadJSON('transactions', []));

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

  function addCategory(input: { name: string; icon: IconName; budget: number }) {
    setCategories((prev) => {
      const next = [...prev, { id: newId('cat'), ...input }];
      saveJSON('categories', next);
      return next;
    });
  }

  function updateCategory(id: string, input: { name: string; icon: IconName; budget: number }) {
    setCategories((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, ...input } : c));
      saveJSON('categories', next);
      return next;
    });
  }

  function removeCategory(id: string) {
    setCategories((prev) => {
      const next = prev.filter((c) => c.id !== id);
      saveJSON('categories', next);
      return next;
    });
  }

  function addBank(input: { name: string; last4: string; limit: number; corte: string; min: number; debt: number }) {
    setBanks((prev) => {
      const next = [...prev, { id: newId('bank'), ...input }];
      saveJSON('banks', next);
      return next;
    });
  }

  function removeBank(id: string) {
    setBanks((prev) => {
      const next = prev.filter((b) => b.id !== id);
      saveJSON('banks', next);
      return next;
    });
  }

  function recordPayment(id: string, amount: number) {
    setBanks((prev) => {
      const next = prev.map((b) => (b.id === id ? { ...b, debt: Math.max(0, b.debt - amount) } : b));
      saveJSON('banks', next);
      return next;
    });
  }

  function addDebitAccount(input: { name: string; balance: number }) {
    setDebitAccounts((prev) => {
      const next = [...prev, { id: newId('debit'), ...input }];
      saveJSON('debitAccounts', next);
      return next;
    });
  }

  function removeDebitAccount(id: string) {
    setDebitAccounts((prev) => {
      const next = prev.filter((a) => a.id !== id);
      saveJSON('debitAccounts', next);
      return next;
    });
  }

  function addTransaction(input: { kind: TxnKind; amount: number; catId: string | null; bank: string }) {
    const cat = input.catId ? categories.find((c) => c.id === input.catId) : null;
    const signedAmount = input.kind === 'gasto' ? -Math.abs(input.amount) : Math.abs(input.amount);
    const txn: Txn = {
      id: newId('txn'),
      name: input.kind === 'gasto' ? (cat?.name ?? 'Gasto') : 'Ingreso',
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
    setBanks((prev) => {
      const idx = prev.findIndex((b) => b.name === input.bank);
      if (idx === -1) return prev;
      const next = [...prev];
      next[idx] = { ...next[idx], debt: Math.max(0, next[idx].debt - signedAmount) };
      saveJSON('banks', next);
      return next;
    });
    setDebitAccounts((prev) => {
      const idx = prev.findIndex((a) => a.name === input.bank);
      if (idx === -1) return prev;
      const next = [...prev];
      next[idx] = { ...next[idx], balance: next[idx].balance + signedAmount };
      saveJSON('debitAccounts', next);
      return next;
    });
  }

  const value = useMemo<FinanceContextValue>(() => {
    const ingresos = transactions.filter((t) => t.amount > 0).reduce((a, t) => a + t.amount, 0);
    const gastos = transactions.filter((t) => t.amount < 0).reduce((a, t) => a + Math.abs(t.amount), 0);
    const balance = ingresos - gastos;
    const ahorroPct = ingresos > 0 ? Math.max(0, Math.round((balance / ingresos) * 100)) : 0;

    const categoriesComputed: CategoryComputed[] = categories.map((c) => {
      const catTxns = transactions.filter((t) => t.catId === c.id && t.amount < 0);
      const spent = catTxns.reduce((a, t) => a + Math.abs(t.amount), 0);
      return { ...c, spent, movs: catTxns.length, share: gastos > 0 ? Math.round((spent / gastos) * 100) : 0 };
    });

    const banksComputed: BankComputed[] = banks.map((b) => ({ ...b, pctUsed: b.limit > 0 ? Math.round((b.debt / b.limit) * 100) : 0 }));
    const deudaTotal = banks.reduce((a, b) => a + b.debt, 0);

    const flow = buildMonthlyFlow(transactions);
    const presupTotal = categories.reduce((a, c) => a + c.budget, 0);

    return {
      oculto,
      toggleOculto,
      onboarded,
      finishOnboarding,
      transactions,
      addTransaction,
      categories: categoriesComputed,
      addCategory,
      updateCategory,
      removeCategory,
      ingresos,
      gastos,
      balance,
      ahorroPct,
      banks: banksComputed,
      addBank,
      removeBank,
      recordPayment,
      deudaTotal,
      debitAccounts,
      addDebitAccount,
      removeDebitAccount,
      flow,
      presupTotal,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oculto, onboarded, categories, banks, debitAccounts, transactions]);

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance(): FinanceContextValue {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within a FinanceProvider');
  return ctx;
}
