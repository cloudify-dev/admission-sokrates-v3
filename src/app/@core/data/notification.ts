export interface NotificationModel {
  pk: string;
  sk: string;
  title: string;
  content: string;
  is_read: boolean;
  notification_timestamp: string;
  data: {
    candidate_id?: number;
    candidate_name?: string;
    menu?: string;
    type?: string;
    link?: string;
  };
}
