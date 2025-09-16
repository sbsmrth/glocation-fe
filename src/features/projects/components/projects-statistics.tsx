import { useSuspenseQuery } from '@tanstack/react-query';
import { getProjectsStatisticsQueryOpts } from '../queryOptions/getProjectsQueryOptions';
import { ProjectsStatisticsCards } from './projects-statistics-cards';

const ProjectsStatistics = () => {
  const { data } = useSuspenseQuery(getProjectsStatisticsQueryOpts());

  const { total, promFinalizacionDias, tasaFinalizacion, noIniciadosMas5Dias } =
    data;

  return (
    <section>
      <ProjectsStatisticsCards
        totalProjects={total}
        averageDuration={promFinalizacionDias}
        completionRate={tasaFinalizacion}
        notStartedIn5Days={noIniciadosMas5Dias}
      />
    </section>
  );
};

export { ProjectsStatistics };
