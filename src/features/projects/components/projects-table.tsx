import { DataTable } from '../tables/data-table';
import { getProjectsQueryOpts } from '@/features/projects/queryOptions/getProjectsQueryOptions';
import { useSuspenseQuery } from '@tanstack/react-query';
import { columns } from '../tables/columns';
import { CreateProjectDialog } from './create-project-dialog';

const ProjectsTable = () => {
  const { data } = useSuspenseQuery(
    getProjectsQueryOpts({ limit: 50, offset: 0 })
  );

  return (
    <section className="pt-5">
      <h1 className="scroll-m-20 text-3xl font-extrabold tracking-tight text-balance mb-8">
        Lista de proyectos
      </h1>
      <article className="text-end mb-4">
        <CreateProjectDialog />
      </article>
      <DataTable columns={columns} data={data} />
    </section>
  );
};

export { ProjectsTable };
