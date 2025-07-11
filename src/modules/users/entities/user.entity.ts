export class UserEntity {
  id: string;
  email: string;
  password: string;
  name: string;
  position: string;
  picture_url?: string;
  phone?: string;
  workplace: string;
  cpf?: string;
  birthdate?: Date;
  notes?: string;
  updated_at: Date;
  created_at: Date;

  constructor(
    id: string,
    email: string,
    password: string,
    name: string,
    position: string,
    workplace: string,
    picture_url: string,
    phone: string,
    cpf: string,
    birthdate: Date,
    notes: string,
    updated_at: Date,
    created_at: Date,
  ) {
    this.id = id;
    this.email = email;
    this.password = password;
    this.name = name;
    this.position = position;
    this.picture_url = picture_url;
    this.phone = phone;
    this.workplace = workplace;
    this.cpf = cpf;
    this.birthdate = birthdate;
    this.notes = notes;
    this.updated_at = updated_at;
    this.created_at = created_at;
  }
}
