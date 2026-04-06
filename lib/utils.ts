import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getStatusColor(status: string) {
  switch (status) {
    case "completed":
      return "bg-success/10 text-success border-success/20";
    case "in-progress":
      return "bg-primary/10 text-primary border-primary/20";
    case "pending":
    case "planning":
      return "bg-warning/10 text-warning border-warning/20";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}

export function getRoleColor(role: string) {
  switch (role) {
    case "admin":
      return "bg-destructive/10 text-destructive border-destructive/20";
    case "coordinator":
      return "bg-primary/10 text-primary border-primary/20";
    case "principal":
      return "bg-success/10 text-success border-success/20";
    case "co-researcher":
      return "bg-warning/10 text-warning border-warning/20";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}
