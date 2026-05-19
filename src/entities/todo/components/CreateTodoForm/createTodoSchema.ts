// eslint-disable-next-line import/no-extraneous-dependencies
import z from 'zod';

export const createTodoSchema = z.object({
  title: z.string().trim().min(1, {
    error: 'Please enter a title',
  }),

  userId: z.string().min(1, {
    error: 'Please choose a user',
  }),
});

export type CreateTodoFormData = z.infer<typeof createTodoSchema>;

export const defaultValues: CreateTodoFormData = {
  title: '',
  userId: '',
};
