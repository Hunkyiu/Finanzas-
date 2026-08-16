import { useMemo, useState } from 'react';
import { TxnRow } from '../components/TxnRow';
import { useFinance } from '../state/FinanceContext';
import { dayHeading } from '../utils/format';
import { toRowData } from '../utils/txn';
import type { MovFilter } from '../data/types';

const FILTERS: MovFilter[] = ['Todos', 'Gastos', 'Ingresos'];

export function Movimientos() {
  const { transactions, oculto, categories } = useFinance();
  const [filter, setFilter] = useState<MovFilter>('Todos');

  const groups = useMemo(() => {
    const filtered = transactions.filter((t) =>
      filter === 'Todos' ? true : filter === 'Gastos' ? t.amount < 0 : t.amount > 0,
    );
    const sorted = [...filtered].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const byDay = new Map<string, typeof sorted>();
    for (const t of sorted) {
      const key = new Date(t.date).toDateString();
      const arr = byDay.get(key) ?? [];
      arr.push(t);
      byDay.set(key, arr);
    }
    return Array.from(byDay.entries()).map(([key, items]) => ({
      key,
      heading: dayHeading(items[0].date),
      items: items.map((t) => toRowData(t, categories)),
    }));
  }, [transactions, filter, categories]);

  return (
    <div className="screen noscroll">
      <h4 style={{ fontSize: 22, margin: '0 0 16px' }}>Movimientos</h4>
      <div className="seg" style={{ marginBottom: 22 }}>
        {FILTERS.map((f) => (
          <button key={f} className={`seg-opt${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      {groups.length === 0 ? (
        <div style={{ fontSize: 13.5, color: 'var(--color-neutral-500)', padding: '24px 0' }}>Sin movimientos.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {groups.map((g) => (
            <div key={g.key} style={{ display: 'flex', gap: 16, animation: 'popIn .35s cubic-bezier(.2,.7,.2,1) both' }}>
              <div style={{ width: 44, flex: 'none', textAlign: 'right', paddingTop: 12 }}>
                <div style={{ fontSize: 10.5, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--color-neutral-500)', lineHeight: 1.3 }}>
                  {g.heading.weekday}
                  <br />
                  <span style={{ color: 'var(--color-neutral-300)', fontSize: 13, fontWeight: 500 }}>{g.heading.day}</span>
                </div>
              </div>
              <div
                style={{
                  width: 1,
                  flex: 'none',
                  background:
                    'linear-gradient(to bottom, transparent, var(--color-divider) 20px, var(--color-divider) calc(100% - 20px), transparent)',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: -2.5,
                    top: 20,
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: 'var(--color-accent)',
                    boxShadow: '0 0 8px color-mix(in srgb, var(--color-accent) 70%, transparent)',
                  }}
                />
              </div>
              <div style={{ flex: 1, minWidth: 0, padding: '4px 0 14px' }}>
                {g.items.map((t, i) => (
                  <TxnRow key={i} data={t} oculto={oculto} variant="timeline" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
