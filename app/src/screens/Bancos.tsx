import { useState } from 'react';
import { Bank, CheckCircle, WifiHigh } from '../components/Icon';
import { useFinance } from '../state/FinanceContext';
import { formatMoney } from '../utils/format';

export function Bancos() {
  const { banks, deudaTotal, oculto, markBankPaid, debitAccounts } = useFinance();
  const [selBank, setSelBank] = useState(banks[0]?.name ?? '');
  const sel = banks.find((b) => b.name === selBank) ?? banks[0];

  return (
    <div className="screen noscroll" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <div style={{ padding: '0 24px' }}>
        <h4 style={{ fontSize: 22, margin: '0 0 4px' }}>Bancos y tarjetas</h4>
        <div style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 18 }}>
          Debes <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>{formatMoney(deudaTotal, oculto)}</span> en {banks.length} tarjetas
        </div>
      </div>

      <div className="noscroll" style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '6px 24px 18px', scrollSnapType: 'x mandatory' }}>
        {banks.map((b) => {
          const isSel = selBank === b.name;
          const pct = Math.min(100, b.pctUsed);
          return (
            <div
              key={b.name}
              onClick={() => setSelBank(b.name)}
              style={{
                flex: 'none',
                width: 236,
                height: 142,
                scrollSnapAlign: 'start',
                borderRadius: 'var(--radius-lg)',
                padding: '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                background: 'linear-gradient(140deg, var(--color-surface) 0%, var(--color-bg) 100%)',
                border: `1px solid ${isSel ? 'var(--color-accent)' : 'var(--color-divider)'}`,
                boxShadow: isSel ? '0 0 20px color-mix(in srgb, var(--color-accent) 22%, transparent)' : 'var(--shadow-sm)',
                transition: 'all .3s cubic-bezier(.2,.7,.2,1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '.02em' }}>{b.name}</div>
                <div style={{ flex: 1 }} />
                <WifiHigh size={14} color="var(--color-neutral-600)" style={{ transform: 'rotate(90deg)' }} />
              </div>
              <div style={{ flex: 1 }} />
              <div style={{ fontSize: 10.5, color: 'var(--color-neutral-500)' }}>Deuda</div>
              <div style={{ fontSize: 20, fontWeight: 500, fontFamily: 'var(--font-heading)', letterSpacing: '-.01em', marginBottom: 10 }}>
                {formatMoney(b.currentDebt, oculto)}
              </div>
              <div style={{ height: 3, borderRadius: 2, background: 'var(--color-neutral-900)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    background: 'var(--color-accent)',
                    width: `${pct}%`,
                    transformOrigin: 'left',
                    animation: 'growX .9s cubic-bezier(.3,.7,.2,1) both',
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9.5, color: 'var(--color-neutral-600)', marginTop: 5, whiteSpace: 'nowrap' }}>
                <span>{b.pctUsed}% usado</span>
                <span>·· {b.last4}</span>
              </div>
            </div>
          );
        })}
      </div>

      {sel && (
        <div style={{ padding: '0 24px', animation: 'popIn .35s cubic-bezier(.2,.7,.2,1) both' }}>
          <div className="hr-row-top" style={{ display: 'flex', gap: 22, padding: '14px 0' }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Límite</div>
              <div style={{ fontSize: 15, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{formatMoney(sel.limit, oculto, true)}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Corte</div>
              <div style={{ fontSize: 15, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{sel.corte}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Pago mínimo</div>
              <div style={{ fontSize: 15, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{formatMoney(sel.min, oculto, true)}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 6 }}>
            <button
              className="btn btn-primary"
              disabled={sel.paid}
              onClick={() => markBankPaid(sel.name)}
              style={{ minHeight: 42, whiteSpace: 'nowrap' }}
            >
              {sel.paid ? 'Pagado' : 'Registrar pago'}
            </button>
            {sel.paid && (
              <span style={{ fontSize: 12.5, color: 'var(--color-accent-300)', animation: 'popIn .3s', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle /> Pago registrado
              </span>
            )}
          </div>

          <h6 style={{ color: 'var(--color-neutral-500)', margin: '26px 0 4px' }}>Débito</h6>
          {debitAccounts.map((d) => (
            <div key={d.name} className="hr-row-bottom" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0' }}>
              <Bank size={18} color="var(--color-neutral-400)" />
              <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{d.name}</div>
              <div style={{ fontSize: 14, fontWeight: 500, fontFamily: 'var(--font-heading)', whiteSpace: 'nowrap', color: 'var(--color-accent-300)' }}>
                {formatMoney(d.balance, oculto)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
