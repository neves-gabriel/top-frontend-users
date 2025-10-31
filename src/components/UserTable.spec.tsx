import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import { UserTable } from './UserTable';
import { User } from '../types/user';

const mockUsers: User[] = [
  {
    id: 1,
    nome: 'João Silva',
    email: 'joao@test.com',
    rua: 'Rua A',
    numero: '123',
    bairro: 'Centro',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01010-000',
    status: 'ativo',
    is_deleted: false,
    created: '2024-01-01',
    updated: '2024-01-01',
  },
  {
    id: 2,
    nome: 'Maria Santos',
    email: 'maria@test.com',
    rua: 'Rua B',
    numero: '456',
    bairro: 'Centro',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    cep: '20000-000',
    status: 'inativo',
    is_deleted: false,
    created: '2024-01-01',
    updated: '2024-01-01',
  },
];

const renderUserTable = (props: any) => {
  return render(
    <ChakraProvider>
      <UserTable {...props} />
    </ChakraProvider>
  );
};

describe('UserTable', () => {
  it('should render users', () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    renderUserTable({ users: mockUsers, onEdit, onDelete });

    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('joao@test.com')).toBeInTheDocument();
    expect(screen.getByText('Maria Santos')).toBeInTheDocument();
    expect(screen.getByText('maria@test.com')).toBeInTheDocument();
  });

  it('should show correct status badges', () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    renderUserTable({ users: mockUsers, onEdit, onDelete });

    const statusBadges = screen.getAllByText(/ativo|inativo/i);
    expect(statusBadges).toHaveLength(2);
  });

  it('should call onEdit when edit button is clicked', () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    renderUserTable({ users: mockUsers, onEdit, onDelete });

    const editButtons = screen.getAllByLabelText(/editar usuário/i);
    fireEvent.click(editButtons[0]);

    expect(onEdit).toHaveBeenCalledWith(mockUsers[0]);
  });

  it('should call onDelete when delete button is clicked', () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    renderUserTable({ users: mockUsers, onEdit, onDelete });

    const deleteButtons = screen.getAllByLabelText(/excluir usuário/i);
    fireEvent.click(deleteButtons[0]);

    expect(onDelete).toHaveBeenCalledWith(mockUsers[0]);
  });
});
