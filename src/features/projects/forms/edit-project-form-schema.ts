import { z } from 'zod';

// Enum adaptado desde EstadoProyecto de Prisma
export const EstadoProyectoEnum = z.enum([
  'EN_PROGRESO',
  'FINALIZADO',
  'CANCELADO',
  'SIN_INICIAR',
  'BLOQUEADO',
]);

export const editProjectFormSchema = z.object({
  nombre: z
    .string()
    .min(3, { message: 'El nombre debe tener al menos 3 caracteres.' })
    .max(100, { message: 'El nombre no puede exceder los 40 caracteres.' })
    .optional(),
  descripcion: z
    .string()
    .min(3, { message: 'La descripción debe tener al menos 10 caracteres.' })
    .max(100, {
      message: 'La descripción no puede exceder los 200 caracteres.',
    })
    .optional(),
  estado: EstadoProyectoEnum.optional(),
  fechaInicio: z.iso
    .datetime({
      message: 'La fecha de inicio debe ser una fecha válida (ISO).',
    })
    .optional(),

  fechaFin: z.iso
    .datetime({ message: 'La fecha de fin debe ser una fecha válida (ISO).' })
    .optional(),
});

export type EditProjectFormValues = z.infer<typeof editProjectFormSchema>;
