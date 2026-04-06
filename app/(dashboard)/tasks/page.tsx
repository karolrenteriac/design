"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { KanbanColumn } from "@/components/tasks/kanban-column";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskDialog } from "@/components/tasks/task-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search } from "lucide-react";

// Mock data
const mockProjects = [
  { _id: "1", title: "Sistema de Gestion Empresarial" },
  { _id: "2", title: "App Movil de Inventarios" },
  { _id: "3", title: "Portal de Clientes" },
];

const mockUsers = [
  { _id: "1", name: "Ana Garcia" },
  { _id: "2", name: "Carlos Lopez" },
  { _id: "3", name: "Maria Rodriguez" },
  { _id: "4", name: "Juan Martinez" },
];

const mockTasks = [
  {
    _id: "1",
    title: "Disenar interfaz de usuario",
    description: "Crear los mockups y prototipos de la interfaz principal del sistema.",
    status: "completed" as const,
    assignedTo: { _id: "1", name: "Ana Garcia" },
    project: { _id: "1", title: "Sistema de Gestion Empresarial" },
    createdAt: "2026-03-15T10:00:00Z",
  },
  {
    _id: "2",
    title: "Implementar autenticacion",
    description: "Desarrollar el sistema de login y registro de usuarios.",
    status: "in-progress" as const,
    assignedTo: { _id: "2", name: "Carlos Lopez" },
    project: { _id: "1", title: "Sistema de Gestion Empresarial" },
    createdAt: "2026-03-20T14:30:00Z",
  },
  {
    _id: "3",
    title: "Configurar base de datos",
    description: "Establecer la estructura de la base de datos y las migraciones iniciales.",
    status: "completed" as const,
    assignedTo: { _id: "4", name: "Juan Martinez" },
    project: { _id: "1", title: "Sistema de Gestion Empresarial" },
    createdAt: "2026-03-10T09:00:00Z",
  },
  {
    _id: "4",
    title: "Crear API de reportes",
    description: "Desarrollar los endpoints para la generacion de reportes.",
    status: "pending" as const,
    assignedTo: { _id: "3", name: "Maria Rodriguez" },
    project: { _id: "1", title: "Sistema de Gestion Empresarial" },
    createdAt: "2026-04-01T11:00:00Z",
  },
  {
    _id: "5",
    title: "Disenar pantallas moviles",
    description: "Crear los disenos responsive para la aplicacion movil.",
    status: "pending" as const,
    assignedTo: { _id: "1", name: "Ana Garcia" },
    project: { _id: "2", title: "App Movil de Inventarios" },
    createdAt: "2026-04-02T16:00:00Z",
  },
  {
    _id: "6",
    title: "Integrar scanner de codigos",
    description: "Implementar la funcionalidad de escaneo de codigos de barras.",
    status: "in-progress" as const,
    assignedTo: { _id: "4", name: "Juan Martinez" },
    project: { _id: "2", title: "App Movil de Inventarios" },
    createdAt: "2026-04-03T10:30:00Z",
  },
  {
    _id: "7",
    title: "Testing del portal",
    description: "Realizar pruebas de funcionalidad y usabilidad del portal.",
    status: "in-progress" as const,
    project: { _id: "3", title: "Portal de Clientes" },
    createdAt: "2026-03-25T08:00:00Z",
  },
  {
    _id: "8",
    title: "Documentar API",
    description: "Crear la documentacion tecnica de todos los endpoints.",
    status: "pending" as const,
    assignedTo: { _id: "2", name: "Carlos Lopez" },
    project: { _id: "1", title: "Sistema de Gestion Empresarial" },
    createdAt: "2026-04-04T12:00:00Z",
  },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState(mockTasks);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<typeof mockTasks[0] | undefined>();
  const [searchQuery, setSearchQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesProject =
      projectFilter === "all" || task.project._id === projectFilter;
    return matchesSearch && matchesProject;
  });

  const pendingTasks = filteredTasks.filter((t) => t.status === "pending");
  const inProgressTasks = filteredTasks.filter((t) => t.status === "in-progress");
  const completedTasks = filteredTasks.filter((t) => t.status === "completed");

  const handleEdit = (id: string) => {
    const task = tasks.find((t) => t._id === id);
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const moveTask = (id: string, direction: "left" | "right") => {
    const statusOrder = ["pending", "in-progress", "completed"] as const;
    setTasks(
      tasks.map((task) => {
        if (task._id !== id) return task;
        const currentIndex = statusOrder.indexOf(task.status);
        const newIndex =
          direction === "right"
            ? Math.min(currentIndex + 1, 2)
            : Math.max(currentIndex - 1, 0);
        return { ...task, status: statusOrder[newIndex] };
      })
    );
  };

  const handleSave = (data: {
    title: string;
    description: string;
    status: string;
    projectId: string;
    assignedToId: string;
  }) => {
    const project = mockProjects.find((p) => p._id === data.projectId);
    const assignedTo = data.assignedToId && data.assignedToId !== "unassigned"
      ? mockUsers.find((u) => u._id === data.assignedToId)
      : undefined;

    if (editingTask) {
      setTasks(
        tasks.map((t) =>
          t._id === editingTask._id
            ? {
                ...t,
                title: data.title,
                description: data.description,
                status: data.status as typeof t.status,
                project: project || t.project,
                assignedTo,
              }
            : t
        )
      );
    } else {
      const newTask = {
        _id: String(Date.now()),
        title: data.title,
        description: data.description,
        status: data.status as "pending" | "in-progress" | "completed",
        project: project || mockProjects[0],
        assignedTo,
        createdAt: new Date().toISOString(),
      };
      setTasks([newTask, ...tasks]);
    }
    setEditingTask(undefined);
  };

  return (
    <div className="flex flex-col h-full">
      <Header title="Tareas" />

      <div className="flex-1 p-6 space-y-6 overflow-hidden flex flex-col">
        {/* Filters and Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-4 w-full sm:w-auto">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar tareas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filtrar por proyecto" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los proyectos</SelectItem>
                {mockProjects.map((project) => (
                  <SelectItem key={project._id} value={project._id}>
                    {project.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={() => {
              setEditingTask(undefined);
              setDialogOpen(true);
            }}
          >
            <Plus className="h-4 w-4 mr-2" />
            Nueva Tarea
          </Button>
        </div>

        {/* Kanban Board */}
        <div className="flex-1 overflow-x-auto pb-4">
          <div className="flex gap-6 min-w-max h-full">
            <KanbanColumn
              title="Pendientes"
              count={pendingTasks.length}
              color="bg-warning"
            >
              {pendingTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onMoveRight={(id) => moveTask(id, "right")}
                  canMoveLeft={false}
                  canMoveRight={true}
                />
              ))}
            </KanbanColumn>

            <KanbanColumn
              title="En Progreso"
              count={inProgressTasks.length}
              color="bg-primary"
            >
              {inProgressTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onMoveLeft={(id) => moveTask(id, "left")}
                  onMoveRight={(id) => moveTask(id, "right")}
                  canMoveLeft={true}
                  canMoveRight={true}
                />
              ))}
            </KanbanColumn>

            <KanbanColumn
              title="Completadas"
              count={completedTasks.length}
              color="bg-success"
            >
              {completedTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onMoveLeft={(id) => moveTask(id, "left")}
                  canMoveLeft={true}
                  canMoveRight={false}
                />
              ))}
            </KanbanColumn>
          </div>
        </div>
      </div>

      <TaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        task={editingTask}
        projects={mockProjects}
        users={mockUsers}
        onSave={handleSave}
      />
    </div>
  );
}
