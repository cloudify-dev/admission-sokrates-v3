export interface EquipmentModel {
  tenant_uuid?: string;
  building_id?: number;
  building_name?: string;
  room_id?: number;
  room_name?: string;
  room_type?: string;
  equipment_id?: any;
  equipment_type?: string;
  equipment_code?: string;
  equipment_name?: string;
  description?: string;
  price?: string;
  purchase_date?: string;
  status?: string;
  available_borrow?: string;
  quantity?: number;
}
