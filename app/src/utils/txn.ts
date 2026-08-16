import { CATEGORIES } from '../data/seed';
import type { Txn } from '../data/types';
import type { TxnRowData } from '../components/TxnRow';

const BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export function toRowData(t: Txn): TxnRowData {
  const category = t.catId ? BY_ID[t.catId] ?? null : null;
  return {
    name: t.name,
    sub: (category ? category.name : 'Ingreso') + ' · ' + t.bank,
    amount: t.amount,
    category,
  };
}
