// eslint-disable-next-line import/no-extraneous-dependencies
import z from 'zod';

export const updateTodoSchema = z.object({
  title: z.string().trim().min(1, {
    error: 'Please enter a title',
  }),

  userId: z.string().min(1, {
    error: 'Please choose a user',
  }),

  completed: z.boolean(),
});

export type UpdateTodoFormData = z.infer<typeof updateTodoSchema>;

export const defaultValues: UpdateTodoFormData = {
  title: '',
  userId: '',
  completed: false,
};
