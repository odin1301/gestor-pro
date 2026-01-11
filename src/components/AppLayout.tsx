"use client";

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { ClipboardList, FileSignature, FileText, History, ChevronRight, ChevronDown, Building2, Menu, X } from 'lucide-react';
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Tasaciones', icon: ClipboardList },
  { href: '/contratos', label: 'Contratos', icon: FileSignature },
  { href: '/plantillas', label: 'Plantillas', icon: FileText },
];

const registroItems = [
  { href: '/tasaciones/registros', label: 'Tasaciones' },
  { href: '/contratos/registros', label: 'Contratos' },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [registrosOpen, setRegistrosOpen] = useState(pathname.includes('/registros'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f5f5f0] overflow-hidden">
      {/* Botón hamburguesa móvil */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#2c3e50] text-white rounded-lg shadow-lg"
      >
        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Overlay móvil */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
        fixed lg:static
        w-[240px] bg-[#2c3e50] text-white 
        flex flex-col flex-shrink-0
        h-screen z-40
        transition-transform duration-300 ease-in-out
      `}>
        <div className="p-4 border-b border-white/10 mt-12 lg:mt-0">
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-[#5dd3b3]" />
            <h1 className="text-lg font-bold bg-gradient-to-r from-[#5dd3b3] to-[#4fb9e3] bg-clip-text text-transparent">
              Gestor Pro
            </h1>
          </div>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 text-sm transition-all ${
                pathname === item.href && !pathname.includes('/registros')
                  ? 'bg-[#e8e6d8] text-[#2c3e50] border-l-4 border-[#5dd3b3] font-medium'
                  : 'text-[#bdc3c7] hover:bg-[#34495e] hover:text-white'
              }`}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span>{item.label}</span>
            </Link>
          ))}
          
          <div className="mt-2">
            <button
              onClick={() => setRegistrosOpen(!registrosOpen)}
              className={`w-full flex items-center gap-2 px-4 py-3 text-sm transition-all ${
                pathname.includes('/registros') 
                  ? 'bg-[#e8e6d8] text-[#2c3e50] font-medium' 
                  : 'text-[#bdc3c7] hover:bg-[#34495e] hover:text-white'
              }`}
            >
              <History className="h-5 w-5 flex-shrink-0" />
              <span className="flex-1 text-left">Registros</span>
              {registrosOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
            
            {registrosOpen && (
              <div className="bg-black/10">
                {registroItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2 pl-12 pr-4 py-2.5 text-sm transition-all ${
                      pathname === item.href
                        ? 'bg-[#d8d6c8] text-[#2c3e50] border-l-4 border-[#5dd3b3] font-medium'
                        : 'text-[#bdc3c7] hover:bg-[#34495e] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
      </aside>
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 max-w-[1400px] mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
