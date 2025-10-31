import { describe, it, expect, vi } from 'vitest';
import { usersService } from './users.service';
import { api } from './api';

vi.mock('./api');

describe('usersService', () => {
  describe('getAll', () => {
    it('should fetch users with filters', async () => {
      const mockResponse = {
        data: [{ id: 1, nome: 'Test', email: 'test@test.com' }],
        total: 1,
      };
      vi.mocked(api.get).mockResolvedValue({ data: mockResponse });

      const result = await usersService.getAll({ page: 1, limit: 10 });

      expect(api.get).toHaveBeenCalledWith('/users', {
        params: { page: 1, limit: 10 },
      });
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getById', () => {
    it('should fetch user by id', async () => {
      const mockUser = { id: 1, nome: 'Test', email: 'test@test.com' };
      vi.mocked(api.get).mockResolvedValue({ data: mockUser });

      const result = await usersService.getById(1);

      expect(api.get).toHaveBeenCalledWith('/users/1');
      expect(result).toEqual(mockUser);
    });
  });

  describe('create', () => {
    it('should create user', async () => {
      const newUser = { nome: 'Test', email: 'test@test.com' };
      const mockResponse = { id: 1, ...newUser };
      vi.mocked(api.post).mockResolvedValue({ data: mockResponse });

      const result = await usersService.create(newUser as any);

      expect(api.post).toHaveBeenCalledWith('/users', newUser);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('update', () => {
    it('should update user', async () => {
      const updateData = { nome: 'Updated' };
      const mockResponse = { id: 1, nome: 'Updated' };
      vi.mocked(api.put).mockResolvedValue({ data: mockResponse });

      const result = await usersService.update(1, updateData);

      expect(api.put).toHaveBeenCalledWith('/users/1', updateData);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('delete', () => {
    it('should delete user', async () => {
      vi.mocked(api.delete).mockResolvedValue({ data: undefined });

      await usersService.delete(1);

      expect(api.delete).toHaveBeenCalledWith('/users/1');
    });
  });
});
