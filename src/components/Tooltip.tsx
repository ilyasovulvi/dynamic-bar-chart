import React from 'react';
import type { TooltipState } from '../types';
import styles from './Tooltip.module.css';

interface Props {
  tooltip: TooltipState | null;
}

const Tooltip: React.FC<Props> = ({ tooltip }) => {
  if (!tooltip) return null;
  return (
    <div
      className={styles.tooltip}
      style={{ left: tooltip.x + 14, top: tooltip.y - 10 }}
    >
      <div className={styles.label}>{tooltip.group} · {tooltip.key}</div>
      <div className={styles.value} style={{ color: tooltip.color }}>
        {tooltip.value.toLocaleString()}
      </div>
    </div>
  );
};

export default Tooltip;
