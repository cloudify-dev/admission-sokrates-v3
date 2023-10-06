import { S3Model } from './s3';

export interface PhotoModel {
  gallery_photo_id: number;
  gallery_mapping_photo_id?: number;
  gallery_album_id?: number;
  gallery_photo_pathfile?: any;
  s3: S3Model;
}
