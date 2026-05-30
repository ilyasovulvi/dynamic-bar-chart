import { useState, useCallback } from 'react';
import { BAR_COLORS } from './data/salesData';
import { useChartData } from './hooks/useChartData';
import BarChart from './components/BarChart';
import FiltersPanel from './components/FiltersPanel';
import StatsRow from './components/StatsRow';
import type { Filters } from './types';
import './App.css';

const DEFAULT_FILTERS: Filters = {
  year: 'all',
  region: 'all',
  category: 'all',
  groupBy: 'month',
  topN: 12,
};

function App() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  const handleFilterChange = useCallback(
    <K extends keyof Filters>(key: K, value: Filters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const { chartGroups, legendKeys, stats } = useChartData(filters);

  const subtitleParts = [
    filters.year !== 'all' ? filters.year : '2023–2024',
    filters.region !== 'all' ? filters.region : 'All Regions',
    filters.category !== 'all' ? filters.category : 'All Categories',
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>Sales <span>Analytics</span> Dashboard</h1>
        <p>Dynamic bar chart — SVG-only, no external charting libraries</p>
      </header>

      <FiltersPanel filters={filters} onChange={handleFilterChange} />

      <div className="chart-card">
        <div className="chart-header">
          <div>
            <div className="chart-title">
              Revenue by {filters.groupBy.charAt(0).toUpperCase() + filters.groupBy.slice(1)}
            </div>
            <div className="chart-subtitle">{subtitleParts.join(' · ')}</div>
          </div>

          <div className="legend">
            {legendKeys.map((k, i) => (
              <div key={k} className="legend-item">
                <div
                  className="legend-dot"
                  style={{ background: BAR_COLORS[i % BAR_COLORS.length] }}
                />
                {k}
              </div>
            ))}
          </div>
        </div>

        <BarChart
          groups={chartGroups}
          legendKeys={legendKeys}
        />

        <StatsRow stats={stats} />
      </div>
    </div>
  );
}

export default App;
