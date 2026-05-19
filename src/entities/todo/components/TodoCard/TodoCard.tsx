import { UserCard } from '../../../user/component/UserCard';
import { TodoAggregate } from '../../domain/TodoAggregate';

import cn from 'classnames';

import './TodoCard.scss';
import { useState } from 'react';
import { UpdateTodoForm } from '../UpdateTodoForm';
import { User } from '../../../user/domain/User';
import { UpdateTodoFormData } from '../UpdateTodoForm/updateTodoSchema';

type TodoCardProps = {
  users: User[];
  todo: TodoAggregate;
  onDelete: (todoId: number) => void;
  onUpdate: (todoId: number, values: UpdateTodoFormData) => void;
};

export function TodoCard({ users, todo, onDelete, onUpdate }: TodoCardProps) {
  const [editing, setEditing] = useState(false);

  const handleUpdate = (values: UpdateTodoFormData) => {
    onUpdate(todo.id, values);
  };

  return (
    <article
      data-id={todo.id}
      className={cn('TodoInfo', {
        'TodoInfo--completed': todo.completed,
      })}
    >
      {editing ? (
        <UpdateTodoForm
          initialValues={{
            title: todo.title,
            userId: todo.userId,
            completed: todo.completed,
          }}
          users={users}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <>
          <h2 className="TodoInfo__title">{todo.title}</h2>

          {todo.user && (
            <div className="TodoInfo__user">
              <UserCard user={todo.user} />
            </div>
          )}

          <div>
            <button type="button" onClick={() => setEditing(true)}>
              Edit
            </button>

            <button type="button" onClick={() => onDelete(todo.id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </article>
  );
}
