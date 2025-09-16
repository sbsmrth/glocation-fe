import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { EditProjectForm } from '../forms/edit-project-form';
import type { EditProjectFormValues } from '../forms/edit-project-form-schema';
import { PencilIcon } from 'lucide-react';
import type { Proyecto } from '../types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateProject } from '@/lib/http';
import { toast } from 'sonner';
import { useState } from 'react';

const EditProjectDialog = ({ projectData }: { projectData: Proyecto }) => {
  const [open, setOpen] = useState(false);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<Proyecto>;
    }) => {
      return updateProject(id, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['projects-aggregates'] });

      toast.success('Se ha actualizado el proyecto');

      setOpen(false);
    },
    onError: () => {
      toast.error('Ha ocurrido un error en la actualización');
    },
  });

  const handleSubmit = (data: EditProjectFormValues) => {
    mutation.mutate({ id: projectData.id, payload: data });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full">
          <PencilIcon />
          Editar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Editar Proyecto</DialogTitle>
          <DialogDescription>
            Modifica los datos del proyecto y guarda los cambios.
          </DialogDescription>
        </DialogHeader>

        <EditProjectForm
          onSubmit={handleSubmit}
          initialData={projectData as EditProjectFormValues}
        />
      </DialogContent>
    </Dialog>
  );
};

export { EditProjectDialog };
