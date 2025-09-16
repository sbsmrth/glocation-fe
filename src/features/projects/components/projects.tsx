import { Suspense } from 'react';
import { ProjectsTable } from './projects-table';
import { ProjectsStatistics } from './projects-statistics';
import { ProjectAnalysis } from './projects-analysis';

const Projects = () => {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <h1 className="scroll-m-20 text-3xl font-extrabold tracking-tight text-balance mb-8">
        Estadísticas
      </h1>
      <Suspense fallback={<div>Cargando...</div>}>
        <ProjectsStatistics />
        <ProjectsTable />
        <ProjectAnalysis />
      </Suspense>
    </div>
  );
};

export { Projects };
