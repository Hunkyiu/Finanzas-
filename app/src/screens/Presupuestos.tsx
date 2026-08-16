import { CategoryIcon } from '../components/Icon';
import { useFinance } from '../state/FinanceContext';
import { formatMoney } from '../utils/format';

export function Presupuestos() {
  const { categories, gastos, presupTotal, oculto } = useFinance();
  const globalPct = presupTotal > 0 ? Math.min(100, Math.round((gastos / presupTotal) * 100)) : 0;

  if (categories.length === 0) {
    return (
      <div className="screen noscroll">
        <h4 style={{ fontSize: 22, margin: '0 0 4px' }}>Presupuestos</h4>
        <div style={{ fontSize: 13.5, color: 'var(--color-neutral-500)', padding: '8px 0 24px' }}>
          Crea categorías con un presupuesto mensual desde la pestaña Categorías para verlas aquí.
        </div>
      </div>
    );
  }

  return (
    <div className="screen noscroll">
      <h4 style={{ fontSize: 22, margin: '0 0 4px' }}>Presupuestos</h4>
      <div style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 16 }}>
        {presupTotal > 0 ? `${formatMoney(gastos, oculto)} usado de ${formatMoney(presupTotal, oculto, true)}` : 'Aún no asignas presupuestos a tus categorías.'}
      </div>

      {presupTotal > 0 && (
        <div style={{ height: 8, borderRadius: 4, background: 'var(--color-neutral-900)', overflow: 'hidden', marginBottom: 28 }}>
          <div
            style={{
              height: '100%',
              borderRadius: 4,
              background: 'var(--color-accent)',
              width: `${globalPct}%`,
              transformOrigin: 'left',
              animation: 'growX 1s cubic-bezier(.3,.7,.2,1) both',
              boxShadow: '0 0 10px color-mix(in srgb, var(--color-accent) 50%, transparent)',
            }}
          />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {categories.map((c, i) => {
          const hasBudget = c.budget > 0;
          const pct = hasBudget ? c.spent / c.budget : 0;
          const over = hasBudget && pct > 1;
          const w = hasBudget ? Math.min(100, Math.round(pct * 100)) : 0;
          return (
            <div key={c.id} style={{ animation: 'popIn .45s cubic-bezier(.2,.7,.2,1) both', animationDelay: `${i * 70}ms` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 7 }}>
                <CategoryIcon name={c.icon} size={17} color="var(--color-accent-300)" />
                <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{c.name}</div>
                {over && <span className="tag tag-outline">Excedido</span>}
                <div style={{ fontSize: 12, color: 'var(--color-neutral-500)' }}>
                  {hasBudget ? `${formatMoney(c.spent, oculto)} / ${formatMoney(c.budget, oculto, true)}` : `${formatMoney(c.spent, oculto)} · sin presupuesto`}
                </div>
              </div>
              <div style={{ height: 5, borderRadius: 3, background: 'var(--color-neutral-900)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    borderRadius: 3,
                    background: over ? 'var(--color-accent-300)' : 'var(--color-accent-600)',
                    width: `${w}%`,
                    transformOrigin: 'left',
                    animation: 'growX .9s cubic-bezier(.3,.7,.2,1) both',
                    animationDelay: `${i * 70}ms`,
                  }}
                />
              </div>
              {hasBudget && (
                <div style={{ fontSize: 11.5, color: 'var(--color-neutral-500)', marginTop: 5 }}>
                  {over ? 'Te pasaste por ' + formatMoney(c.spent - c.budget, oculto) : 'Te quedan ' + formatMoney(c.budget - c.spent, oculto)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
