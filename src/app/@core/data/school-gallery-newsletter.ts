import {S3Model} from './s3';

interface FileObject {
  name: string;
  type: string;
}

export interface SchoolGalleryNewsletterModel {

  tenant_uuid: string;
  gallery_newsletter_id: number;
  school_level_relation_id?: number;
  school_level_relation_ids?: [number];
  school_location_id?: number;
  school_level_id?: number;
  school_level_description?: string;
  year_level_id?: number;
  newsletters_title?: string;
  newsletters_pathfile?: FileObject;
  publish_date?: string;
  end_date?: string;
  created_at?: string;
  total?: number;
  s3?: S3Model;
  // is_pdf_changed?: bool;
  option_id: number;
  option_name: string;
}
