import {S3Model} from './s3';

export interface UserModel {
  user_id?: number;
  id?: number;
  user_uuid?: string;
  username?: string;
  name?: string;
  fullname?: string;
  email?: string;
  email_verified_at?: string;
  photo_url?: string;

  s3?: S3Model;

  staff_id?: number;
  student_ids?: Array<number>;
}

export interface User {
  name: string;
  picture: string;
}

export interface Contacts {
  user: User;
  type: string;
}

export interface RecentUsers extends Contacts {
  time: number;
}

