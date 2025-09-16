import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { PlusIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import { CreateProjectForm } from '../forms/create-project-form';
import type { CreateProjectFormValues } from '../forms/create-project-form-schema';
import { createProject } from '@/lib/http';

const CreateProjectDialog = () => {
  const [open, setOpen] = useState(false);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (payload: CreateProjectFormValues) => createProject(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['projects-aggregates'] });

      toast.success('Se ha creado el proyecto');

      setOpen(false);
    },
    onError: () => {
      toast.error('Ha ocurrido un error al crear el proyecto');
    },
  });

  const handleSubmit = (data: CreateProjectFormValues) => {
    mutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default" size="sm" className="max-w-[200px]">
          <PlusIcon className="mr-2 h-4 w-4" />
          Nuevo Proyecto
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Crear Proyecto</DialogTitle>
          <DialogDescription>
            Ingresa el nombre y descripción para registrar un nuevo proyecto.
          </DialogDescription>
        </DialogHeader>

        <CreateProjectForm onSubmit={handleSubmit} />
      </DialogContent>
    </Dialog>
  );
};

export { CreateProjectDialog };
