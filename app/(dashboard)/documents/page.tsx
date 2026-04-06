"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDate } from "@/lib/utils";
import {
  Plus,
  Search,
  FileText,
  FileImage,
  FileSpreadsheet,
  File,
  MoreHorizontal,
  Download,
  Trash2,
  Eye,
  FolderKanban,
} from "lucide-react";

// Mock data
const mockDocuments = [
  {
    _id: "1",
    name: "Especificaciones Tecnicas.pdf",
    fileUrl: "/docs/spec.pdf",
    project: { _id: "1", title: "Sistema de Gestion Empresarial" },
    uploadedBy: { _id: "1", name: "Ana Garcia" },
    createdAt: "2026-03-15T10:00:00Z",
    type: "pdf",
    size: "2.4 MB",
  },
  {
    _id: "2",
    name: "Diseno UI Dashboard.png",
    fileUrl: "/docs/design.png",
    project: { _id: "1", title: "Sistema de Gestion Empresarial" },
    uploadedBy: { _id: "1", name: "Ana Garcia" },
    createdAt: "2026-03-20T14:30:00Z",
    type: "image",
    size: "1.8 MB",
  },
  {
    _id: "3",
    name: "Reporte Avance Q1.xlsx",
    fileUrl: "/docs/report.xlsx",
    project: { _id: "2", title: "App Movil de Inventarios" },
    uploadedBy: { _id: "2", name: "Carlos Lopez" },
    createdAt: "2026-04-01T09:15:00Z",
    type: "spreadsheet",
    size: "856 KB",
  },
  {
    _id: "4",
    name: "Manual de Usuario.pdf",
    fileUrl: "/docs/manual.pdf",
    project: { _id: "3", title: "Portal de Clientes" },
    uploadedBy: { _id: "3", name: "Maria Rodriguez" },
    createdAt: "2026-02-28T16:45:00Z",
    type: "pdf",
    size: "4.2 MB",
  },
  {
    _id: "5",
    name: "Diagrama Arquitectura.png",
    fileUrl: "/docs/arch.png",
    project: { _id: "1", title: "Sistema de Gestion Empresarial" },
    uploadedBy: { _id: "4", name: "Juan Martinez" },
    createdAt: "2026-03-10T11:20:00Z",
    type: "image",
    size: "3.1 MB",
  },
];

const mockProjects = [
  { _id: "1", title: "Sistema de Gestion Empresarial" },
  { _id: "2", title: "App Movil de Inventarios" },
  { _id: "3", title: "Portal de Clientes" },
];

const getFileIcon = (type: string) => {
  switch (type) {
    case "pdf":
      return <FileText className="h-8 w-8 text-destructive" />;
    case "image":
      return <FileImage className="h-8 w-8 text-primary" />;
    case "spreadsheet":
      return <FileSpreadsheet className="h-8 w-8 text-success" />;
    default:
      return <File className="h-8 w-8 text-muted-foreground" />;
  }
};

export default function DocumentsPage() {
  const [documents, setDocuments] = useState(mockDocuments);
  const [searchQuery, setSearchQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesProject =
      projectFilter === "all" || doc.project._id === projectFilter;
    return matchesSearch && matchesProject;
  });

  const handleDelete = (id: string) => {
    setDocuments(documents.filter((d) => d._id !== id));
  };

  return (
    <div className="flex flex-col h-full">
      <Header title="Documentos" />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {/* Filters and Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-4 w-full sm:w-auto">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar documentos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filtrar por proyecto" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los proyectos</SelectItem>
                {mockProjects.map((project) => (
                  <SelectItem key={project._id} value={project._id}>
                    {project.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Subir Documento
          </Button>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredDocuments.map((doc) => (
            <Card key={doc._id} className="group hover:border-primary/50 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    {getFileIcon(doc.type)}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        Ver
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Descargar
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => handleDelete(doc._id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <h4 className="font-medium text-foreground text-sm line-clamp-2 mb-2">
                  {doc.name}
                </h4>

                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <FolderKanban className="h-3 w-3" />
                  <span className="truncate">{doc.project.title}</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-5 w-5">
                      <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
                        {doc.uploadedBy.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground truncate max-w-[80px]">
                      {doc.uploadedBy.name}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{doc.size}</span>
                </div>

                <p className="text-xs text-muted-foreground mt-2">
                  {formatDate(doc.createdAt)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDocuments.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No se encontraron documentos</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setProjectFilter("all");
              }}
            >
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
