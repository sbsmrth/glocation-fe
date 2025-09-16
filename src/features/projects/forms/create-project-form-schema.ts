import { z } from 'zod';

export const createProjectFormSchema = z.object({
  nombre: z
    .string()
    .min(3, { message: 'El nombre debe tener al menos 3 caracteres.' })
    .max(100, { message: 'El nombre no puede exceder los 100 caracteres.' }),
  descripcion: z
    .string()
    .min(10, { message: 'La descripción debe tener al menos 10 caracteres.' })
    .max(200, {
      message: 'La descripción no puede exceder los 200 caracteres.',
    }),
});

export type CreateProjectFormValues = z.infer<typeof createProjectFormSchema>;
