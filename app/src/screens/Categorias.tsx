import { CategoryIcon } from '../components/Icon';
import { useFinance } from '../state/FinanceContext';
import { formatMoney } from '../utils/format';

const RAMP = [
  'var(--color-accent-400)',
  'var(--color-accent-500)',
  'var(--color-accent-600)',
  'var(--color-accent-700)',
  'var(--color-accent-800)',
  'var(--color-accent-900)',
];

export function Categorias() {
  const { categories, gastos, oculto } = useFinance();

  return (
    <div className="screen noscroll">
      <h4 style={{ fontSize: 22, margin: '0 0 4px' }}>Categorías</h4>
      <div style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 20 }}>
        Gasto del mes · {formatMoney(gastos, oculto)}
      </div>

      <div style={{ display: 'flex', height: 10, borderRadius: 5, overflow: 'hidden', gap: 2, marginBottom: 22 }}>
        {categories.map((c, i) => (
          <div
            key={c.id}
            style={{
              width: `${c.share}%`,
              background: RAMP[i % RAMP.length],
              transformOrigin: 'left',
              animation: 'growX .9s cubic-bezier(.3,.7,.2,1) both',
              animationDelay: `${i * 70}ms`,
            }}
          />
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {categories.map((c, i) => (
          <div
            key={c.id}
            className="hr-row-bottom"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 13,
              padding: '14px 0',
              animation: 'popIn .45s cubic-bezier(.2,.7,.2,1) both',
              animationDelay: `${i * 70}ms`,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 3, background: RAMP[i % RAMP.length], flex: 'none' }} />
            <CategoryIcon name={c.icon} size={18} color="var(--color-neutral-300)" style={{ width: 22, textAlign: 'center', flex: 'none' }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{c.name}</div>
              <div style={{ fontSize: 11.5, color: 'var(--color-neutral-500)' }}>{c.movs} movimientos</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{formatMoney(c.spent, oculto)}</div>
              <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>{c.share}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
