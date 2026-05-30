export type Region = 'North' | 'South' | 'East' | 'West';
export type Category = 'Electronics' | 'Apparel' | 'Food' | 'Furniture' | 'Beauty';
export type GroupBy = 'month' | 'category' | 'region';

export interface DataRow {
  year: number;
  month: number; 
  region: Region;
  category: Category;
  value: number;
}

export interface Filters {
  year: string;       
  region: string;     
  category: string;   
  groupBy: GroupBy;
  topN: number;
}

export interface ChartGroup {
  key: string;
  data: Record<string, number>;
}

export interface TooltipState {
  x: number;
  y: number;
  group: string;
  key: string;
  value: number;
  color: string;
}

export interface Stats {
  total: number;
  avg: number;
  max: number;
  count: number;
}
