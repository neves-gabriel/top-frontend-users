import { api } from './api';
import { User, CreateUserDto, UpdateUserDto, UsersResponse, UsersFilters } from '../types/user';

export const usersService = {
  async getAll(filters?: UsersFilters): Promise<UsersResponse> {
    const { data } = await api.get<UsersResponse>('/users', { params: filters });
    return data;
  },

  async getById(id: number): Promise<User> {
    const { data } = await api.get<User>(`/users/${id}`);
    return data;
  },

  async create(user: CreateUserDto): Promise<User> {
    const { data } = await api.post<User>('/users', user);
    return data;
  },

  async update(id: number, user: UpdateUserDto): Promise<User> {
    const { data} = await api.put<User>(`/users/${id}`, user);
    return data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/users/${id}`);
  },
};
