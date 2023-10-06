import { S3Model } from './s3';

export interface LibraryCollectionModel {
  collection_id?: number;
  location_id?: number;
  location_name?: string;
  bid?: string;
  collection_title?: string;
  category_id?: number;
  category_name?: string;
  publisher_id?: number;
  publisher_name?: string;
  purchase_date?: string;
  subject?: string;
  photos?: { name?: string; type?: string; path?: string };
  photos_path_url?: string;
  stocks?: [
    {
      asset_id?: number;
      shelve_id?: number;
      nib?: string;
      tag_id?: number;
      price?: number;
      status?: string;
      purchase_date?: Date;
    },
  ];
  format_id?: number;
  format_name?: string;
  collection_series_title?: string;
  author_main?: string;
  author_additional?: string;
  editor?: string;
  isbn?: string;
  issn?: string;
  edition?: number;
  page?: number;
  call_number?: string;
  description?: string;
  stocks_count?: string;
  s3?: S3Model;
  changeFile?: boolean;
  status?: string;
}
