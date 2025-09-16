import { IconClock, IconPercentage, IconTrendingUp } from '@tabler/icons-react';

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function ProjectsStatisticsCards({
  totalProjects = 1250,
  averageDuration = 1234,
  completionRate = 75,
  notStartedIn5Days = 4,
}) {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Proyectos</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {totalProjects}
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Desde siempre <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Sigue creando más proyectos
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Duración Media (días)</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {averageDuration.toFixed(2)}
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            En completar proyectos
            <IconClock className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Siempre puedes disminuirla
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Tasa Finalización</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {completionRate.toFixed(2)}%
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Entre finalizados y totales <IconPercentage className="size-4" />
          </div>
          <div className="text-muted-foreground">
            {completionRate !== 100 ? 'Aún puedes aumentarla' : '¡Excelente!'}
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Proyectos en espera</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {notStartedIn5Days}
          </CardTitle>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Proyectos sin iniciar después de 5 días{' '}
            <IconClock className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Cumple con las proyecciones de crecimiento
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
