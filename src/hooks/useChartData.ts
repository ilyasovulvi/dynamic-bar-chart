import { useMemo } from 'react';
import { RAW_DATA, MONTHS } from '../data/salesData';
import type { Filters, DataRow, ChartGroup, Stats } from '../types';

function getGroupKey(d: DataRow, groupBy: Filters['groupBy']): string {
  if (groupBy === 'month') return MONTHS[d.month];
  if (groupBy === 'category') return d.category;
  return d.region;
}

function getSubKey(d: DataRow, groupBy: Filters['groupBy']): string {
  if (groupBy === 'category') return d.region;
  if (groupBy === 'region') return d.category;
  return d.category;
}

export function useChartData(filters: Filters) {
  const filtered = useMemo<DataRow[]>(() => {
    return RAW_DATA.filter(
      (d) =>
        (filters.year === 'all' || d.year === Number(filters.year)) &&
        (filters.region === 'all' || d.region === filters.region) &&
        (filters.category === 'all' || d.category === filters.category)
    );
  }, [filters.year, filters.region, filters.category]);

  const stats = useMemo<Stats>(() => {
    if (!filtered.length) return { total: 0, avg: 0, max: 0, count: 0 };
    const total = filtered.reduce((a, d) => a + d.value, 0);
    const max = filtered.reduce((a, d) => Math.max(a, d.value), 0);
    return { total, avg: Math.round(total / filtered.length), max, count: filtered.length };
  }, [filtered]);

  const topGroupKeys = useMemo<Set<string>>(() => {
    const map: Record<string, number> = {};
    filtered.forEach((d) => {
      const gk = getGroupKey(d, filters.groupBy);
      map[gk] = (map[gk] ?? 0) + d.value;
    });

    let keys: string[];
    if (filters.groupBy === 'month') {
      keys = MONTHS.filter((m) => m in map).slice(0, filters.topN);
    } else {
      keys = Object.entries(map)
        .sort((a, b) => b[1] - a[1])
        .slice(0, filters.topN)
        .map(([k]) => k);
    }
    return new Set(keys);
  }, [filtered, filters.groupBy, filters.topN]);

  const chartGroups = useMemo<ChartGroup[]>(() => {
    const map: Record<string, Record<string, number>> = {};
    filtered.forEach((d) => {
      const gk = getGroupKey(d, filters.groupBy);
      if (!topGroupKeys.has(gk)) return;
      const sk = getSubKey(d, filters.groupBy);
      if (!map[gk]) map[gk] = {};
      map[gk][sk] = (map[gk][sk] ?? 0) + d.value;
    });

    const orderedKeys =
      filters.groupBy === 'month'
        ? MONTHS.filter((m) => topGroupKeys.has(m))
        : [...topGroupKeys].sort();

    return orderedKeys.map((key) => ({ key, data: map[key] ?? {} }));
  }, [filtered, filters.groupBy, topGroupKeys]);

  const legendKeys = useMemo<string[]>(() => {
    const set = new Set<string>();
    filtered.forEach((d) => {
      if (topGroupKeys.has(getGroupKey(d, filters.groupBy))) {
        set.add(getSubKey(d, filters.groupBy));
      }
    });
    return [...set].sort();
  }, [filtered, filters.groupBy, topGroupKeys]);

  return { chartGroups, legendKeys, stats };
}
