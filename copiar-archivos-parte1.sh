#!/bin/bash

echo "📦 Copiando archivos PARTE 1: Biblioteca y Hooks"

# app/layout.tsx - YA DEBE EXISTIR, lo reemplazamos
cat > app/layout.tsx << 'LAYOUTAPP'
import type { Metadata } from 'next';
import './globals.css';
import { AppLayout } from '@/components/AppLayout';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Gestor Pro',
  description: 'Gestión de tasaciones y contratos',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased min-h-screen')}>
        <AppLayout>
          {children}
        </AppLayout>
        <Toaster />
      </body>
    </html>
  );
}
LAYOUTAPP

# app/page.tsx
cat > app/page.tsx << 'PAGEAPP'
import { TasacionForm } from "@/components/forms/TasacionForm";

export default function Home() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <TasacionForm />
    </div>
  );
}
PAGEAPP

# app/contratos/page.tsx
cat > app/contratos/page.tsx << 'CONTRATOSPAGE'
import { ContratoForm } from "@/components/forms/ContratoForm";

export default function ContratosPage() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <ContratoForm />
    </div>
  );
}
CONTRATOSPAGE

# app/plantillas/page.tsx
cat > app/plantillas/page.tsx << 'PLANTILLASPAGE'
import { PlantillasEditor } from "@/components/forms/PlantillasEditor";

export default function PlantillasPage() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <PlantillasEditor />
    </div>
  );
}
PLANTILLASPAGE

# src/hooks/use-mobile.ts
cat > src/hooks/use-mobile.ts << 'USEMOBILE'
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
USEMOBILE

echo "✅ PARTE 1 completada"
echo "   Archivos creados: layout.tsx, page.tsx, contratos/page.tsx, plantillas/page.tsx, use-mobile.ts"
