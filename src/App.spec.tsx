import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import App from './App';
import { useUsers } from './hooks/useUsers';
import { usersService } from './services/users.service';

vi.mock('./hooks/useUsers');
vi.mock('./services/users.service');

const mockUsers = [
  {
    id: 1,
    nome: 'João Silva',
    email: 'joao@test.com',
    rua: 'Rua A',
    numero: '100',
    bairro: 'Centro',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01000-000',
    status: 'ativo',
    is_deleted: false,
  },
  {
    id: 2,
    nome: 'Maria Santos',
    email: 'maria@test.com',
    rua: 'Rua B',
    numero: '200',
    bairro: 'Jardim',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    cep: '20000-000',
    status: 'inativo',
    is_deleted: false,
  },
];

const renderApp = () => {
  return render(
    <ChakraProvider>
      <App />
    </ChakraProvider>
  );
};

describe('App', () => {
  const mockRefetch = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useUsers).mockReturnValue({
      users: mockUsers,
      total: 2,
      isLoading: false,
      error: null,
      refetch: mockRefetch,
    });
  });

  it('should render users list', () => {
    renderApp();
    expect(screen.getByText('Usuários')).toBeInTheDocument();
    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('Maria Santos')).toBeInTheDocument();
  });

  it('should show loading spinner when loading', () => {
    vi.mocked(useUsers).mockReturnValue({
      users: [],
      total: 0,
      isLoading: true,
      error: null,
      refetch: mockRefetch,
    });

    renderApp();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should show error message when error occurs', () => {
    vi.mocked(useUsers).mockReturnValue({
      users: [],
      total: 0,
      isLoading: false,
      error: 'Erro ao carregar usuários',
      refetch: mockRefetch,
    });

    renderApp();
    expect(screen.getByText('Erro ao carregar usuários')).toBeInTheDocument();
  });

  it('should open create modal when clicking Novo Usuário', async () => {
    renderApp();
    const createButton = screen.getByRole('button', { name: /novo usuário/i });
    fireEvent.click(createButton);

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  it('should filter by search', () => {
    renderApp();
    const searchInput = screen.getByPlaceholderText('Buscar por nome ou email...');
    fireEvent.change(searchInput, { target: { value: 'João' } });
    expect(searchInput).toHaveValue('João');
  });

  it('should filter by status', () => {
    renderApp();
    const statusSelect = screen.getByRole('combobox');
    fireEvent.change(statusSelect, { target: { value: 'ativo' } });
    expect(statusSelect).toHaveValue('ativo');
  });

  it('should handle create user successfully', async () => {
    vi.mocked(usersService.create).mockResolvedValue({
      id: 3,
      nome: 'Novo Usuário',
      email: 'novo@test.com',
      rua: 'Rua C',
      numero: '300',
      bairro: 'Bairro',
      cidade: 'Cidade',
      estado: 'SP',
      cep: '12345-678',
      status: 'ativo',
      is_deleted: false,
    });

    renderApp();
    const createButton = screen.getByRole('button', { name: /novo usuário/i });
    fireEvent.click(createButton);

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  it('should handle edit user', async () => {
    renderApp();
    const editButtons = screen.getAllByLabelText(/editar usuário/i);
    fireEvent.click(editButtons[0]);

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  it('should open delete confirmation dialog', () => {
    renderApp();
    const deleteButtons = screen.getAllByLabelText(/excluir usuário/i);
    fireEvent.click(deleteButtons[0]);

    expect(screen.getByText('Excluir Usuário')).toBeInTheDocument();
    expect(screen.getByText(/tem certeza que deseja excluir o usuário/i)).toBeInTheDocument();
  });

  it('should handle delete user successfully', async () => {
    vi.mocked(usersService.delete).mockResolvedValue();

    renderApp();
    const deleteButtons = screen.getAllByLabelText(/excluir usuário/i);
    fireEvent.click(deleteButtons[0]);

    const confirmButton = screen.getByRole('button', { name: /excluir/i });
    fireEvent.click(confirmButton);

    await waitFor(() => {
      expect(usersService.delete).toHaveBeenCalledWith(1);
      expect(mockRefetch).toHaveBeenCalled();
    });
  });

  it('should cancel delete', async () => {
    renderApp();
    const deleteButtons = screen.getAllByLabelText(/excluir usuário/i);
    fireEvent.click(deleteButtons[0]);

    const cancelButton = screen.getByRole('button', { name: /cancelar/i });
    fireEvent.click(cancelButton);

    await waitFor(() => {
      expect(screen.queryByText('Excluir Usuário')).not.toBeInTheDocument();
    });
  });

  it('should show total count', () => {
    renderApp();
    expect(screen.getByText('Total: 2 usuários')).toBeInTheDocument();
  });
});
