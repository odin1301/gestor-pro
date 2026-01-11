#!/bin/bash

set -e  # Detener si hay errores

echo "🚀 INSTALACIÓN COMPLETA DE GESTOR PRO"
echo "======================================"
echo ""

# Verificar que estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ Error: Ejecuta este script desde la raíz del proyecto gestor-pro"
    exit 1
fi

echo "1️⃣ Deteniendo servidor si está corriendo..."
pkill -f "next dev" 2>/dev/null || true

echo ""
echo "2️⃣ Instalando dependencias adicionales..."
npm install @hookform/resolvers class-variance-authority clsx date-fns docx embla-carousel-react file-saver lucide-react react-day-picker react-hook-form recharts tailwind-merge tailwindcss-animate zod
npm install -D @types/file-saver

echo ""
echo "3️⃣ Creando estructura de carpetas..."
mkdir -p src/{lib,hooks,components/forms}
mkdir -p app/{contratos/registros,tasaciones/registros,plantillas}

echo ""
echo "4️⃣ Instalando componentes UI de ShadCN..."
npx shadcn@latest add button card input label select textarea toast sidebar tabs switch checkbox separator scroll-area dialog alert-dialog badge table alert -y 2>/dev/null || true

echo ""
echo "5️⃣ Generando archivos de configuración..."

# next.config.ts
cat > next.config.ts << 'NEXTCONFIG'
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
NEXTCONFIG

# tailwind.config.ts
cat > tailwind.config.ts << 'TAILWINDCONFIG'
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      fontFamily: {
        body: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
TAILWINDCONFIG

# app/globals.css
cat > app/globals.css << 'GLOBALSCSS'
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 240 10% 3.9%;
    --card: 0 0% 100%;
    --card-foreground: 240 10% 3.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 240 10% 3.9%;
    --primary: 240 5.9% 10%;
    --primary-foreground: 0 0% 98%;
    --secondary: 240 4.8% 95.9%;
    --secondary-foreground: 240 5.9% 10%;
    --muted: 240 4.8% 95.9%;
    --muted-foreground: 240 3.8% 46.1%;
    --accent: 240 4.8% 95.9%;
    --accent-foreground: 240 5.9% 10%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 240 5.9% 90%;
    --input: 240 5.9% 90%;
    --ring: 240 5.9% 10%;
    --radius: 0.5rem;
    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 240 5.9% 10%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
GLOBALSCSS

echo ""
echo "6️⃣ Creando archivos src/lib..."

# src/lib/utils.ts
cat > src/lib/utils.ts << 'UTILS'
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
UTILS

echo "   ✓ utils.ts creado"

# Descargar archivos restantes del repositorio
echo ""
echo "7️⃣ Descargando archivos restantes..."
echo ""
echo "⚠️  IMPORTANTE: Los archivos de código completo son muy extensos."
echo "    Por favor, ve a los artifacts y copia manualmente:"
echo ""
echo "    📦 Archivos necesarios:"
echo "       • src/lib/types.ts"
echo "       • src/lib/constants.ts"  
echo "       • src/lib/ross-heidecke.ts"
echo "       • src/lib/docx-generator.ts"
echo "       • src/hooks/use-local-storage.ts"
echo "       • src/hooks/use-toast.ts"
echo "       • src/hooks/use-mobile.ts"
echo "       • src/components/AppLayout.tsx"
echo "       • src/components/forms/TasacionForm.tsx"
echo "       • src/components/forms/ContratoForm.tsx"
echo "       • src/components/forms/PlantillasEditor.tsx"
echo "       • app/layout.tsx"
echo "       • app/page.tsx"
echo "       • app/contratos/page.tsx"
echo "       • app/plantillas/page.tsx"
echo "       • app/tasaciones/registros/page.tsx"
echo "       • app/contratos/registros/page.tsx"
echo ""

echo "✅ INSTALACIÓN BASE COMPLETADA"
echo ""
echo "📝 PRÓXIMOS PASOS:"
echo "   1. Copia los archivos de los artifacts a sus ubicaciones"
echo "   2. Ejecuta: npm run dev"
echo "   3. Abre: http://localhost:3000"
echo ""
