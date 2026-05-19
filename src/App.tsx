import './App.scss';

import {
  todoAggregate,
  TodoAggregate,
} from './entities/todo/domain/TodoAggregate';
import { TodoList } from './entities/todo/components/TodoList/TodoList';
import { CreateTodoForm } from './entities/todo/components/CreateTodoForm';
import { useCallback, useEffect, useMemo, useState } from 'react';
// eslint-disable-next-line max-len
import { CreateTodoFormData } from './entities/todo/components/CreateTodoForm/createTodoSchema';
import { User } from './entities/user/domain/User';
import { todosService } from './entities/todo/service/todos.service';
import { usersService } from './entities/user/service/users.service';
import { TodoCreate } from './entities/todo/domain/TodoCreate';
// eslint-disable-next-line max-len
import { UpdateTodoFormData } from './entities/todo/components/UpdateTodoForm/updateTodoSchema';
import { TodoUpdate } from './entities/todo/domain/TodoUpdate';

const getFilteredTodos = (
  todos: TodoAggregate[],
  { search }: { search: string },
) => {
  let filteredTodos = todos;

  const preparedSearch = search.trim().toLowerCase();

  if (preparedSearch !== '') {
    filteredTodos = filteredTodos.filter(todo =>
      todo.title.toLowerCase().includes(preparedSearch),
    );
  }

  return filteredTodos;
};

export const App = () => {
  const [search, setSearch] = useState('');
  const [todos, setTodos] = useState<TodoAggregate[]>([]);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);

  const handleAddTodo = useCallback(
    (values: CreateTodoFormData) => {
      const todoCreate: TodoCreate = {
        title: values.title,
        userId: Number(values.userId),
        completed: false,
      };

      todosService
        .create(todoCreate)
        .then(createdTodo => {
          const createdTodoAggregate: TodoAggregate = {
            ...createdTodo,
            user: users.find(user => user.id === createdTodo.userId) ?? null,
          };

          setTodos(current => [createdTodoAggregate, ...current]);
        })
        .catch(error => alert((error as Error).message));
    },
    [users],
  );

  const handleRemoveTodo = useCallback((todoId: number) => {
    todosService
      .delete(todoId)
      .then(() => {
        setTodos(current => current.filter(todo => todo.id !== todoId));
      })
      .catch(error => alert((error as Error).message));
  }, []);

  const handleUpdateTodo = useCallback(
    (todoId: number, values: UpdateTodoFormData) => {
      const todoUpdate: TodoUpdate = {
        title: values.title,
        userId: Number(values.userId),
        completed: values.completed,
      };

      todosService
        .update(todoId, todoUpdate)
        .then(updatedTodo => {
          const updatedTodoAggregate: TodoAggregate = {
            ...updatedTodo,
            user: users.find(user => user.id === updatedTodo.userId) ?? null,
          };

          setTodos(current =>
            current.map(todo =>
              todo.id === updatedTodoAggregate.id ? updatedTodoAggregate : todo,
            ),
          );
        })
        .catch(error => alert((error as Error).message));
    },
    [users],
  );

  const filteredTodos = useMemo(
    () => getFilteredTodos(todos, { search }),
    [todos, search],
  );

  useEffect(() => {
    todosService
      .list()
      .then(todosFromServer => {
        usersService
          .list()
          .then(usersFromServer => {
            setUsers(usersFromServer);

            const todoAggregates: TodoAggregate[] =
              todoAggregate.getTodoAggregates(todosFromServer, usersFromServer);

            setTodos(todoAggregates);
          })
          .catch(error => alert((error as Error).message));
      })
      .catch(error => {
        alert((error as Error).message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <input value={search} onChange={event => setSearch(event.target.value)} />
      <h1>Add todo form</h1>

      <CreateTodoForm users={users} onSubmit={handleAddTodo} />

      {loading ? (
        'Loading...'
      ) : (
        <TodoList
          users={users}
          todos={filteredTodos}
          onTodoDelete={handleRemoveTodo}
          onTodoUpdate={handleUpdateTodo}
        />
      )}
    </div>
  );
};
