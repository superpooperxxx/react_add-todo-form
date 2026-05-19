import { httpClient } from '../../../shared/utils/httpClient';
import { User } from '../domain/User';

export const usersService = {
  list: () => httpClient.get<User[]>('/users'),
};
