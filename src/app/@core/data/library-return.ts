export interface LibraryReturnModel {
  author_main?: string;
  bid?: string;
  borrowers_detail?: [
    {
      asset_id?: number;
      borrow_asset_id?: number;
      borrow_date?: string;
      borrowers_name?: string;
      collection_detail?: string;
      end_date?: string;
      status?: boolean;
      user_id?: number;
    }
  ];
  collection_title?: string;
  format_name?: string;
}
