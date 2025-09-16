import { useSuspenseQuery } from '@tanstack/react-query';
import { getProjectsAnalysisQueryOpts } from '../queryOptions/projectsQueryOptions';
import { ProjectAnalysisCard } from './project-analysis-card';

const ProjectAnalysis = () => {
  const { data } = useSuspenseQuery(getProjectsAnalysisQueryOpts());

  return <ProjectAnalysisCard resume={data.resumen} />;
};

export { ProjectAnalysis };
