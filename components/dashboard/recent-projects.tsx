import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDate, getStatusColor } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
  _id: string;
  title: string;
  status: "planning" | "in-progress" | "completed";
  progress: number;
  members: { name: string }[];
  endDate?: string;
}

interface RecentProjectsProps {
  projects: Project[];
}

const statusLabels = {
  planning: "Planificacion",
  "in-progress": "En Progreso",
  completed: "Completado",
};

export function RecentProjects({ projects }: RecentProjectsProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">
          Proyectos Recientes
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/projects" className="flex items-center gap-1">
            Ver todos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project._id}
              className="flex items-center justify-between p-4 rounded-lg border border-border bg-background/50 hover:bg-accent/50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <Link
                    href={`/projects/${project._id}`}
                    className="font-medium text-foreground hover:text-primary truncate"
                  >
                    {project.title}
                  </Link>
                  <Badge
                    variant="outline"
                    className={getStatusColor(project.status)}
                  >
                    {statusLabels[project.status]}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 max-w-xs">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                      <span>Progreso</span>
                      <span>{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-1.5" />
                  </div>
                  {project.endDate && (
                    <span className="text-xs text-muted-foreground">
                      Vence: {formatDate(project.endDate)}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex -space-x-2 ml-4">
                {project.members.slice(0, 3).map((member, index) => (
                  <Avatar key={index} className="h-8 w-8 border-2 border-card">
                    <AvatarFallback className="text-xs bg-primary/10 text-primary">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                ))}
                {project.members.length > 3 && (
                  <Avatar className="h-8 w-8 border-2 border-card">
                    <AvatarFallback className="text-xs bg-muted text-muted-foreground">
                      +{project.members.length - 3}
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
