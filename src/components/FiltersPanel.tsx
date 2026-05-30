import React from 'react';
import { REGIONS, CATEGORIES } from '../data/salesData';
import type { Filters, GroupBy } from '../types';
import styles from './FiltersPanel.module.css';

interface Props {
  filters: Filters;
  onChange: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
}

const FiltersPanel: React.FC<Props> = ({ filters, onChange }) => {
  return (
    <div className={styles.grid}>
      <div className={styles.group}>
        <label className={styles.label}>Year</label>
        <select
          className={styles.select}
          value={filters.year}
          onChange={(e) => onChange('year', e.target.value)}
        >
          <option value="all">All Years</option>
          <option value="2023">2023</option>
          <option value="2024">2024</option>
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Region</label>
        <select
          className={styles.select}
          value={filters.region}
          onChange={(e) => onChange('region', e.target.value)}
        >
          <option value="all">All Regions</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Category</label>
        <select
          className={styles.select}
          value={filters.category}
          onChange={(e) => onChange('category', e.target.value)}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Group By</label>
        <select
          className={styles.select}
          value={filters.groupBy}
          onChange={(e) => onChange('groupBy', e.target.value as GroupBy)}
        >
          <option value="month">Month</option>
          <option value="category">Category</option>
          <option value="region">Region</option>
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Top Groups — {filters.topN}</label>
        <input
          type="range"
          className={styles.range}
          min={2}
          max={12}
          value={filters.topN}
          onChange={(e) => onChange('topN', Number(e.target.value))}
        />
        <div className={styles.rangeLabels}>
          <span>2</span>
          <span>12</span>
        </div>
      </div>
    </div>
  );
};

export default FiltersPanel;
