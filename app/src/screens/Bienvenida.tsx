import { ArrowRight } from '../components/Icon';

export function Bienvenida({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="screen-onboard" style={{ justifyContent: 'space-between' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div
          style={{
            width: 44,
            height: 2,
            background: 'var(--color-accent)',
            marginBottom: 20,
            boxShadow: '0 0 12px color-mix(in srgb, var(--color-accent) 60%, transparent)',
          }}
        />
        <h2 style={{ fontSize: 32, margin: '0 0 8px' }}>Hola de nuevo, Milo</h2>
        <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--color-neutral-400)', margin: 0, maxWidth: 280 }}>
          Tu salud financiera, al día.
        </p>
        <button className="btn btn-primary" onClick={onContinue} style={{ minHeight: 44, paddingInline: 22, marginTop: 32, alignSelf: 'flex-start' }}>
          Entrar <ArrowRight size={16} />
        </button>
      </div>
      <div style={{ textAlign: 'center', fontSize: 11.5, color: 'var(--color-neutral-600)', paddingTop: 24 }}>
        Aplicación creada por José Emiliano Velázquez Patiño
      </div>
    </div>
  );
}
