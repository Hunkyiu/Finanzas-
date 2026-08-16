import { useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { CategoryIcon } from '../components/Icon';
import { ONBOARDING } from '../data/seed';
import { useFinance } from '../state/FinanceContext';

export function Onboarding() {
  const { finishOnboarding } = useFinance();
  const [step, setStep] = useState(0);
  const ob = ONBOARDING[step];
  const isLast = step === ONBOARDING.length - 1;

  function next() {
    if (isLast) finishOnboarding();
    else setStep((s) => s + 1);
  }

  return (
    <div className="screen-onboard">
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div
          onClick={finishOnboarding}
          style={{ fontSize: 13, color: 'var(--color-neutral-500)', cursor: 'pointer', padding: 8 }}
        >
          Saltar
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 500,
            fontSize: 150,
            lineHeight: 1,
            letterSpacing: '-.04em',
            color: 'var(--color-accent-900)',
            position: 'absolute',
            top: '6%',
            left: -6,
            userSelect: 'none',
          }}
        >
          {'0' + (step + 1)}
        </div>
        <div style={{ position: 'relative', marginTop: 90 }}>
          <CategoryIcon
            name={ob.icon}
            size={44}
            color="var(--color-accent)"
            style={{ filter: 'drop-shadow(0 0 14px color-mix(in srgb, var(--color-accent) 55%, transparent))' }}
          />
          <div
            style={{
              width: 44,
              height: 2,
              background: 'var(--color-accent)',
              margin: '22px 0 18px',
              boxShadow: '0 0 12px color-mix(in srgb, var(--color-accent) 60%, transparent)',
            }}
          />
          <h2 style={{ fontSize: 30, margin: '0 0 12px', maxWidth: 280 }}>{ob.title}</h2>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--color-neutral-400)', margin: 0, maxWidth: 280 }}>
            {ob.body}
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 7 }}>
          {ONBOARDING.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === step ? 22 : 6,
                height: 5,
                borderRadius: 3,
                background: i === step ? 'var(--color-accent)' : 'var(--color-neutral-700)',
                transition: 'all .35s cubic-bezier(.2,.7,.2,1)',
              }}
            />
          ))}
        </div>
        <button className="btn btn-primary" onClick={next} style={{ minHeight: 44, paddingInline: 22 }}>
          {isLast ? 'Empezar' : 'Continuar'} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
