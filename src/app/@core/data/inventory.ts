export interface InventoryModel {
  tenant_uuid?: string;
  building_id?: number;
  building_name?: string;
  inventory_id?: number;
  inventory_code?: string;
  inventory_name?: string;
  description?: string;
  uom?: string;
  onhand?: string;
  active?: boolean;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
  school_level_id?: number;
  school_level_name?: string;
}
