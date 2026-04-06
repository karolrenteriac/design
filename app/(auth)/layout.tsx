import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Panel izquierdo con branding e imagen */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden">
        {/* Imagen de fondo */}
        <div className="absolute inset-0">
          <Image
            src="/images/project-management.jpg"
            alt="Project Management Illustration"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        {/* Overlay con gradiente */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/80" />
        
        <div className="relative z-10 flex flex-col justify-between w-full p-12 text-primary-foreground">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <span className="text-lg font-bold">PM</span>
            </div>
            <span className="text-xl font-semibold">ProjectManager</span>
          </div>
          
          {/* Contenido central con imagen ilustrativa */}
          <div className="flex flex-col items-center text-center">
            <div className="relative w-72 h-72 mb-8">
              <Image
                src="/images/project-management.jpg"
                alt="Project Management"
                fill
                className="object-contain rounded-2xl shadow-2xl"
                priority
              />
            </div>
            <h1 className="text-3xl font-bold mb-4 text-balance">
              Gestiona tus proyectos de forma inteligente
            </h1>
            <p className="text-base opacity-90 max-w-sm text-pretty">
              Organiza tareas, colabora con tu equipo y alcanza tus objetivos con nuestra plataforma empresarial.
            </p>
          </div>
          
          {/* Stats en el footer */}
          <div className="grid grid-cols-3 gap-6 text-center pt-8 border-t border-white/20">
            <div>
              <div className="text-2xl font-bold">500+</div>
              <div className="text-xs opacity-75">Empresas</div>
            </div>
            <div>
              <div className="text-2xl font-bold">10k+</div>
              <div className="text-xs opacity-75">Proyectos</div>
            </div>
            <div>
              <div className="text-2xl font-bold">99.9%</div>
              <div className="text-xs opacity-75">Uptime</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Panel derecho con formulario */}
      <div className="flex-1 flex items-center justify-center bg-muted p-6 lg:p-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
