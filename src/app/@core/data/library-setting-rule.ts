export interface LibrarySettingRuleModel {
  setting_id?: number;
  role_id?: number;
  role_name?: string;
  max_day_borrowed?: number;
  max_book_borrowed?: number;
  fine_perday?: number;
  max_fee?: number;
  is_new?: boolean;
}
