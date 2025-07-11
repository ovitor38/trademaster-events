export class UserRoleEntity {
  id: string;
  user_id: string;
  role_id: string;
  assigned_at: Date;
  created_at: Date;
  updated_at: Date;

  constructor(
    id: string,
    user_id: string,
    role_id: string,
    assigned_at: Date,
    created_at: Date,
    updated_at: Date,
  ) {
    this.id = id;
    this.user_id = user_id;
    this.role_id = role_id;
    this.assigned_at = assigned_at;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }
}
