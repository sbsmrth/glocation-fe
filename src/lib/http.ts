import type {
  DtoCrearProyecto,
  EstadisticasProyectos,
  Proyecto,
} from '@/features/projects/types';
import { fetcher } from './utils';
import type { ProyectoIniciadosFinalizado } from '@/features/graphs/types';

const BASE_URL = 'http://localhost:3000/api/v1';

export function getProjects({
  limit = 10,
  offset = 0,
}: {
  limit: number;
  offset: number;
}): Promise<Proyecto[]> {
  return fetcher(`${BASE_URL}/proyectos?limit=${limit}&offset=${offset}`);
}

export function deleteProject(id: string): Promise<void> {
  return fetcher(`${BASE_URL}/proyectos/${id}`, {
    method: 'DELETE',
  });
}

export function getProjectsStatistics(): Promise<EstadisticasProyectos> {
  return fetcher(`${BASE_URL}/proyectos/agregados`);
}

export function getStartedFinishedProjects(): Promise<
  ProyectoIniciadosFinalizado[]
> {
  return fetcher(`${BASE_URL}/graficos/proyectos-iniciados-finalizados`);
}

export function updateProject(id: string, payload: Partial<Proyecto>) {
  return fetcher(`${BASE_URL}/proyectos/${id}`, {
    method: 'PATCH',
    body: payload,
  });
}

export function createProject(payload: DtoCrearProyecto) {
  return fetcher(`${BASE_URL}/proyectos`, {
    method: 'POST',
    body: payload,
  });
}

export function getProjectsAnalysis() {
  return fetcher<{ resumen: string }>(`${BASE_URL}/analisis`);
}
