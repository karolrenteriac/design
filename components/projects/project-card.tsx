import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate, getStatusColor } from "@/lib/utils";
import { MoreVertical, Edit, Trash2, Eye, Calendar, Users } from "lucide-react";
import Link from "next/link";

interface ProjectCardProps {
  project: {
    _id: string;
    title: string;
    description?: string;
    status: "planning" | "in-progress" | "completed";
    startDate?: string;
    endDate?: string;
    members: { _id: string; name: string }[];
    progress?: number;
  };
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const statusLabels = {
  planning: "Planificacion",
  "in-progress": "En Progreso",
  completed: "Completado",
};

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
  const progress = project.progress ?? 0;

  return (
    <Card className="group hover:border-primary/50 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <Link
              href={`/projects/${project._id}`}
              className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-1"
            >
              {project.title}
            </Link>
            <Badge
              variant="outline"
              className={`mt-2 ${getStatusColor(project.status)}`}
            >
              {statusLabels[project.status]}
            </Badge>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/projects/${project._id}`}>
                  <Eye className="mr-2 h-4 w-4" />
                  Ver detalles
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onEdit?.(project._id)}>
                <Edit className="mr-2 h-4 w-4" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onDelete?.(project._id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {project.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {project.description}
          </p>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progreso</span>
            <span className="font-medium text-foreground">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            <span>{project.members.length} miembros</span>
          </div>
          {project.endDate && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDate(project.endDate)}</span>
            </div>
          )}
        </div>

        <div className="flex -space-x-2">
          {project.members.slice(0, 4).map((member) => (
            <Avatar
              key={member._id}
              className="h-7 w-7 border-2 border-card"
            >
              <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
          ))}
          {project.members.length > 4 && (
            <Avatar className="h-7 w-7 border-2 border-card">
              <AvatarFallback className="text-[10px] bg-muted text-muted-foreground">
                +{project.members.length - 4}
              </AvatarFallback>
            </Avatar>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
