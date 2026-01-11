"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useToast } from "@/hooks/use-toast";
import { TasacionRegistro, Plantillas } from "@/lib/types";
import { generateTasacionDocx } from "@/lib/docx-generator";
import { PLANTILLA_TASACION_DEFAULT } from "@/lib/constants";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Search, Trash2, FileDown } from "lucide-react";

export default function TasacionesRegistrosPage() {
  const { toast } = useToast();
  const [registros, setRegistros] = useLocalStorage<TasacionRegistro[]>('tasaciones', []);
  const [plantillas] = useLocalStorage<Plantillas>('plantillas', {
    tasacion: PLANTILLA_TASACION_DEFAULT,
    contrato: ''
  });
  const [busqueda, setBusqueda] = useState("");

  const registrosFiltrados = registros.filter(
    (reg) =>
      reg.nombreCliente.toLowerCase().includes(busqueda.toLowerCase()) ||
      reg.direccionInmueble.toLowerCase().includes(busqueda.toLowerCase()) ||
      reg.dniCliente.includes(busqueda)
  );

  const handleEliminar = (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta tasación?')) {
      setRegistros(registros.filter((reg) => reg.id !== id));
      toast({
        title: "🗑️ Registro eliminado",
        description: "La tasación ha sido eliminada",
      });
    }
  };

  const handleDescargar = async (registro: TasacionRegistro) => {
    try {
      await generateTasacionDocx(registro, plantillas.tasacion, registro.valorTotal);
      toast({
        title: "📄 Documento descargado",
        description: "El informe ha sido generado",
      });
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "No se pudo generar el documento",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Registro de Tasaciones</CardTitle>
          <CardDescription>
            {registros.length} tasaciones guardadas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por cliente, dirección o DNI..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="max-w-md"
            />
          </div>

          {registrosFiltrados.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              {busqueda ? "No se encontraron resultados" : "No hay tasaciones registradas"}
            </div>
          ) : (
            <div className="space-y-4">
              {registrosFiltrados.map((registro) => (
                <Card key={registro.id}>
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div>
                          <p className="font-semibold text-lg">{registro.nombreCliente}</p>
                          <p className="text-sm text-muted-foreground">DNI: {registro.dniCliente}</p>
                        </div>
                        <div>
                          <p className="text-sm"><strong>Dirección:</strong> {registro.direccionInmueble}</p>
                          <p className="text-sm"><strong>Tipo:</strong> {registro.tipoInmueble}</p>
                          <p className="text-sm"><strong>Superficie:</strong> {registro.superficieTerreno} m² terreno, {registro.superficieConstruida} m² construida</p>
                        </div>
                        <div>
                          <p className="text-lg font-bold text-primary">
                            Valor Total: ${registro.valorTotal.toLocaleString('es-AR')}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(registro.fecha), "dd/MM/yyyy HH:mm", { locale: es })}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDescargar(registro)}
                        >
                          <FileDown className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleEliminar(registro.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
