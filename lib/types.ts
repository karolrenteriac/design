export interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "coordinator" | "principal" | "co-researcher";
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  _id: string;
  title: string;
  description?: string;
  objectives?: string;
  startDate?: string;
  endDate?: string;
  status: "planning" | "in-progress" | "completed";
  createdBy: User | string;
  members: User[] | string[];
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed";
  assignedTo?: User | string;
  project: Project | string;
  createdBy: User | string;
  createdAt: string;
  updatedAt: string;
}

export interface Document {
  _id: string;
  name: string;
  fileUrl: string;
  project: Project | string;
  uploadedBy: User | string;
  createdAt: string;
}

export interface Progress {
  _id: string;
  title: string;
  description?: string;
  project: Project | string;
  createdBy: User | string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalTasks: number;
  pendingTasks: number;
  completedTasks: number;
  totalUsers: number;
  totalDocuments: number;
}
