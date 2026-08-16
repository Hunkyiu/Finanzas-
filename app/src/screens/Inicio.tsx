import { useMemo } from 'react';
import { CreditCard, CaretRight, Eye, EyeSlash } from '../components/Icon';
import { TxnRow } from '../components/TxnRow';
import { useFinance } from '../state/FinanceContext';
import { formatMoney, monthKicker } from '../utils/format';
import { toRowData } from '../utils/txn';
import type { Screen } from '../data/types';

export function Inicio({ navigate }: { navigate: (s: Screen) => void }) {
  const { oculto, toggleOculto, balance, ingresos, gastos, ahorroPct, deudaTotal, banks, flow, transactions, categories } =
    useFinance();

  const spark = useMemo(() => {
    const max = Math.max(...flow, 1);
    const W = 340;
    const H = 88;
    const pts = flow.map((v, i) => [
      (i / (flow.length - 1)) * W,
      H - 6 - (v / max) * (H - 16),
    ]);
    const path = 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
    const area = path + ` L${W} ${H} L0 ${H} Z`;
    const end = pts[pts.length - 1];
    return { path, area, endX: end[0], endY: end[1] };
  }, [flow]);

  const recientes = useMemo(
    () =>
      [...transactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 4)
        .map((t) => toRowData(t, categories)),
    [transactions, categories],
  );

  return (
    <div className="screen noscroll">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 16, height: 2, background: 'var(--color-accent)' }} />
          <h6 style={{ margin: 0, color: 'var(--color-neutral-500)' }}>{monthKicker()}</h6>
        </div>
        <div
          onClick={toggleOculto}
          style={{
            width: 44,
            height: 44,
            margin: '-10px -10px 0 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--color-neutral-400)',
          }}
        >
          {oculto ? <EyeSlash size={20} /> : <Eye size={20} />}
        </div>
      </div>

      <div style={{ fontSize: 13, color: 'var(--color-neutral-400)', margin: '14px 0 2px' }}>Balance del mes</div>
      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: 52, lineHeight: 1.05, letterSpacing: '-.03em' }}>
        {(balance >= 0 ? '+' : '') + formatMoney(balance, oculto)}
      </div>

      <div style={{ display: 'flex', gap: 26, margin: '16px 0 6px' }}>
        <div style={{ borderLeft: '2px solid var(--color-accent)', paddingLeft: 10 }}>
          <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Ingresos</div>
          <div style={{ fontSize: 16, fontWeight: 500, fontFamily: 'var(--font-heading)', color: 'var(--color-accent-300)' }}>
            {'+' + formatMoney(ingresos, oculto)}
          </div>
        </div>
        <div style={{ borderLeft: '2px solid var(--color-neutral-700)', paddingLeft: 10 }}>
          <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Gastos</div>
          <div style={{ fontSize: 16, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{formatMoney(gastos, oculto)}</div>
        </div>
        <div style={{ borderLeft: '2px solid var(--color-neutral-700)', paddingLeft: 10 }}>
          <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Ahorro</div>
          <div style={{ fontSize: 16, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{ahorroPct}%</div>
        </div>
      </div>

      <div style={{ margin: '18px 0 8px' }}>
        <svg viewBox="0 0 340 96" style={{ width: '100%', display: 'block', overflow: 'visible' }}>
          <defs>
            <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9184d9" stopOpacity=".22" />
              <stop offset="1" stopColor="#9184d9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={spark.area} fill="url(#sparkFill)" />
          <path
            d={spark.path}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={600}
            style={{
              animation: 'drawLine 1.6s cubic-bezier(.3,.6,.2,1) both',
              filter: 'drop-shadow(0 0 6px color-mix(in srgb, var(--color-accent) 60%, transparent))',
            }}
          />
          <circle cx={spark.endX} cy={spark.endY} r={3.5} fill="var(--color-accent)" style={{ animation: 'pulse 2s infinite' }} />
        </svg>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 10.5,
            color: 'var(--color-neutral-600)',
            marginTop: 6,
            whiteSpace: 'nowrap',
            gap: 8,
          }}
        >
          <span>1 {new Date().toLocaleDateString('es-MX', { month: 'short' }).replace('.', '')}</span>
          <span>Flujo acumulado</span>
          <span>hoy</span>
        </div>
      </div>

      {banks.length > 0 && (
        <div
          onClick={() => navigate('bancos')}
          className="hr-row-top hr-row-bottom"
          style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '16px 0', marginTop: 16, cursor: 'pointer' }}
        >
          <CreditCard size={20} color="var(--color-accent)" />
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: 13.5, color: 'var(--color-neutral-400)' }}>
              Deuda en {banks.length} tarjeta{banks.length === 1 ? '' : 's'} ·{' '}
            </span>
            <span style={{ fontSize: 13.5, fontWeight: 500 }}>{formatMoney(deudaTotal, oculto)}</span>
          </div>
          <CaretRight color="var(--color-neutral-600)" />
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '22px 0 4px' }}>
        <h6 style={{ margin: 0, color: 'var(--color-neutral-500)' }}>Recientes</h6>
        {transactions.length > 0 && (
          <div
            onClick={() => navigate('movs')}
            style={{ fontSize: 12.5, color: 'var(--color-accent)', cursor: 'pointer', padding: '6px 0 6px 12px', whiteSpace: 'nowrap' }}
          >
            Ver todo
          </div>
        )}
      </div>
      {recientes.length === 0 ? (
        <div style={{ fontSize: 13.5, color: 'var(--color-neutral-500)', padding: '8px 0 24px' }}>
          Aún no registras movimientos. Usa el botón + para agregar el primero.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {recientes.map((t, i) => (
            <TxnRow key={i} data={t} oculto={oculto} style={{ animation: 'popIn .45s cubic-bezier(.2,.7,.2,1) both', animationDelay: `${i * 60}ms` }} />
          ))}
        </div>
      )}
    </div>
  );
}
