export interface User {
  id: number;
  nome: string;
  email: string;
  rua: string;
  numero: string;
  bairro: string;
  complemento?: string;
  cidade: string;
  estado: string;
  cep: string;
  status: 'ativo' | 'inativo';
  is_deleted: boolean;
  created: string;
  updated: string;
  deleted?: string;
}

export interface CreateUserDto {
  nome: string;
  email: string;
  rua: string;
  numero: string;
  bairro: string;
  complemento?: string;
  cidade: string;
  estado: string;
  cep: string;
  status?: 'ativo' | 'inativo';
}

export interface UpdateUserDto extends Partial<CreateUserDto> {}

export interface UsersResponse {
  data: User[];
  total: number;
}

export interface UsersFilters {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}
