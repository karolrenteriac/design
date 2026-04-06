import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDate } from "@/lib/utils";
import {
  FolderPlus,
  CheckSquare,
  FileUp,
  UserPlus,
  MessageSquare,
} from "lucide-react";

interface Activity {
  id: string;
  type: "project_created" | "task_completed" | "document_uploaded" | "member_added" | "comment_added";
  user: { name: string };
  description: string;
  createdAt: string;
}

interface RecentActivityProps {
  activities: Activity[];
}

const activityIcons = {
  project_created: FolderPlus,
  task_completed: CheckSquare,
  document_uploaded: FileUp,
  member_added: UserPlus,
  comment_added: MessageSquare,
};

const activityColors = {
  project_created: "bg-primary/10 text-primary",
  task_completed: "bg-success/10 text-success",
  document_uploaded: "bg-warning/10 text-warning",
  member_added: "bg-primary/10 text-primary",
  comment_added: "bg-muted text-muted-foreground",
};

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Actividad Reciente
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activityIcons[activity.type];
            return (
              <div
                key={activity.id}
                className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${activityColors[activity.type]}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-5 w-5">
                      <AvatarFallback className="text-[10px] bg-muted">
                        {activity.user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-foreground">
                      {activity.user.name}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {activity.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(activity.createdAt)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
