import { ProjectsChartArea } from '@/features/graphs/components/projects-chart-area';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getStartedFinishedProjectsQueryOpts } from '../queryOptions/graphsQueryOptions';

const Graphs = () => {
  const { data } = useSuspenseQuery(getStartedFinishedProjectsQueryOpts());

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <h1 className="scroll-m-20 text-3xl font-extrabold tracking-tight text-balance mb-8">
        Gráficos interactivos
      </h1>
      <div className="px-4 lg:px-6">
        <ProjectsChartArea data={data} />
      </div>
    </div>
  );
};

export { Graphs };
