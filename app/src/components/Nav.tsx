import { ChartPieSlice, CreditCard, House, ListBullets, Plus, Tag } from './Icon';
import type { Screen } from '../data/types';

const ITEMS: { screen: Screen; Icon: typeof House }[] = [
  { screen: 'inicio', Icon: House },
  { screen: 'movs', Icon: ListBullets },
  { screen: 'cats', Icon: Tag },
  { screen: 'bancos', Icon: CreditCard },
  { screen: 'presup', Icon: ChartPieSlice },
];

export function Nav({
  current,
  onNavigate,
  onOpenSheet,
}: {
  current: Screen;
  onNavigate: (s: Screen) => void;
  onOpenSheet: () => void;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 26,
        display: 'flex',
        justifyContent: 'center',
        gap: 10,
        animation: 'popIn .4s cubic-bezier(.2,.7,.2,1)',
        zIndex: 5,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: 4,
          borderRadius: 999,
          background: 'color-mix(in srgb, var(--color-surface) 86%, transparent)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        {ITEMS.map(({ screen, Icon }) => {
          const active = current === screen;
          return (
            <div
              key={screen}
              onClick={() => onNavigate(screen)}
              style={{
                width: 46,
                height: 46,
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                cursor: 'pointer',
                color: active ? 'var(--color-accent)' : 'var(--color-neutral-400)',
                transition: 'all .25s cubic-bezier(.2,.7,.2,1)',
              }}
            >
              <Icon size={21} weight={active ? 'fill' : 'regular'} />
              <div style={{ width: 4, height: 4, borderRadius: '50%', background: active ? 'var(--color-accent)' : 'transparent', transition: 'all .25s' }} />
            </div>
          );
        })}
      </div>
      <div
        onClick={onOpenSheet}
        style={{
          width: 54,
          height: 54,
          borderRadius: '50%',
          border: '1px solid var(--color-accent)',
          color: 'var(--color-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          background: 'color-mix(in srgb, var(--color-surface) 86%, transparent)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          boxShadow: 'var(--shadow-md), 0 0 18px color-mix(in srgb, var(--color-accent) 25%, transparent)',
          transition: 'all .2s',
        }}
      >
        <Plus size={23} />
      </div>
    </div>
  );
}
