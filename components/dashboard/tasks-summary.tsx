"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface TasksSummaryProps {
  pending: number;
  inProgress: number;
  completed: number;
}

export function TasksSummary({ pending, inProgress, completed }: TasksSummaryProps) {
  const data = [
    { name: "Pendientes", value: pending, color: "#f59e0b" },
    { name: "En Progreso", value: inProgress, color: "#3b82f6" },
    { name: "Completadas", value: completed, color: "#22c55e" },
  ];

  const total = pending + inProgress + completed;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Resumen de Tareas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f0f0f",
                  border: "1px solid #262626",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#fafafa" }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value) => (
                  <span className="text-sm text-muted-foreground">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-warning">{pending}</p>
            <p className="text-xs text-muted-foreground">Pendientes</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">{inProgress}</p>
            <p className="text-xs text-muted-foreground">En Progreso</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-success">{completed}</p>
            <p className="text-xs text-muted-foreground">Completadas</p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            Total: <span className="font-semibold text-foreground">{total}</span> tareas
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
