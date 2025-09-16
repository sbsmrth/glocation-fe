import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LightbulbIcon } from 'lucide-react';

const ProjectAnalysisCard = ({ resume }: { resume: string }) => {
  return (
    <Card className="@container/card w-full">
      <CardHeader>
        <CardDescription>Resumen de descripciones de proyectos</CardDescription>
        <CardTitle className="flex items-center gap-2 text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          <span>Generado con Inteligencia Artificial</span>
          <LightbulbIcon className="size-6 text-yellow-300" />
        </CardTitle>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-md">
        <blockquote className="mt-2 border-l-2 pl-6 italic">
          {resume}
        </blockquote>
      </CardFooter>
    </Card>
  );
};

export { ProjectAnalysisCard };
