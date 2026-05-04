export interface BreadcrumbItem {
  label: string;
  /** When omitted, the item is the current (non-clickable) segment */
  path?: string;
}
