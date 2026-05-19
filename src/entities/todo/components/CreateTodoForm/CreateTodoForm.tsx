/* eslint-disable import/no-extraneous-dependencies */
import { User } from '../../../user/domain/User';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  type CreateTodoFormData,
  createTodoSchema,
  defaultValues,
} from './createTodoSchema';
import { memo } from 'react';

type CreateTodoFormProps = {
  users: User[];
  onSubmit: (values: CreateTodoFormData) => void;
};

export const CreateTodoForm = memo(
  ({ users, onSubmit }: CreateTodoFormProps) => {
    const { control, handleSubmit, reset } = useForm<CreateTodoFormData>({
      resolver: zodResolver(createTodoSchema),
      defaultValues,
      mode: 'onSubmit',
      reValidateMode: 'onChange',
    });

    const handleFormSubmit = handleSubmit(values => {
      onSubmit(values);
      reset();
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

        <button type="submit" data-cy="submitButton">
          Add
        </button>
      </form>
    );
  },
);

CreateTodoForm.displayName = 'CreateTodoForm';
