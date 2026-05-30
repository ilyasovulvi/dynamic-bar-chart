import React, { useState, useMemo, useRef, memo } from 'react';
import { BAR_COLORS } from '../data/salesData';
import type { ChartGroup, TooltipState } from '../types';
import Tooltip from './Tooltip';
import styles from './BarChart.module.css';

const W = 900;
const H = 380;
const PAD_LEFT = 60;
const PAD_BOTTOM = 50;
const PAD_TOP = 20;
const PAD_RIGHT = 20;
const CHART_W = W - PAD_LEFT - PAD_RIGHT;
const CHART_H = H - PAD_BOTTOM - PAD_TOP;

interface Props {
  groups: ChartGroup[];
  legendKeys: string[];
}

function buildYTicks(maxVal: number): number[] {
  const rawStep = maxVal / 5;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const step = Math.ceil(rawStep / magnitude) * magnitude || 100;
  const ticks: number[] = [];
  for (let v = 0; v <= maxVal + step; v += step) {
    ticks.push(v);
    if (v > maxVal) break;
  }
  return ticks;
}

const BarChart: React.FC<Props> = memo(({ groups, legendKeys }) => {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const animKey = useRef(0);
  const prevGroups = useRef<ChartGroup[]>([]);
  if (prevGroups.current !== groups) {
    animKey.current += 1;
    prevGroups.current = groups;
  }

  const maxVal = useMemo(() => {
    return Math.max(
      ...groups.map((g) => Object.values(g.data).reduce((a, b) => a + b, 0)),
      1
    );
  }, [groups]);

  const yTicks = useMemo(() => buildYTicks(maxVal), [maxVal]);
  const topY = yTicks[yTicks.length - 1] || 1;

  if (groups.length === 0) {
    return (
      <div className={styles.noData}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
          <rect x="4" y="20" width="8" height="16" rx="2" fill="currentColor" />
          <rect x="16" y="12" width="8" height="24" rx="2" fill="currentColor" />
          <rect x="28" y="6" width="8" height="30" rx="2" fill="currentColor" />
        </svg>
        No data matches your filters.
      </div>
    );
  }

  const groupW = CHART_W / groups.length;
  const barPad = Math.max(4, groupW * 0.12);
  const innerW = groupW - barPad * 2;
  const barW = Math.max(4, innerW / legendKeys.length - 2);

  return (
    <div className={styles.wrapper}>
      <Tooltip tooltip={tooltip} />

      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        style={{ minWidth: Math.max(500, groups.length * 60) }}
        aria-label="Sales bar chart"
        role="img"
      >
        <defs>
          {legendKeys.map((_, i) => (
            <linearGradient
              key={`${i}-${animKey.current}`}
              id={`grad-${i}-${animKey.current}`}
              x1="0" y1="0" x2="0" y2="1"
            >
              <stop offset="0%" stopColor={BAR_COLORS[i % BAR_COLORS.length]} stopOpacity="1" />
              <stop offset="100%" stopColor={BAR_COLORS[i % BAR_COLORS.length]} stopOpacity="0.5" />
            </linearGradient>
          ))}
        </defs>

        {yTicks.map((v) => {
          const y = PAD_TOP + CHART_H - (v / topY) * CHART_H;
          return (
            <g key={v}>
              <line
                x1={PAD_LEFT} y1={y}
                x2={PAD_LEFT + CHART_W} y2={y}
                stroke="#2a2a3d" strokeWidth="1"
                strokeDasharray={v === 0 ? undefined : '4,4'}
              />
              <text x={PAD_LEFT - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#6b6b8a">
                {v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}
              </text>
            </g>
          );
        })}

        {groups.map((g, gi) => {
          const gx = PAD_LEFT + gi * groupW + barPad;
          return (
            <g key={g.key}>
              {legendKeys.map((k, ki) => {
                const val = g.data[k] ?? 0;
                const bh = (val / topY) * CHART_H;
                const bx = gx + ki * (barW + 2);
                const by = PAD_TOP + CHART_H - bh;
                const color = BAR_COLORS[ki % BAR_COLORS.length];
                const animDelay = `${gi * 0.03 + ki * 0.015}s`;

                return (
                  <rect
                    key={k}
                    x={bx} y={by}
                    width={barW} height={bh}
                    rx="3"
                    fill={`url(#grad-${ki}-${animKey.current})`}
                    className={styles.bar}
                    style={{
                      transformOrigin: `${bx + barW / 2}px ${PAD_TOP + CHART_H}px`,
                      animationDelay: animDelay,
                    }}
                    onMouseEnter={(e) =>
                      setTooltip({ x: e.clientX, y: e.clientY, group: g.key, key: k, value: val, color })
                    }
                    onMouseMove={(e) =>
                      setTooltip((t) => (t ? { ...t, x: e.clientX, y: e.clientY } : null))
                    }
                    onMouseLeave={() => setTooltip(null)}
                  />
                );
              })}

              <text
                x={PAD_LEFT + gi * groupW + groupW / 2}
                y={PAD_TOP + CHART_H + 18}
                textAnchor="middle"
                fontSize="11"
                fill="#6b6b8a"
              >
                {g.key.length > 8 ? `${g.key.slice(0, 7)}…` : g.key}
              </text>
            </g>
          );
        })}
        
        <line x1={PAD_LEFT} y1={PAD_TOP} x2={PAD_LEFT} y2={PAD_TOP + CHART_H} stroke="#2a2a3d" strokeWidth="1.5" />
        <line x1={PAD_LEFT} y1={PAD_TOP + CHART_H} x2={PAD_LEFT + CHART_W} y2={PAD_TOP + CHART_H} stroke="#2a2a3d" strokeWidth="1.5" />
      </svg>
    </div>
  );
});

BarChart.displayName = 'BarChart';
export default BarChart;
