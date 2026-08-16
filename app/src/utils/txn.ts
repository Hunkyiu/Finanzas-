import type { Category, Txn } from '../data/types';
import type { TxnRowData } from '../components/TxnRow';

export function toRowData(t: Txn, categories: Category[]): TxnRowData {
  if (!t.catId) {
    return { name: t.name, sub: 'Ingreso · ' + t.bank, amount: t.amount, category: null };
  }
  const category = categories.find((c) => c.id === t.catId) ?? null;
  return {
    name: t.name,
    sub: (category ? category.name : 'Categoría eliminada') + ' · ' + t.bank,
    amount: t.amount,
    category,
  };
}
