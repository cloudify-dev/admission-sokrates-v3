export interface LibraryTransactionHistory {
  transaction_history_id?: number;
  collection_series_title?: string;
  collection_title?: string;
  account_number?: string;
  school_level_id?: number;
  school_level_name?: string;
  class?: string;
  borrower_name?: string;
  borrow_date?: string;
  due_date?: string;
  return_date?: string;
  academic_year?: string;
  status?: string;
}
