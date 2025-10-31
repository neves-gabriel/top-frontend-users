import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  IconButton,
  HStack,
  Tooltip,
} from '@chakra-ui/react';
import { EditIcon, DeleteIcon } from '@chakra-ui/icons';
import { User } from '../types/user';

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  return (
    <Table variant="simple">
      <Thead>
        <Tr>
          <Th>ID</Th>
          <Th>Nome</Th>
          <Th>Email</Th>
          <Th>Cidade/UF</Th>
          <Th>Status</Th>
          <Th>Ações</Th>
        </Tr>
      </Thead>
      <Tbody>
        {users.map((user) => (
          <Tr key={user.id}>
            <Td>{user.id}</Td>
            <Td>{user.nome}</Td>
            <Td>{user.email}</Td>
            <Td>
              {user.cidade}/{user.estado}
            </Td>
            <Td>
              <Badge colorScheme={user.status === 'ativo' ? 'green' : 'red'}>
                {user.status}
              </Badge>
            </Td>
            <Td>
              <HStack spacing={2}>
                <Tooltip label="Editar">
                  <IconButton
                    aria-label="Editar usuário"
                    icon={<EditIcon />}
                    size="sm"
                    colorScheme="blue"
                    onClick={() => onEdit(user)}
                  />
                </Tooltip>
                <Tooltip label="Excluir">
                  <IconButton
                    aria-label="Excluir usuário"
                    icon={<DeleteIcon />}
                    size="sm"
                    colorScheme="red"
                    onClick={() => onDelete(user)}
                  />
                </Tooltip>
              </HStack>
            </Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  );
}
