#!/bin/bash

echo "🎨 Instalando componentes de ShadCN UI..."

# Inicializar shadcn
npx shadcn@latest init -y -d

# Instalar todos los componentes necesarios
npx shadcn@latest add accordion -y
npx shadcn@latest add alert-dialog -y
npx shadcn@latest add avatar -y
npx shadcn@latest add button -y
npx shadcn@latest add card -y
npx shadcn@latest add checkbox -y
npx shadcn@latest add collapsible -y
npx shadcn@latest add dialog -y
npx shadcn@latest add dropdown-menu -y
npx shadcn@latest add form -y
npx shadcn@latest add input -y
npx shadcn@latest add label -y
npx shadcn@latest add menubar -y
npx shadcn@latest add popover -y
npx shadcn@latest add progress -y
npx shadcn@latest add radio-group -y
npx shadcn@latest add scroll-area -y
npx shadcn@latest add select -y
npx shadcn@latest add separator -y
npx shadcn@latest add sidebar -y
npx shadcn@latest add slider -y
npx shadcn@latest add switch -y
npx shadcn@latest add tabs -y
npx shadcn@latest add textarea -y
npx shadcn@latest add toast -y
npx shadcn@latest add tooltip -y

echo "✅ Componentes instalados correctamente"