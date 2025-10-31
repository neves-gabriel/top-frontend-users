import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useUsers } from './useUsers';
import { usersService } from '../services/users.service';

vi.mock('../services/users.service');

describe('useUsers', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch users on mount', async () => {
    const mockResponse = {
      data: [{ id: 1, nome: 'Test', email: 'test@test.com' }],
      total: 1,
    };
    vi.mocked(usersService.getAll).mockResolvedValue(mockResponse as any);

    const { result } = renderHook(() => useUsers());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.users).toEqual(mockResponse.data);
    expect(result.current.total).toBe(1);
    expect(result.current.error).toBeNull();
  });

  it('should handle fetch error', async () => {
    vi.mocked(usersService.getAll).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe('Network error');
    expect(result.current.users).toEqual([]);
  });

  it('should refetch when filters change', async () => {
    const mockResponse = {
      data: [{ id: 1, nome: 'Test', email: 'test@test.com' }],
      total: 1,
    };
    vi.mocked(usersService.getAll).mockResolvedValue(mockResponse as any);

    const { rerender } = renderHook(
      ({ filters }) => useUsers(filters),
      { initialProps: { filters: { page: 1 } } }
    );

    await waitFor(() => {
      expect(usersService.getAll).toHaveBeenCalledTimes(1);
    });

    rerender({ filters: { page: 2 } });

    await waitFor(() => {
      expect(usersService.getAll).toHaveBeenCalledTimes(2);
    });
  });
});
