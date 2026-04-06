import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate, getRoleColor } from "@/lib/utils";
import { MoreHorizontal, Edit, Trash2, Shield } from "lucide-react";

interface UserRowProps {
  user: {
    _id: string;
    name: string;
    email: string;
    role: "admin" | "coordinator" | "principal" | "co-researcher";
    createdAt: string;
  };
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const roleLabels = {
  admin: "Administrador",
  coordinator: "Coordinador",
  principal: "Investigador Principal",
  "co-researcher": "Co-investigador",
};

export function UserRow({ user, onEdit, onDelete }: UserRowProps) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
      <div className="flex items-center gap-4">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-primary/10 text-primary">
            {user.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium text-foreground">{user.name}</p>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Badge variant="outline" className={getRoleColor(user.role)}>
          <Shield className="h-3 w-3 mr-1" />
          {roleLabels[user.role]}
        </Badge>
        <span className="text-sm text-muted-foreground hidden md:block">
          {formatDate(user.createdAt)}
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit?.(user._id)}>
              <Edit className="mr-2 h-4 w-4" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onDelete?.(user._id)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
