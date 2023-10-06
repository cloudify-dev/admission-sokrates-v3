export interface PurchaseApproval {
    purchase_approval_id?: number;
    purchase_requisition_id?: number;
    school_level_id?: number;
    school_level_name?: string;
    school_location_id?: number;
    school_location_name?: string;
    item_name?: string;
    asset_type?: string;
    description?: string;
    purpose?: string;
    status?: string;
    user_id?: number;
    request_by?: string;
    reject_reason?: string;
    new_status?: number;
    prev_status?: string;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string;
}
