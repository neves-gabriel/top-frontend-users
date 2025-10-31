import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import { UserForm } from './UserForm';

const renderUserForm = (props: any) => {
  return render(
    <ChakraProvider>
      <UserForm {...props} />
    </ChakraProvider>
  );
};

describe('UserForm', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    onSubmit: vi.fn(),
    isLoading: false,
  };

  it('should render form fields', () => {
    renderUserForm(defaultProps);

    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/rua/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/número/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/bairro/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cidade/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/uf/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cep/i)).toBeInTheDocument();
  });

  it('should show validation errors for empty required fields', async () => {
    renderUserForm(defaultProps);

    const submitButton = screen.getByRole('button', { name: /criar/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/nome deve ter pelo menos 2 caracteres/i)).toBeInTheDocument();
    });
  });

  it('should call onSubmit with form data', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    renderUserForm({ ...defaultProps, onSubmit });

    fireEvent.change(screen.getByLabelText(/nome/i), {
      target: { value: 'João Silva' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'joao@test.com' },
    });
    fireEvent.change(screen.getByLabelText(/rua/i), {
      target: { value: 'Rua A' },
    });
    fireEvent.change(screen.getByLabelText(/número/i), {
      target: { value: '123' },
    });
    fireEvent.change(screen.getByLabelText(/bairro/i), {
      target: { value: 'Centro' },
    });
    fireEvent.change(screen.getByLabelText(/cidade/i), {
      target: { value: 'São Paulo' },
    });
    fireEvent.change(screen.getByLabelText(/uf/i), {
      target: { value: 'SP' },
    });
    fireEvent.change(screen.getByLabelText(/cep/i), {
      target: { value: '01010000' },
    });

    const submitButton = screen.getByRole('button', { name: /criar/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
    });
  });

  it('should show "Salvar" button when editing', () => {
    const user = {
      id: 1,
      nome: 'João',
      email: 'joao@test.com',
    };
    renderUserForm({ ...defaultProps, user });

    expect(screen.getByRole('button', { name: /salvar/i })).toBeInTheDocument();
  });

  it('should call onClose when cancel is clicked', () => {
    const onClose = vi.fn();
    renderUserForm({ ...defaultProps, onClose });

    const cancelButton = screen.getByRole('button', { name: /cancelar/i });
    fireEvent.click(cancelButton);

    expect(onClose).toHaveBeenCalled();
  });
});
