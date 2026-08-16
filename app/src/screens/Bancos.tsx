import { useState } from 'react';
import { Bank, CheckCircle, Plus, Trash, WifiHigh } from '../components/Icon';
import { FormSheet } from '../components/FormSheet';
import { useFinance } from '../state/FinanceContext';
import { formatMoney } from '../utils/format';

export function Bancos() {
  const { banks, deudaTotal, oculto, addBank, removeBank, recordPayment, debitAccounts, addDebitAccount, removeDebitAccount } = useFinance();
  const [selId, setSelId] = useState<string | null>(banks[0]?.id ?? null);
  const sel = banks.find((b) => b.id === selId) ?? banks[0] ?? null;

  const [addBankOpen, setAddBankOpen] = useState(false);
  const [addDebitOpen, setAddDebitOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [justPaid, setJustPaid] = useState(false);

  const isEmpty = banks.length === 0 && debitAccounts.length === 0;

  return (
    <div className="screen noscroll" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <div style={{ padding: '0 24px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h4 style={{ fontSize: 22, margin: '0 0 4px' }}>Bancos y tarjetas</h4>
          <div style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 18 }}>
            {banks.length > 0 ? (
              <>
                Debes <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>{formatMoney(deudaTotal, oculto)}</span> en {banks.length} tarjeta
                {banks.length === 1 ? '' : 's'}
              </>
            ) : (
              'Agrega tus tarjetas de crédito y cuentas de débito.'
            )}
          </div>
        </div>
      </div>

      {isEmpty && (
        <div style={{ padding: '0 24px 8px', display: 'flex', gap: 10 }}>
          <button className="btn btn-primary" onClick={() => setAddBankOpen(true)} style={{ minHeight: 42 }}>
            <Plus size={15} /> Tarjeta
          </button>
          <button className="btn btn-secondary" onClick={() => setAddDebitOpen(true)} style={{ minHeight: 42, borderColor: 'var(--color-divider)' }}>
            <Plus size={15} /> Cuenta débito
          </button>
        </div>
      )}

      {banks.length > 0 && (
        <div className="noscroll" style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '6px 24px 18px', scrollSnapType: 'x mandatory' }}>
          {banks.map((b) => {
            const isSel = sel?.id === b.id;
            const pct = Math.min(100, b.pctUsed);
            return (
              <div
                key={b.id}
                onClick={() => {
                  setSelId(b.id);
                  setJustPaid(false);
                }}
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
                  {formatMoney(b.debt, oculto)}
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
                  <span>{b.limit > 0 ? `${b.pctUsed}% usado` : 'sin límite'}</span>
                  <span>{b.last4 ? `·· ${b.last4}` : ''}</span>
                </div>
              </div>
            );
          })}
          <div
            onClick={() => setAddBankOpen(true)}
            style={{
              flex: 'none',
              width: 100,
              height: 142,
              scrollSnapAlign: 'start',
              borderRadius: 'var(--radius-lg)',
              border: '1px dashed var(--color-divider)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              cursor: 'pointer',
              color: 'var(--color-neutral-400)',
            }}
          >
            <Plus size={20} />
            <span style={{ fontSize: 11.5 }}>Tarjeta</span>
          </div>
        </div>
      )}

      {sel && (
        <div style={{ padding: '0 24px', animation: 'popIn .35s cubic-bezier(.2,.7,.2,1) both' }}>
          <div className="hr-row-top" style={{ display: 'flex', gap: 22, padding: '14px 0' }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Límite</div>
              <div style={{ fontSize: 15, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{sel.limit > 0 ? formatMoney(sel.limit, oculto, true) : '—'}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Corte</div>
              <div style={{ fontSize: 15, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{sel.corte || '—'}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>Pago mínimo</div>
              <div style={{ fontSize: 15, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{sel.min > 0 ? formatMoney(sel.min, oculto, true) : '—'}</div>
            </div>
            <div style={{ flex: 1 }} />
            <div className="icon-btn" onClick={() => removeBank(sel.id)} title="Eliminar tarjeta" style={{ marginTop: -2 }}>
              <Trash size={16} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 6 }}>
            <button className="btn btn-primary" onClick={() => setPayOpen(true)} style={{ minHeight: 42, whiteSpace: 'nowrap' }} disabled={sel.debt <= 0}>
              Registrar pago
            </button>
            {justPaid && (
              <span style={{ fontSize: 12.5, color: 'var(--color-accent-300)', animation: 'popIn .3s', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle /> Pago registrado
              </span>
            )}
          </div>
        </div>
      )}

      <div style={{ padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', margin: sel || banks.length > 0 ? '26px 0 4px' : '10px 0 4px' }}>
          <h6 style={{ margin: 0, color: 'var(--color-neutral-500)', flex: 1 }}>Débito</h6>
          <div className="icon-btn" onClick={() => setAddDebitOpen(true)} title="Agregar cuenta">
            <Plus size={16} />
          </div>
        </div>
        {debitAccounts.length === 0 ? (
          <div style={{ fontSize: 13, color: 'var(--color-neutral-500)', padding: '8px 0 20px' }}>Sin cuentas de débito registradas.</div>
        ) : (
          debitAccounts.map((d) => (
            <div key={d.id} className="hr-row-bottom" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0' }}>
              <Bank size={18} color="var(--color-neutral-400)" />
              <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{d.name}</div>
              <div style={{ fontSize: 14, fontWeight: 500, fontFamily: 'var(--font-heading)', whiteSpace: 'nowrap', color: 'var(--color-accent-300)' }}>
                {formatMoney(d.balance, oculto)}
              </div>
              <div className="icon-btn" onClick={() => removeDebitAccount(d.id)} title="Eliminar cuenta">
                <Trash size={14} />
              </div>
            </div>
          ))
        )}
      </div>

      <FormSheet
        open={addBankOpen}
        title="Nueva tarjeta"
        submitLabel="Agregar tarjeta"
        fields={[
          { key: 'name', label: 'Banco / tarjeta', kind: 'text', placeholder: 'Ej. Nu' },
          { key: 'last4', label: 'Últimos 4 dígitos (opcional)', kind: 'text', placeholder: '1234', optional: true },
          { key: 'limit', label: 'Límite de crédito', kind: 'number', placeholder: '0', optional: true },
          { key: 'corte', label: 'Fecha de corte (opcional)', kind: 'text', placeholder: 'Ej. 12 sep', optional: true },
          { key: 'min', label: 'Pago mínimo (opcional)', kind: 'number', placeholder: '0', optional: true },
          { key: 'debt', label: 'Deuda actual (opcional)', kind: 'number', placeholder: '0', optional: true },
        ]}
        onCancel={() => setAddBankOpen(false)}
        onSubmit={(v) => {
          addBank({
            name: v.name.trim(),
            last4: v.last4.trim(),
            limit: parseFloat(v.limit) || 0,
            corte: v.corte.trim(),
            min: parseFloat(v.min) || 0,
            debt: parseFloat(v.debt) || 0,
          });
          setAddBankOpen(false);
        }}
      />

      <FormSheet
        open={addDebitOpen}
        title="Nueva cuenta de débito"
        submitLabel="Agregar cuenta"
        fields={[
          { key: 'name', label: 'Nombre', kind: 'text', placeholder: 'Ej. BBVA Débito' },
          { key: 'balance', label: 'Saldo actual', kind: 'number', placeholder: '0', optional: true },
        ]}
        onCancel={() => setAddDebitOpen(false)}
        onSubmit={(v) => {
          addDebitAccount({ name: v.name.trim(), balance: parseFloat(v.balance) || 0 });
          setAddDebitOpen(false);
        }}
      />

      {sel && (
        <FormSheet
          open={payOpen}
          title={`Pago a ${sel.name}`}
          submitLabel="Confirmar pago"
          initial={{ amount: sel.min > 0 ? String(sel.min) : '' }}
          fields={[{ key: 'amount', label: 'Monto a pagar', kind: 'number', placeholder: '0' }]}
          onCancel={() => setPayOpen(false)}
          onSubmit={(v) => {
            recordPayment(sel.id, parseFloat(v.amount) || 0);
            setPayOpen(false);
            setJustPaid(true);
            setTimeout(() => setJustPaid(false), 2500);
          }}
        />
      )}
    </div>
  );
}
