"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/lib/utils";
import {
  MoreHorizontal,
  Edit,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Calendar,
  FolderKanban,
} from "lucide-react";

interface TaskCardProps {
  task: {
    _id: string;
    title: string;
    description?: string;
    status: "pending" | "in-progress" | "completed";
    assignedTo?: { _id: string; name: string };
    project: { _id: string; title: string };
    createdAt: string;
  };
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onMoveLeft?: (id: string) => void;
  onMoveRight?: (id: string) => void;
  canMoveLeft?: boolean;
  canMoveRight?: boolean;
}

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onMoveLeft,
  onMoveRight,
  canMoveLeft = true,
  canMoveRight = true,
}: TaskCardProps) {
  return (
    <Card className="group hover:border-primary/50 transition-colors cursor-pointer">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <h4 className="font-medium text-foreground text-sm line-clamp-2 flex-1">
            {task.title}
          </h4>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity -mt-1 -mr-1"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {canMoveLeft && (
                <DropdownMenuItem onClick={() => onMoveLeft?.(task._id)}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Mover a la izquierda
                </DropdownMenuItem>
              )}
              {canMoveRight && (
                <DropdownMenuItem onClick={() => onMoveRight?.(task._id)}>
                  <ArrowRight className="mr-2 h-4 w-4" />
                  Mover a la derecha
                </DropdownMenuItem>
              )}
              {(canMoveLeft || canMoveRight) && <DropdownMenuSeparator />}
              <DropdownMenuItem onClick={() => onEdit?.(task._id)}>
                <Edit className="mr-2 h-4 w-4" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onDelete?.(task._id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {task.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
            {task.description}
          </p>
        )}

        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <FolderKanban className="h-3 w-3" />
          <span className="truncate">{task.project.title}</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          {task.assignedTo ? (
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
                  {task.assignedTo.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground truncate max-w-[100px]">
                {task.assignedTo.name}
              </span>
            </div>
          ) : (
            <span className="text-xs text-muted-foreground">Sin asignar</span>
          )}
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{formatDate(task.createdAt)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
