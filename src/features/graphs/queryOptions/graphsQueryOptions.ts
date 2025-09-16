import { getStartedFinishedProjects } from '@/lib/http';
import { queryOptions } from '@tanstack/react-query';

export const getStartedFinishedProjectsQueryOpts = () => {
  return queryOptions({
    queryKey: ['started-finished-projects'],
    queryFn: getStartedFinishedProjects,
  });
};
