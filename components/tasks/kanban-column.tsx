import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface KanbanColumnProps {
  title: string;
  count: number;
  color: string;
  children: React.ReactNode;
}

export function KanbanColumn({ title, count, color, children }: KanbanColumnProps) {
  return (
    <div className="flex flex-col w-80 shrink-0">
      <div className="flex items-center gap-2 mb-4">
        <div className={cn("w-3 h-3 rounded-full", color)} />
        <h3 className="font-semibold text-foreground">{title}</h3>
        <Badge variant="secondary" className="ml-auto">
          {count}
        </Badge>
      </div>
      <div className="flex-1 space-y-3 min-h-[200px]">{children}</div>
    </div>
  );
}
