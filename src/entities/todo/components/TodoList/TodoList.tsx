import { User } from '../../../user/domain/User';
import { TodoAggregate } from '../../domain/TodoAggregate';
import { TodoCard } from '../TodoCard/TodoCard';
import { UpdateTodoFormData } from '../UpdateTodoForm/updateTodoSchema';

type TodoListProps = {
  todos: TodoAggregate[];
  users: User[];
  onTodoDelete: (todoId: number) => void;
  onTodoUpdate: (todoId: number, values: UpdateTodoFormData) => void;
};

export function TodoList({
  todos,
  users,
  onTodoDelete,
  onTodoUpdate,
}: TodoListProps) {
  return (
    <section className="TodoList">
      {todos.map(todo => (
        <TodoCard
          users={users}
          key={todo.id}
          todo={todo}
          onDelete={onTodoDelete}
          onUpdate={onTodoUpdate}
        />
      ))}
    </section>
  );
}
