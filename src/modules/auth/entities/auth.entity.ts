export class AuthEntity {
  readonly id: string;
  token: string;
  expires_at?: Date;
  user_id: string;
  created_at: Date;
  updated_at: Date;

  constructor(
    id: string,
    token: string,
    expires_at?: Date,
    user_id?: string,
    created_at?: Date,
    updated_at?: Date,
  ) {
    this.id = id;
    this.token = token;
    this.expires_at = expires_at;
    this.user_id = user_id;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }
}
