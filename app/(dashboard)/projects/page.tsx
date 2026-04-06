"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectDialog } from "@/components/projects/project-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, LayoutGrid, List } from "lucide-react";

// Mock data
const mockProjects = [
  {
    _id: "1",
    title: "Sistema de Gestion Empresarial",
    description: "Desarrollo de un sistema integral para la gestion de recursos humanos, inventarios y finanzas.",
    status: "in-progress" as const,
    startDate: "2026-01-15",
    endDate: "2026-05-15",
    members: [
      { _id: "1", name: "Ana Garcia" },
      { _id: "2", name: "Carlos Lopez" },
      { _id: "3", name: "Maria Rodriguez" },
    ],
    progress: 65,
  },
  {
    _id: "2",
    title: "App Movil de Inventarios",
    description: "Aplicacion movil para el control y seguimiento de inventarios en tiempo real.",
    status: "planning" as const,
    startDate: "2026-04-01",
    endDate: "2026-06-30",
    members: [
      { _id: "4", name: "Juan Martinez" },
      { _id: "5", name: "Sofia Hernandez" },
    ],
    progress: 20,
  },
  {
    _id: "3",
    title: "Portal de Clientes",
    description: "Portal web para que los clientes puedan gestionar sus pedidos y consultas.",
    status: "completed" as const,
    startDate: "2025-10-01",
    endDate: "2026-03-01",
    members: [
      { _id: "6", name: "Pedro Sanchez" },
      { _id: "7", name: "Laura Diaz" },
      { _id: "8", name: "Miguel Torres" },
      { _id: "9", name: "Carmen Ruiz" },
    ],
    progress: 100,
  },
  {
    _id: "4",
    title: "Sistema de Reportes",
    description: "Herramienta de generacion automatica de reportes y dashboards analiticos.",
    status: "in-progress" as const,
    startDate: "2026-02-01",
    endDate: "2026-04-30",
    members: [
      { _id: "1", name: "Ana Garcia" },
      { _id: "6", name: "Pedro Sanchez" },
    ],
    progress: 45,
  },
  {
    _id: "5",
    title: "Integracion API Terceros",
    description: "Integracion con servicios externos de pago, envio y notificaciones.",
    status: "planning" as const,
    startDate: "2026-05-01",
    endDate: "2026-07-31",
    members: [
      { _id: "2", name: "Carlos Lopez" },
    ],
    progress: 10,
  },
  {
    _id: "6",
    title: "Migracion Base de Datos",
    description: "Migracion de la base de datos legacy a una arquitectura moderna en la nube.",
    status: "completed" as const,
    startDate: "2025-11-01",
    endDate: "2026-01-15",
    members: [
      { _id: "4", name: "Juan Martinez" },
      { _id: "8", name: "Miguel Torres" },
    ],
    progress: 100,
  },
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState(mockProjects);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<typeof mockProjects[0] | undefined>();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleEdit = (id: string) => {
    const project = projects.find((p) => p._id === id);
    setEditingProject(project);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setProjects(projects.filter((p) => p._id !== id));
  };

  const handleSave = (data: {
    title: string;
    description: string;
    objectives: string;
    status: string;
    startDate: string;
    endDate: string;
  }) => {
    if (editingProject) {
      setProjects(
        projects.map((p) =>
          p._id === editingProject._id
            ? { ...p, ...data, status: data.status as typeof p.status }
            : p
        )
      );
    } else {
      const newProject = {
        _id: String(Date.now()),
        title: data.title,
        description: data.description,
        status: data.status as "planning" | "in-progress" | "completed",
        startDate: data.startDate,
        endDate: data.endDate,
        members: [],
        progress: 0,
      };
      setProjects([newProject, ...projects]);
    }
    setEditingProject(undefined);
  };

  const stats = {
    total: projects.length,
    planning: projects.filter((p) => p.status === "planning").length,
    inProgress: projects.filter((p) => p.status === "in-progress").length,
    completed: projects.filter((p) => p.status === "completed").length,
  };

  return (
    <div className="flex flex-col h-full">
      <Header title="Proyectos" />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg border border-border bg-card">
            <p className="text-2xl font-bold text-foreground">{stats.total}</p>
            <p className="text-sm text-muted-foreground">Total Proyectos</p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <p className="text-2xl font-bold text-warning">{stats.planning}</p>
            <p className="text-sm text-muted-foreground">En Planificacion</p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <p className="text-2xl font-bold text-primary">{stats.inProgress}</p>
            <p className="text-sm text-muted-foreground">En Progreso</p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <p className="text-2xl font-bold text-success">{stats.completed}</p>
            <p className="text-sm text-muted-foreground">Completados</p>
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-4 w-full sm:w-auto">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar proyectos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="planning">Planificacion</SelectItem>
                <SelectItem value="in-progress">En Progreso</SelectItem>
                <SelectItem value="completed">Completado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "grid" | "list")}>
              <TabsList className="h-9">
                <TabsTrigger value="grid" className="px-2">
                  <LayoutGrid className="h-4 w-4" />
                </TabsTrigger>
                <TabsTrigger value="list" className="px-2">
                  <List className="h-4 w-4" />
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <Button
              onClick={() => {
                setEditingProject(undefined);
                setDialogOpen(true);
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Proyecto
            </Button>
          </div>
        </div>

        {/* Projects Grid/List */}
        {filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground mb-4">
              No se encontraron proyectos
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
              }}
            >
              Limpiar filtros
            </Button>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                : "space-y-4"
            }
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        project={editingProject}
        onSave={handleSave}
      />
    </div>
  );
}
