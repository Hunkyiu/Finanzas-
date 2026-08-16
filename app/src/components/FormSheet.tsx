import { useEffect, useState } from 'react';
import { CategoryIcon, Trash } from './Icon';
import { ICON_CHOICES } from '../data/seed';

export type FormField =
  | { key: string; label: string; kind: 'text'; placeholder?: string; optional?: boolean }
  | { key: string; label: string; kind: 'number'; placeholder?: string; optional?: boolean }
  | { key: string; label: string; kind: 'icon' };

export function FormSheet({
  open,
  title,
  fields,
  initial,
  submitLabel,
  onCancel,
  onSubmit,
  onDelete,
}: {
  open: boolean;
  title: string;
  fields: FormField[];
  initial?: Record<string, string>;
  submitLabel: string;
  onCancel: () => void;
  onSubmit: (values: Record<string, string>) => void;
  onDelete?: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      const next: Record<string, string> = {};
      for (const f of fields) next[f.key] = initial?.[f.key] ?? (f.kind === 'icon' ? ICON_CHOICES[0] : '');
      setValues(next);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const isValid = fields.every((f) => {
    if (f.kind === 'icon') return true;
    if ('optional' in f && f.optional) return true;
    const v = values[f.key];
    if (!v || !v.trim()) return false;
    if (f.kind === 'number') return Number.isFinite(parseFloat(v));
    return true;
  });

  function set(key: string, v: string) {
    setValues((prev) => ({ ...prev, [key]: v }));
  }

  return (
    <>
      <div
        onClick={onCancel}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'color-mix(in srgb, var(--color-neutral-900) 60%, transparent)',
          backdropFilter: 'blur(3px)',
          WebkitBackdropFilter: 'blur(3px)',
          animation: 'fadeIn .25s',
          zIndex: 19,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 20,
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
          boxShadow: 'var(--shadow-lg)',
          padding: '14px 22px calc(26px + env(safe-area-inset-bottom))',
          animation: 'sheetUp .4s cubic-bezier(.32,.72,.24,1)',
          maxHeight: '86vh',
          overflowY: 'auto',
        }}
      >
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'var(--color-neutral-700)', margin: '0 auto 16px' }} />
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          <h5 style={{ margin: 0, flex: 1 }}>{title}</h5>
          {onDelete && (
            <div className="icon-btn" onClick={onDelete} title="Eliminar">
              <Trash size={17} />
            </div>
          )}
        </div>

        {fields.map((f) => (
          <div className="field" key={f.key}>
            <label>{f.label}</label>
            {f.kind === 'icon' ? (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {ICON_CHOICES.map((icon) => (
                  <div key={icon} className={`icon-pick${values[f.key] === icon ? ' active' : ''}`} onClick={() => set(f.key, icon)}>
                    <CategoryIcon name={icon} size={18} />
                  </div>
                ))}
              </div>
            ) : (
              <input
                className="input"
                type={f.kind === 'number' ? 'number' : 'text'}
                inputMode={f.kind === 'number' ? 'decimal' : undefined}
                placeholder={f.placeholder}
                value={values[f.key] ?? ''}
                onChange={(e) => set(f.key, e.target.value)}
              />
            )}
          </div>
        ))}

        <button className="btn btn-primary btn-block" disabled={!isValid} onClick={() => onSubmit(values)} style={{ minHeight: 46, marginTop: 4 }}>
          {submitLabel}
        </button>
      </div>
    </>
  );
}
