import { getProjects } from '@/lib/http';
import { queryOptions } from '@tanstack/react-query';

function getProjectsQueryOptions() {
  return queryOptions({
    queryKey: ['projects'],
    queryFn: getProjects,
  });
}
