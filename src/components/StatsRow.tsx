import React from 'react';
import type { Stats } from '../types';
import styles from './StatsRow.module.css';

interface Props {
  stats: Stats;
}

const StatsRow: React.FC<Props> = ({ stats }) => {
  const items: { label: string; value: React.ReactNode }[] = [
    {
      label: 'Total Revenue',
      value: <>${(stats.total / 1000).toFixed(0)}<span>k</span></>,
    },
    {
      label: 'Avg per Entry',
      value: stats.avg.toLocaleString(),
    },
    {
      label: 'Peak Value',
      value: stats.max.toLocaleString(),
    },
    {
      label: 'Data Points',
      value: stats.count,
    },
  ];

  return (
    <div className={styles.row}>
      {items.map(({ label, value }) => (
        <div key={label} className={styles.stat}>
          <div className={styles.label}>{label}</div>
          <div className={styles.value}>{value}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsRow;
