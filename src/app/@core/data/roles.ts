export interface RoleModel {
  role_id?: number;
  role_name?: string;
  role_description?: string;

  user_role_id?: number;
  relations?: Array<{
    user_role_relation_id?: number,
    user_role_id?: number,
    school_location_id: number,
    school_level_id: number,
    year_level_id?: number,
  }>;
}


export const ROLE = {
  superadmin: 'SUPERADMIN',
  admin: 'ADMINUNIT',
  //
  head_master: 'KEPALASEKOLAH',
  //
  homeroom_teacher: 'WALIKELAS',
  teacher_subject: 'GURUMAPEL',
  staff: 'STAFF',
  //
  parent: 'ORANGTUA',
  student: 'STUDENT',
  candidate: 'CANDIDATE',
  // lain lain tambahin sendiri
};
