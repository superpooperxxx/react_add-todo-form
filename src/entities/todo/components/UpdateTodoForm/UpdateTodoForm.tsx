/* eslint-disable import/no-extraneous-dependencies */
import { User } from '../../../user/domain/User';
import { TodoAggregate } from '../../domain/TodoAggregate';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  type UpdateTodoFormData,
  updateTodoSchema,
  defaultValues,
} from './updateTodoSchema';

type UpdateTodoFormProps = {
  users: User[];
  initialValues: Pick<TodoAggregate, 'title' | 'userId' | 'completed'>;
  onSubmit: (values: UpdateTodoFormData) => void;
  onCancel: () => void;
};

export function UpdateTodoForm({
  users,
  initialValues,
  onSubmit,
  onCancel,
}: UpdateTodoFormProps) {
  const { control, handleSubmit, reset } = useForm<UpdateTodoFormData>({
    resolver: zodResolver(updateTodoSchema),
    defaultValues,
    values: {
      ...initialValues,
      userId: String(initialValues.userId),
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    resetOptions: {
      keepDefaultValues: true,
    },
  });

  const handleFormSubmit = handleSubmit(values => {
    onSubmit(values);
    onCancel();
  });

  return (
    <form onSubmit={handleFormSubmit}>
      <Controller
        control={control}
        name="title"
        render={({ field, fieldState }) => {
          const titleError = fieldState.error?.message ?? '';

          return (
            <div className="field">
              <input type="text" data-cy="titleInput" {...field} />

              {titleError && <span className="error">{titleError}</span>}
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="userId"
        render={({ field, fieldState }) => {
          const todoUserIdError = fieldState.error?.message ?? '';

          return (
            <div className="field">
              <select data-cy="userSelect" {...field}>
                <option value={defaultValues.userId} disabled>
                  Choose a user
                </option>

                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>

              {todoUserIdError && (
                <span className="error">{todoUserIdError}</span>
              )}
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="completed"
        render={({ field: { value, ...restField } }) => (
          <div>
            <label>
              Completed
              <input type="checkbox" checked={value} {...restField} />
            </label>
          </div>
        )}
      />

      <button type="submit" data-cy="submitButton">
        Save
      </button>

      <button type="button" onClick={onCancel}>
        Cancel
      </button>

      <button type="button" onClick={() => reset()}>
        Clear
      </button>
    </form>
  );
}
