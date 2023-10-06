export interface LibraryPublisherModel {
  library_location_id?: number;
  library_location_name?: string;
  publisher_id?: number;
  publisher_name?: string;
  publisher_address?: string;
  publisher_city?: string;
  publisher_phone?: string;
  publisher_fax?: string;
  publisher_email?: string;
  publisher_website?: string;
  contact_persons?: {
    contact_id?: number;
    contact_name?: string;
    contact_phone?: string;
    contact_position?: string;
    contact_email?: string;
  };
  deleted_contact_persons?: {
    contact_id?: number;
    contact_name?: string;
    contact_phone?: string;
    contact_position?: string;
    contact_email?: string;
  };
}
