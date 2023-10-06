import {S3Model} from './s3';

interface FileObject {
  name: string;
  type: string;
}

export interface BookModel {
  checked: boolean;
  book_id?: number;
  academic_year?: string;
  period_id?: number;
  angkatan?: number;
  attachment?: string;
  school_location_ids?: Array<number>;
  school_location_name?: Array<string>;
  school_level_ids?: Array<number>;
  school_level_name?: Array<string>;
  year_level_ids?: Array<number>;
  year_level_name?: Array<string>;
  pathway_ids?: Array<number>;
  pathway_name?: Array<string>;
  subject_id?: number;
  subject_name?: string;
  image?: FileObject;
  s3?: S3Model;
  title?: string;
  author?: string;
  edition?: string;
  isbn?: string;
  publisher?: string;
  supplier?: string;
  purchase_price?: number;
  sell_price?: number;
  min_sell?: number;
  max_sell?: number;
  continuity?: boolean;
  status?: string;
  book_title_isbn?: string;
  author_publisher?: string;
  year_level_pathway?: string;
  isbn_edition?: string;
  school_location_level?: string;
  min_max_sell_book?: string;
}
