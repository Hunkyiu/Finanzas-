import { useState } from 'react';
import { CategoryIcon, Plus } from '../components/Icon';
import { FormSheet } from '../components/FormSheet';
import { useFinance } from '../state/FinanceContext';
import { formatMoney } from '../utils/format';
import type { IconName } from '../data/types';

const RAMP = [
  'var(--color-accent-400)',
  'var(--color-accent-500)',
  'var(--color-accent-600)',
  'var(--color-accent-700)',
  'var(--color-accent-800)',
  'var(--color-accent-900)',
];

export function Categorias() {
  const { categories, gastos, oculto, addCategory, updateCategory, removeCategory } = useFinance();
  const [addOpen, setAddOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const editing = categories.find((c) => c.id === editId) ?? null;

  return (
    <div className="screen noscroll">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
        <h4 style={{ fontSize: 22, margin: 0 }}>Categorías</h4>
        <div className="icon-btn" onClick={() => setAddOpen(true)} title="Agregar categoría">
          <Plus size={20} />
        </div>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--color-neutral-500)', marginBottom: 20 }}>
        Gasto del mes · {formatMoney(gastos, oculto)}
      </div>

      {categories.length === 0 ? (
        <div style={{ fontSize: 13.5, color: 'var(--color-neutral-500)', padding: '8px 0 24px' }}>
          Aún no tienes categorías. Toca el <b style={{ color: 'var(--color-text)' }}>+</b> para crear la primera (ej. Comida, Renta, Transporte) y asignarle un presupuesto.
        </div>
      ) : (
        <>
          {gastos > 0 && (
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
          )}

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {categories.map((c, i) => (
              <div
                key={c.id}
                onClick={() => setEditId(c.id)}
                className="hr-row-bottom"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 13,
                  padding: '14px 0',
                  cursor: 'pointer',
                  animation: 'popIn .45s cubic-bezier(.2,.7,.2,1) both',
                  animationDelay: `${i * 70}ms`,
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: 3, background: RAMP[i % RAMP.length], flex: 'none' }} />
                <CategoryIcon name={c.icon} size={18} color="var(--color-neutral-300)" style={{ width: 22, textAlign: 'center', flex: 'none' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{c.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--color-neutral-500)' }}>{c.movs} movimiento{c.movs === 1 ? '' : 's'}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 14, fontWeight: 500, fontFamily: 'var(--font-heading)' }}>{formatMoney(c.spent, oculto)}</div>
                  <div style={{ fontSize: 11, color: 'var(--color-neutral-500)' }}>{gastos > 0 ? `${c.share}%` : '—'}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <FormSheet
        open={addOpen}
        title="Nueva categoría"
        submitLabel="Crear categoría"
        fields={[
          { key: 'name', label: 'Nombre', kind: 'text', placeholder: 'Ej. Comida' },
          { key: 'icon', label: 'Ícono', kind: 'icon' },
          { key: 'budget', label: 'Presupuesto mensual (opcional)', kind: 'number', placeholder: '0', optional: true },
        ]}
        onCancel={() => setAddOpen(false)}
        onSubmit={(v) => {
          addCategory({ name: v.name.trim(), icon: v.icon as IconName, budget: parseFloat(v.budget) || 0 });
          setAddOpen(false);
        }}
      />

      <FormSheet
        open={!!editing}
        title="Editar categoría"
        submitLabel="Guardar cambios"
        initial={editing ? { name: editing.name, icon: editing.icon, budget: editing.budget ? String(editing.budget) : '' } : undefined}
        fields={[
          { key: 'name', label: 'Nombre', kind: 'text', placeholder: 'Ej. Comida' },
          { key: 'icon', label: 'Ícono', kind: 'icon' },
          { key: 'budget', label: 'Presupuesto mensual (opcional)', kind: 'number', placeholder: '0', optional: true },
        ]}
        onCancel={() => setEditId(null)}
        onSubmit={(v) => {
          if (editing) updateCategory(editing.id, { name: v.name.trim(), icon: v.icon as IconName, budget: parseFloat(v.budget) || 0 });
          setEditId(null);
        }}
        onDelete={
          editing
            ? () => {
                removeCategory(editing.id);
                setEditId(null);
              }
            : undefined
        }
      />
    </div>
  );
}
