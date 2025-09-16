import {
  getProjects,
  getProjectsAnalysis,
  getProjectsStatistics,
} from '@/lib/http';
import { queryOptions } from '@tanstack/react-query';

export const getProjectsQueryOpts = ({
  limit,
  offset,
}: {
  limit: number;
  offset: number;
}) => {
  return queryOptions({
    queryKey: ['projects'],
    queryFn: () => getProjects({ limit, offset }),
  });
};

export const getProjectsStatisticsQueryOpts = () => {
  return queryOptions({
    queryKey: ['projects-aggregates'],
    queryFn: getProjectsStatistics,
  });
};

export const getProjectsAnalysisQueryOpts = () => {
  return queryOptions({
    queryKey: ['projects-analysis'],
    queryFn: getProjectsAnalysis,
  });
};
