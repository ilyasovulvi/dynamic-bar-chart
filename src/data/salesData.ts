import type { DataRow, Region, Category } from '../types';

export const REGIONS: Region[] = ['North', 'South', 'East', 'West'];
export const CATEGORIES: Category[] = ['Electronics', 'Apparel', 'Food', 'Furniture', 'Beauty'];
export const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const BAR_COLORS = ['#6c63ff','#ff6584','#43e97b','#f9c74f','#4cc9f0','#f77f00','#a8dadc'];

const BASE_VALUES: Record<Category, number> = {
  Electronics: 420,
  Apparel: 280,
  Food: 190,
  Furniture: 360,
  Beauty: 150,
};

function seededRandom(i: number): number {
  return (((Math.sin(i * 9301 + 49297) * 233280) % 1) + 1) / 2;
}

export const RAW_DATA: DataRow[] = (() => {
  const rows: DataRow[] = [];
  let idx = 0;
  for (let yr = 2023; yr <= 2024; yr++) {
    for (let m = 0; m < 12; m++) {
      REGIONS.forEach((region) => {
        CATEGORIES.forEach((category) => {
          const base = BASE_VALUES[category];
          const seasonality = 1 + 0.3 * Math.sin(((m - 3) * Math.PI) / 6);
          const value = Math.round(base * seasonality * (0.7 + seededRandom(idx++) * 0.7));
          rows.push({ year: yr, month: m, region, category, value });
        });
      });
    }
  }
  return rows;
})();
