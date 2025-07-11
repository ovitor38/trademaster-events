export class RoleEntity {
  id: string;
  name: string;
  enum_value: string;
  created_at: Date;
  updated_at: Date;

  constructor(
    id: string,
    name: string,
    enum_value: string,
    created_at: Date,
    updated_at: Date,
  ) {
    this.id = id;
    this.name = name;
    this.enum_value = enum_value;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }
}
