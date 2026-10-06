export interface SplitAction {
  id: string;
  label: string;
  /** nb-icon name from the EVA pack, e.g. 'file-text-outline'. */
  icon?: string;
  disabled?: boolean;
}
