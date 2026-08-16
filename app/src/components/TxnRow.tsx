import type { CSSProperties } from 'react';
import { ArrowDownLeft } from '@phosphor-icons/react';
import { CategoryIcon } from './Icon';
import type { CategoryDef } from '../data/types';
import { formatMoney } from '../utils/format';

export interface TxnRowData {
  name: string;
  sub: string;
  amount: number;
  category: CategoryDef | null;
}

export function TxnRow({
  data,
  oculto,
  variant = 'list',
  style,
}: {
  data: TxnRowData;
  oculto: boolean;
  variant?: 'list' | 'timeline';
  style?: CSSProperties;
}) {
  const isIncome = data.amount > 0;
  const iconSize = variant === 'list' ? 19 : 18;
  const amtStr = (isIncome ? '+' : '') + formatMoney(data.amount, oculto);
  return (
    <div
      className={variant === 'list' ? 'hr-row-bottom' : undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: variant === 'list' ? 13 : 11,
        padding: variant === 'list' ? '12px 0' : '9px 0',
        ...style,
      }}
    >
      {data.category ? (
        <CategoryIcon
          name={data.category.icon}
          size={iconSize}
          color={isIncome ? 'var(--color-accent)' : 'var(--color-neutral-400)'}
          style={{ width: iconSize + 5, textAlign: 'center', flex: 'none' }}
        />
      ) : (
        <ArrowDownLeft
          size={iconSize}
          color={isIncome ? 'var(--color-accent)' : 'var(--color-neutral-400)'}
          style={{ width: iconSize + 5, textAlign: 'center', flex: 'none' }}
        />
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: variant === 'list' ? 14 : 13.5,
            fontWeight: 500,
            whiteSpace: variant === 'timeline' ? 'nowrap' : undefined,
            overflow: variant === 'timeline' ? 'hidden' : undefined,
            textOverflow: variant === 'timeline' ? 'ellipsis' : undefined,
          }}
        >
          {data.name}
        </div>
        <div style={{ fontSize: variant === 'list' ? 11.5 : 11, color: 'var(--color-neutral-500)', marginTop: variant === 'list' ? 1 : 0 }}>
          {data.sub}
        </div>
      </div>
      <div
        style={{
          fontSize: variant === 'list' ? 14 : 13.5,
          fontWeight: 500,
          fontFamily: 'var(--font-heading)',
          whiteSpace: 'nowrap',
          color: isIncome ? 'var(--color-accent-300)' : 'var(--color-text)',
        }}
      >
        {amtStr}
      </div>
    </div>
  );
}
