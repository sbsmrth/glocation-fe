export type EstadoProyecto =
  | 'EN_PROGRESO'
  | 'FINALIZADO'
  | 'CANCELADO'
  | 'SIN_INICIAR'
  | 'BLOQUEADO';

export type Proyecto = {
  id: string;
  nombre: string;
  descripcion: string | null;
  estado: EstadoProyecto;
  fechaInicio: string | null; // ISO date string
  fechaFin: string | null;
  fechaCreation: string;
  fechaActualizacion: string;
};

export type EstadisticasProyectos = {
  total: number;
  promFinalizacionDias: number;
  tasaFinalizacion: number;
  noIniciadosMas5Dias: number;
};

export type DtoCrearProyecto = {
  nombre: string;
  descripcion: string;
};
