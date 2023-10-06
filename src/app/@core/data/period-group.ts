export interface PeriodGroupModel {
  group_name?: string;
  periods?: Array<{
    period_id?: number;
    period_name?: string;
    period_shortname?: string;
  }>;
}
