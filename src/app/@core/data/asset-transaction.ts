export interface AssetTransaction {
  asset_transaction_id?: number;
  asset_type?: string;
  asset_name?: string;
  member_id?: number;
  name?: string;
  building_id?: number;
  building_name?: string;
  school_level_id?: number;
  school_level_name?: string;
  room_id?: number;
  room_name?: string;
  equipment_id?: number;
  equipment_name?: string;
  transportation_id?: number;
  transportation_name?: string;
  borrow_date?: string;
  start_date?: string;
  end_date?: string;
  description?: string;
  status?: string;
  transaction_notes?: string;
}
