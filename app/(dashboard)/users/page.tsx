"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { UserRow } from "@/components/users/user-row";
import { UserDialog } from "@/components/users/user-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search, Users, Shield, UserCheck, UserCog } from "lucide-react";

// Mock data
const mockUsers = [
  {
    _id: "1",
    name: "Ana Garcia",
    email: "ana.garcia@ejemplo.com",
    role: "admin" as const,
    createdAt: "2025-06-15T10:00:00Z",
  },
  {
    _id: "2",
    name: "Carlos Lopez",
    email: "carlos.lopez@ejemplo.com",
    role: "coordinator" as const,
    createdAt: "2025-08-20T14:30:00Z",
  },
  {
    _id: "3",
    name: "Maria Rodriguez",
    email: "maria.rodriguez@ejemplo.com",
    role: "principal" as const,
    createdAt: "2025-09-10T09:15:00Z",
  },
  {
    _id: "4",
    name: "Juan Martinez",
    email: "juan.martinez@ejemplo.com",
    role: "co-researcher" as const,
    createdAt: "2025-10-05T11:45:00Z",
  },
  {
    _id: "5",
    name: "Sofia Hernandez",
    email: "sofia.hernandez@ejemplo.com",
    role: "co-researcher" as const,
    createdAt: "2025-11-12T16:20:00Z",
  },
  {
    _id: "6",
    name: "Pedro Sanchez",
    email: "pedro.sanchez@ejemplo.com",
    role: "principal" as const,
    createdAt: "2025-12-01T08:30:00Z",
  },
  {
    _id: "7",
    name: "Laura Diaz",
    email: "laura.diaz@ejemplo.com",
    role: "coordinator" as const,
    createdAt: "2026-01-15T13:00:00Z",
  },
  {
    _id: "8",
    name: "Miguel Torres",
    email: "miguel.torres@ejemplo.com",
    role: "co-researcher" as const,
    createdAt: "2026-02-20T10:45:00Z",
  },
];

export default function UsersPage() {
  const [users, setUsers] = useState(mockUsers);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<typeof mockUsers[0] | undefined>();
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleEdit = (id: string) => {
    const user = users.find((u) => u._id === id);
    setEditingUser(user);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setUsers(users.filter((u) => u._id !== id));
  };

  const handleSave = (data: {
    name: string;
    email: string;
    password: string;
    role: string;
  }) => {
    if (editingUser) {
      setUsers(
        users.map((u) =>
          u._id === editingUser._id
            ? { ...u, name: data.name, email: data.email, role: data.role as typeof u.role }
            : u
        )
      );
    } else {
      const newUser = {
        _id: String(Date.now()),
        name: data.name,
        email: data.email,
        role: data.role as "admin" | "coordinator" | "principal" | "co-researcher",
        createdAt: new Date().toISOString(),
      };
      setUsers([newUser, ...users]);
    }
    setEditingUser(undefined);
  };

  const stats = {
    total: users.length,
    admins: users.filter((u) => u.role === "admin").length,
    coordinators: users.filter((u) => u.role === "coordinator").length,
    principals: users.filter((u) => u.role === "principal").length,
    researchers: users.filter((u) => u.role === "co-researcher").length,
  };

  return (
    <div className="flex flex-col h-full">
      <Header title="Usuarios" />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <Shield className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.admins}</p>
                <p className="text-xs text-muted-foreground">Admins</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <UserCog className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.coordinators}</p>
                <p className="text-xs text-muted-foreground">Coordinadores</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <UserCheck className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.principals}</p>
                <p className="text-xs text-muted-foreground">Principales</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <Users className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.researchers}</p>
                <p className="text-xs text-muted-foreground">Co-invest.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-4 w-full sm:w-auto">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar usuarios..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por rol" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los roles</SelectItem>
                <SelectItem value="admin">Administrador</SelectItem>
                <SelectItem value="coordinator">Coordinador</SelectItem>
                <SelectItem value="principal">Investigador Principal</SelectItem>
                <SelectItem value="co-researcher">Co-investigador</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={() => {
              setEditingUser(undefined);
              setDialogOpen(true);
            }}
          >
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Usuario
          </Button>
        </div>

        {/* Users List */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold">
              Lista de Usuarios
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {filteredUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-muted-foreground mb-4">
                  No se encontraron usuarios
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setRoleFilter("all");
                  }}
                >
                  Limpiar filtros
                </Button>
              </div>
            ) : (
              filteredUsers.map((user) => (
                <UserRow
                  key={user._id}
                  user={user}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <UserDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        user={editingUser}
        onSave={handleSave}
      />
    </div>
  );
}
