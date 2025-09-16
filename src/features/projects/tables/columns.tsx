import { Badge } from '@/components/ui/badge';
import {
  IconCircleCheckFilled,
  IconCircleMinus,
  IconLoader,
  IconX,
} from '@tabler/icons-react';
import { type ColumnDef } from '@tanstack/react-table';
import { type Proyecto } from '../types';
import { CellAction } from './cell-action';

const estadoConfig: Record<
  string,
  { icon: React.ElementType; className: string }
> = {
  FINALIZADO: {
    icon: IconCircleCheckFilled,
    className: 'fill-green-500 dark:fill-green-400',
  },
  EN_PROGRESO: {
    icon: IconLoader,
    className: 'fill-orange-500 dark:fill-orange-400 animate-spin',
  },
  CANCELADO: {
    icon: IconX,
    className: 'fill-red-500 dark:fill-red-400',
  },
  SIN_INICIAR: {
    icon: IconCircleMinus,
    className: 'fill-gray-400 dark:fill-gray-500',
  },
  BLOQUEADO: {
    icon: IconLoader,
    className: 'fill-yellow-600 dark:fill-yellow-500 animate-pulse',
  },
};

export const columns: ColumnDef<Proyecto>[] = [
  {
    accessorKey: 'nombre',
    header: 'Nombre',
  },
  {
    accessorKey: 'descripcion',
    header: 'Descripción',
  },
  {
    accessorKey: 'estado',
    header: 'Estado',
    cell: ({ row }) => (
      <Badge variant="outline" className="text-muted-foreground px-1.5">
        {(() => {
          const estado = row.original.estado;
          const config = estadoConfig[estado] ?? {
            icon: IconLoader,
            className: 'fill-gray-400 dark:fill-gray-500',
          };

          const Icon = config.icon;
          return <Icon className={config.className} />;
        })()}

        {row.original.estado}
      </Badge>
    ),
  },
  {
    id: 'actions',
    cell: ({ row }) => <CellAction data={row.original} />,
  },
];
