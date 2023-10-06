export interface LibraryLocationModel {
  school_location_id?: number;
  school_level_id?: number;
  location_id?: number;
  building_id?: number;
  school_location_name?: string;
  school_level_name?: string;
  building_name?: string;
  location_name?: string;
  location_address?: string;
  location_phone?: string;
  location_email?: string;
  location_website?: string;
  shelves?: [
    {
      shelve_id: number;
      shelve_name: string;
    },
  ];
  region?: string;
  building?: [
    {
      building_id?: number;
      building_name?: string;
    },
  ];
}
