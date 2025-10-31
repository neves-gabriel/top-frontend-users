import { useState } from 'react';
import {
  Box,
  Button,
  Heading,
  HStack,
  Input,
  Select,
  VStack,
  useToast,
  useDisclosure,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  Spinner,
  Center,
  Text,
} from '@chakra-ui/react';
import { AddIcon } from '@chakra-ui/icons';
import { useUsers } from './hooks/useUsers';
import { UserTable } from './components/UserTable';
import { UserForm } from './components/UserForm';
import { usersService } from './services/users.service';
import { User, CreateUserDto } from './types/user';
import { useRef } from 'react';

export default function App() {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    status: '',
    search: '',
  });
  const [selectedUser, setSelectedUser] = useState<User | undefined>();
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { users, total, isLoading, error, refetch } = useUsers(filters);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();
  const cancelRef = useRef(null);
  const toast = useToast();

  const handleCreate = () => {
    setSelectedUser(undefined);
    onOpen();
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    onOpen();
  };

  const handleDelete = (user: User) => {
    setUserToDelete(user);
    onDeleteOpen();
  };

  const handleSubmit = async (data: CreateUserDto) => {
    setIsSubmitting(true);
    try {
      if (selectedUser) {
        await usersService.update(selectedUser.id, data);
        toast({
          title: 'Usuário atualizado com sucesso',
          status: 'success',
          duration: 3000,
        });
      } else {
        await usersService.create(data);
        toast({
          title: 'Usuário criado com sucesso',
          status: 'success',
          duration: 3000,
        });
      }
      onClose();
      refetch();
    } catch (error: any) {
      toast({
        title: 'Erro',
        description: error.response?.data?.message || 'Erro ao salvar usuário',
        status: 'error',
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!userToDelete) return;

    try {
      await usersService.delete(userToDelete.id);
      toast({
        title: 'Usuário excluído com sucesso',
        status: 'success',
        duration: 3000,
      });
      onDeleteClose();
      refetch();
    } catch (error: any) {
      toast({
        title: 'Erro ao excluir usuário',
        description: error.response?.data?.message,
        status: 'error',
        duration: 5000,
      });
    }
  };

  if (error) {
    return (
      <Center h="400px">
        <Text color="red.500">{error}</Text>
      </Center>
    );
  }

  return (
    <Box>
      <VStack spacing={6} align="stretch">
        <HStack justify="space-between">
          <Heading size="lg">Usuários</Heading>
          <Button leftIcon={<AddIcon />} colorScheme="blue" onClick={handleCreate}>
            Novo Usuário
          </Button>
        </HStack>

        <HStack spacing={4}>
          <Input
            placeholder="Buscar por nome ou email..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <Select
            width="200px"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">Todos os status</option>
            <option value="ativo">Ativo</option>
            <option value="inativo">Inativo</option>
          </Select>
        </HStack>

        {isLoading ? (
          <Center h="400px">
            <Spinner size="xl" color="blue.500" />
          </Center>
        ) : (
          <Box overflowX="auto">
            <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} />
          </Box>
        )}

        <Text fontSize="sm" color="gray.600">
          Total: {total} usuários
        </Text>
      </VStack>

      <UserForm
        isOpen={isOpen}
        onClose={onClose}
        onSubmit={handleSubmit}
        user={selectedUser}
        isLoading={isSubmitting}
      />

      <AlertDialog
        isOpen={isDeleteOpen}
        leastDestructiveRef={cancelRef}
        onClose={onDeleteClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Excluir Usuário
            </AlertDialogHeader>

            <AlertDialogBody>
              Tem certeza que deseja excluir o usuário <strong>{userToDelete?.nome}</strong>?
              Esta ação não pode ser desfeita.
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onDeleteClose}>
                Cancelar
              </Button>
              <Button colorScheme="red" onClick={confirmDelete} ml={3}>
                Excluir
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </Box>
  );
}
