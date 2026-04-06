import { Header } from "@/components/layout/header";
import { StatsCard } from "@/components/dashboard/stats-card";
import { RecentProjects } from "@/components/dashboard/recent-projects";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { TasksSummary } from "@/components/dashboard/tasks-summary";
import {
  FolderKanban,
  CheckSquare,
  Users,
  FileText,
} from "lucide-react";

// Mock data - en produccion vendria del API
const mockProjects = [
  {
    _id: "1",
    title: "Sistema de Gestion Empresarial",
    status: "in-progress" as const,
    progress: 65,
    members: [{ name: "Ana Garcia" }, { name: "Carlos Lopez" }, { name: "Maria Rodriguez" }],
    endDate: "2026-05-15",
  },
  {
    _id: "2",
    title: "App Movil de Inventarios",
    status: "planning" as const,
    progress: 20,
    members: [{ name: "Juan Martinez" }, { name: "Sofia Hernandez" }],
    endDate: "2026-06-30",
  },
  {
    _id: "3",
    title: "Portal de Clientes",
    status: "completed" as const,
    progress: 100,
    members: [{ name: "Pedro Sanchez" }, { name: "Laura Diaz" }, { name: "Miguel Torres" }, { name: "Carmen Ruiz" }],
    endDate: "2026-03-01",
  },
];

const mockActivities = [
  {
    id: "1",
    type: "task_completed" as const,
    user: { name: "Ana Garcia" },
    description: "Completo la tarea 'Disenar interfaz de usuario'",
    createdAt: "2026-04-05T10:30:00Z",
  },
  {
    id: "2",
    type: "project_created" as const,
    user: { name: "Carlos Lopez" },
    description: "Creo el proyecto 'Sistema de Reportes'",
    createdAt: "2026-04-04T15:20:00Z",
  },
  {
    id: "3",
    type: "document_uploaded" as const,
    user: { name: "Maria Rodriguez" },
    description: "Subio el documento 'Especificaciones Tecnicas.pdf'",
    createdAt: "2026-04-04T11:45:00Z",
  },
  {
    id: "4",
    type: "member_added" as const,
    user: { name: "Juan Martinez" },
    description: "Agrego a Sofia Hernandez al proyecto",
    createdAt: "2026-04-03T09:15:00Z",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full">
      <Header title="Dashboard" />
      
      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Proyectos"
            value={12}
            icon={FolderKanban}
            trend={{ value: 12, isPositive: true }}
            description="3 activos"
          />
          <StatsCard
            title="Tareas Pendientes"
            value={24}
            icon={CheckSquare}
            trend={{ value: 8, isPositive: false }}
            description="8 vencen esta semana"
          />
          <StatsCard
            title="Miembros del Equipo"
            value={8}
            icon={Users}
            description="2 nuevos este mes"
          />
          <StatsCard
            title="Documentos"
            value={47}
            icon={FileText}
            trend={{ value: 23, isPositive: true }}
            description="12 subidos esta semana"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Projects - spans 2 columns */}
          <div className="lg:col-span-2">
            <RecentProjects projects={mockProjects} />
          </div>

          {/* Tasks Summary */}
          <div>
            <TasksSummary pending={8} inProgress={12} completed={24} />
          </div>
        </div>

        {/* Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentActivity activities={mockActivities} />
        </div>
      </div>
    </div>
  );
}
