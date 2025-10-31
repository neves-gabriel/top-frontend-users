import { useState, useEffect } from 'react';
import { usersService } from '../services/users.service';
import { User, UsersFilters } from '../types/user';

export function useUsers(filters?: UsersFilters) {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await usersService.getAll(filters);
      setUsers(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || 'Erro ao carregar usuários');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [filters?.page, filters?.limit, filters?.status, filters?.search]);

  return { users, total, isLoading, error, refetch: fetchUsers };
}
