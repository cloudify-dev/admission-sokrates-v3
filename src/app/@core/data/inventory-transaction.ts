export interface InventoryTransactionModel {
  tenant_uuid: string;
  building_id: string;
  building_name: string;
  tr_asset_inventory_id: number;
  inventory_id: string;
  transaction_type: string;
  inventory_name: string;
  description?: string;
  qty_input?: number;
  qty_real?: number;
  uom?: string;
  onhand?: string;
  price?: string;
  inventory_date?: string;
  status?: string;
  requested_by?: string;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
  school_level_id?: number;
  school_level_name?: string;
}
