import { useEffect, useState } from 'react';
import { CategoryIcon } from './Icon';
import type { TxnKind } from '../data/types';
import { useFinance } from '../state/FinanceContext';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'];

export function RegistroSheet({ open, onClose, onSaved }: { open: boolean; onClose: () => void; onSaved: () => void }) {
  const { addTransaction, categories, banks, debitAccounts } = useFinance();
  const bankChips = [...banks.map((b) => b.name), ...debitAccounts.map((a) => a.name), 'Efectivo'];

  const [tipo, setTipo] = useState<TxnKind>('gasto');
  const [amt, setAmt] = useState('');
  const [cat, setCat] = useState('');
  const [bank, setBank] = useState(bankChips[0]);

  useEffect(() => {
    if (open) {
      setTipo('gasto');
      setAmt('');
      setCat(categories[0]?.id ?? '');
      setBank(bankChips[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  function pressKey(k: string) {
    setAmt((a) => {
      if (k === '⌫') return a.slice(0, -1);
      if (k === '.') return a.includes('.') ? a : (a || '0') + '.';
      return a.replace('.', '').length < 7 ? a + k : a;
    });
  }

  const needsCategory = tipo === 'gasto' && categories.length === 0;
  const canSave = parseFloat(amt || '0') > 0 && !needsCategory && (tipo === 'ingreso' || !!cat);

  function save() {
    if (!canSave) return;
    addTransaction({ kind: tipo, amount: parseFloat(amt), catId: tipo === 'gasto' ? cat : null, bank });
    onSaved();
  }

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'color-mix(in srgb, var(--color-neutral-900) 60%, transparent)',
          backdropFilter: 'blur(3px)',
          WebkitBackdropFilter: 'blur(3px)',
          animation: 'fadeIn .25s',
          zIndex: 9,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 10,
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
          boxShadow: 'var(--shadow-lg)',
          padding: '14px 22px calc(30px + env(safe-area-inset-bottom))',
          animation: 'sheetUp .4s cubic-bezier(.32,.72,.24,1)',
        }}
      >
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'var(--color-neutral-700)', margin: '0 auto 16px' }} />

        <div className="seg" style={{ marginBottom: 14 }}>
          {(['gasto', 'ingreso'] as TxnKind[]).map((t) => (
            <button key={t} className={`seg-opt${tipo === t ? ' active' : ''}`} onClick={() => setTipo(t)}>
              {t === 'gasto' ? 'Gasto' : 'Ingreso'}
            </button>
          ))}
        </div>

        <div style={{ textAlign: 'center', padding: '6px 0 14px' }}>
          <span
            style={{
              fontSize: 38,
              fontWeight: 500,
              fontFamily: 'var(--font-heading)',
              letterSpacing: '-.02em',
              color: amt ? 'var(--color-text)' : 'var(--color-neutral-600)',
            }}
          >
            ${amt || '0'}
          </span>
          <span
            style={{
              display: 'inline-block',
              width: 2,
              height: 30,
              background: 'var(--color-accent)',
              marginLeft: 3,
              verticalAlign: -4,
              animation: 'blink 1.1s infinite',
            }}
          />
        </div>

        {tipo === 'gasto' &&
          (needsCategory ? (
            <div style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', padding: '0 0 12px' }}>
              Primero crea una categoría en la pestaña Categorías.
            </div>
          ) : (
            <div className="noscroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 12, marginBottom: 2 }}>
              {categories.map((c) => {
                const isSel = cat === c.id;
                return (
                  <div
                    key={c.id}
                    onClick={() => setCat(c.id)}
                    style={{
                      flex: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 13px',
                      borderRadius: 999,
                      fontSize: 12.5,
                      cursor: 'pointer',
                      border: `1px solid ${isSel ? 'var(--color-accent)' : 'var(--color-divider)'}`,
                      color: isSel ? 'var(--color-accent)' : 'var(--color-neutral-400)',
                      background: isSel ? 'color-mix(in srgb, var(--color-accent) 10%, transparent)' : 'transparent',
                      transition: 'all .2s',
                    }}
                  >
                    <CategoryIcon name={c.icon} size={15} />
                    {c.name}
                  </div>
                );
              })}
            </div>
          ))}

        <div className="noscroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 14 }}>
          {bankChips.map((b) => {
            const isSel = bank === b;
            return (
              <div
                key={b}
                onClick={() => setBank(b)}
                style={{
                  flex: 'none',
                  padding: '7px 13px',
                  borderRadius: 999,
                  fontSize: 12,
                  cursor: 'pointer',
                  border: `1px solid ${isSel ? 'var(--color-accent)' : 'var(--color-divider)'}`,
                  color: isSel ? 'var(--color-accent)' : 'var(--color-neutral-400)',
                  background: isSel ? 'color-mix(in srgb, var(--color-accent) 10%, transparent)' : 'transparent',
                  transition: 'all .2s',
                }}
              >
                {b}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 14 }}>
          {KEYS.map((k) => (
            <div
              key={k}
              onClick={() => pressKey(k)}
              style={{
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius-md)',
                fontSize: 19,
                fontWeight: 500,
                cursor: 'pointer',
                color: 'var(--color-text)',
                transition: 'background .15s',
              }}
            >
              {k}
            </div>
          ))}
        </div>

        <button className="btn btn-primary btn-block" onClick={save} disabled={!canSave} style={{ minHeight: 48, fontSize: 15 }}>
          Guardar {tipo}
        </button>
      </div>
    </>
  );
}
