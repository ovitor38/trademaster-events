export class ProfilePictureEntity {
  id: string;
  file_name: string;
  file_path: string;
  created_at: Date;
  updated_at: Date;

  constructor(
    id: string,
    file_name: string,
    file_path: string,
    created_at: Date,
    updated_at: Date,
  ) {
    this.id = id;
    this.file_path = file_path;
    this.file_name = file_name;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }
}
