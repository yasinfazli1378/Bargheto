export interface TableColumn {
  field: string;
  title: string;
  width?: string;
}

export interface TableFilter {
  key: string;
  label: string;
  type: 'text' | 'select';
  options?: { value: any; text: string }[];
}

export interface TableState {
  pageIndex: number;
  pageSize: number;
  filter: string;
  sortField: string | null;
  sortDirection: 'asc' | 'desc' | '';
}