import { httpClient } from '../../../shared/utils/httpClient';
import { Todo } from '../domain/Todo';
import { TodoCreate } from '../domain/TodoCreate';
import { TodoUpdate } from '../domain/TodoUpdate';

export const todosService = {
  list: () => httpClient.get<Todo[]>('/todos'),
  create: (data: TodoCreate) => httpClient.post<Todo>('/todos', data),
  update: (todoId: number, data: TodoUpdate) =>
    httpClient.patch<Todo>(`/todos/${todoId}`, data),
  delete: (todoId: number) => httpClient.delete<number>(`/todos/${todoId}`),
};
