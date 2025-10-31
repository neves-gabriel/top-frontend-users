import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  VStack,
  HStack,
  FormErrorMessage,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, CreateUserDto } from '../types/user';

const userSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100),
  email: z.string().email('Email inválido'),
  rua: z.string().min(1, 'Rua é obrigatória'),
  numero: z.string().min(1, 'Número é obrigatório'),
  bairro: z.string().min(1, 'Bairro é obrigatório'),
  complemento: z.string().optional(),
  cidade: z.string().min(1, 'Cidade é obrigatória'),
  estado: z.string().length(2, 'Estado deve ter 2 caracteres'),
  cep: z.string().min(8, 'CEP inválido').max(9),
  status: z.enum(['ativo', 'inativo']).optional(),
});

type UserFormData = z.infer<typeof userSchema>;

interface UserFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateUserDto) => Promise<void>;
  user?: User;
  isLoading?: boolean;
}

export function UserForm({ isOpen, onClose, onSubmit, user, isLoading }: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: user || {
      status: 'ativo',
    },
  });

  const handleFormSubmit = async (data: UserFormData) => {
    await onSubmit(data);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{user ? 'Editar Usuário' : 'Novo Usuário'}</ModalHeader>
        <ModalCloseButton />
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isInvalid={!!errors.nome}>
                <FormLabel>Nome</FormLabel>
                <Input {...register('nome')} />
                <FormErrorMessage>{errors.nome?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.email}>
                <FormLabel>Email</FormLabel>
                <Input type="email" {...register('email')} />
                <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
              </FormControl>

              <HStack width="full">
                <FormControl isInvalid={!!errors.rua} flex={3}>
                  <FormLabel>Rua</FormLabel>
                  <Input {...register('rua')} />
                  <FormErrorMessage>{errors.rua?.message}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.numero} flex={1}>
                  <FormLabel>Número</FormLabel>
                  <Input {...register('numero')} />
                  <FormErrorMessage>{errors.numero?.message}</FormErrorMessage>
                </FormControl>
              </HStack>

              <HStack width="full">
                <FormControl isInvalid={!!errors.bairro}>
                  <FormLabel>Bairro</FormLabel>
                  <Input {...register('bairro')} />
                  <FormErrorMessage>{errors.bairro?.message}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.complemento}>
                  <FormLabel>Complemento</FormLabel>
                  <Input {...register('complemento')} />
                  <FormErrorMessage>{errors.complemento?.message}</FormErrorMessage>
                </FormControl>
              </HStack>

              <HStack width="full">
                <FormControl isInvalid={!!errors.cidade}>
                  <FormLabel>Cidade</FormLabel>
                  <Input {...register('cidade')} />
                  <FormErrorMessage>{errors.cidade?.message}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.estado} width="100px">
                  <FormLabel>UF</FormLabel>
                  <Input maxLength={2} {...register('estado')} />
                  <FormErrorMessage>{errors.estado?.message}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.cep} width="150px">
                  <FormLabel>CEP</FormLabel>
                  <Input {...register('cep')} />
                  <FormErrorMessage>{errors.cep?.message}</FormErrorMessage>
                </FormControl>
              </HStack>

              <FormControl isInvalid={!!errors.status}>
                <FormLabel>Status</FormLabel>
                <Select {...register('status')}>
                  <option value="ativo">Ativo</option>
                  <option value="inativo">Inativo</option>
                </Select>
                <FormErrorMessage>{errors.status?.message}</FormErrorMessage>
              </FormControl>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={handleClose}>
              Cancelar
            </Button>
            <Button colorScheme="blue" type="submit" isLoading={isLoading}>
              {user ? 'Salvar' : 'Criar'}
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
