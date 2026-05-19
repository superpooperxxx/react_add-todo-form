import { Nullable } from '../../../shared/types/Nullable';
import { User } from '../../user/domain/User';
import { Todo } from './Todo';

export type TodoAggregate = Todo & {
  user: Nullable<User>;
};

function getTodoAggregates(todos: Todo[], users: User[]): TodoAggregate[] {
  return todos.map(todo => {
    const foundUser = users.find(user => user.id === todo.userId) ?? null;

    return {
      ...todo,
      user: foundUser,
    };
  });
}

export const todoAggregate = {
  getTodoAggregates,
};
