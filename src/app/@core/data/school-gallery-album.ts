import { PhotoModel } from './photos.model';
import {S3Model} from './s3';

export interface SchoolGalleryAlbumModel {
  total_photo: number;

  year_level_id?: number;

  gallery_album?: Array<File>;
  gallery_albums?: [SchoolGalleryAlbumModel];
  created_at?: string;

  tenant_uuid: string;
  gallery_album_id: number;
  album_name?: number;
  album_description?: string;
  school_level_relation_id?: number;
  school_level_id?: number;
  school_location_id?: number;
  created_by?: string;
  gallery_photo_id?: number;
  thumbnail_photo_pathfile?: string;
  published_on_dashboard?: boolean;
  dashboard_publish_date?: string;
  dashboard_publish_date_format?: string;
  dashboard_end_date?: string;
  published_on_gallery?: boolean;
  gallery_publish_date?: string;
  gallery_publish_date_format?: string;
  gallery_end_date?: string;
  photos?: [PhotoModel];
  deleted_photos?: [PhotoModel];
  total: number;
  s3?: S3Model;
  signedURL: Array<string>;
  option_id: number;
  option_name: string;
}
