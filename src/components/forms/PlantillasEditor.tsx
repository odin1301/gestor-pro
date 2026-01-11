"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Plantillas } from "@/lib/types";
import { 
  PLANTILLA_TASACION_DEFAULT, 
  PLANTILLA_CONTRATO_DEFAULT,
  PLACEHOLDERS_TASACION,
  PLACEHOLDERS_CONTRATO 
} from "@/lib/constants";
import { Save, RotateCcw, Copy } from "lucide-react";

export function PlantillasEditor() {
  const { toast } = useToast();
  const [plantillas, setPlantillas] = useLocalStorage<Plantillas>('plantillas', {
    tasacion: PLANTILLA_TASACION_DEFAULT,
    contrato: PLANTILLA_CONTRATO_DEFAULT
  });

  const [plantillaTasacion, setPlantillaTasacion] = useState(plantillas.tasacion);
  const [plantillaContrato, setPlantillaContrato] = useState(plantillas.contrato);

  const handleGuardar = () => {
    setPlantillas({
      tasacion: plantillaTasacion,
      contrato: plantillaContrato
    });

    toast({
      title: "✅ Plantillas guardadas",
      description: "Los cambios han sido guardados exitosamente",
    });
  };

  const handleRestaurarTasacion = () => {
    setPlantillaTasacion(PLANTILLA_TASACION_DEFAULT);
    toast({
      title: "🔄 Plantilla restaurada",
      description: "Se ha restaurado la plantilla de tasación por defecto",
    });
  };

  const handleRestaurarContrato = () => {
    setPlantillaContrato(PLANTILLA_CONTRATO_DEFAULT);
    toast({
      title: "🔄 Plantilla restaurada",
      description: "Se ha restaurado la plantilla de contrato por defecto",
    });
  };

  const copiarPlaceholder = (placeholder: string) => {
    navigator.clipboard.writeText(placeholder);
    toast({
      title: "📋 Copiado",
      description: `${placeholder} copiado al portapapeles`,
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Editor de Plantillas</CardTitle>
          <CardDescription>
            Personaliza las plantillas de documentos. Usa los placeholders para insertar datos dinámicos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="tasacion" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="tasacion">Tasación</TabsTrigger>
              <TabsTrigger value="contrato">Contrato</TabsTrigger>
            </TabsList>

            <TabsContent value="tasacion" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Placeholders disponibles</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {PLACEHOLDERS_TASACION.map(({ key }) => (
                      <Button
                        key={key}
                        variant="outline"
                        size="sm"
                        className="justify-start text-xs h-auto py-2"
                        onClick={() => copiarPlaceholder(key)}
                      >
                        <Copy className="mr-1 h-3 w-3" />
                        {key}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Textarea
                value={plantillaTasacion}
                onChange={(e) => setPlantillaTasacion(e.target.value)}
                rows={20}
                className="font-mono text-sm"
                placeholder="Ingrese la plantilla de tasación..."
              />

              <div className="flex gap-2">
                <Button onClick={handleGuardar} className="flex-1">
                  <Save className="mr-2 h-4 w-4" />
                  Guardar Cambios
                </Button>
                <Button 
                  onClick={handleRestaurarTasacion} 
                  variant="outline"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Restaurar por Defecto
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="contrato" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Placeholders disponibles</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {PLACEHOLDERS_CONTRATO.map(({ key }) => (
                      <Button
                        key={key}
                        variant="outline"
                        size="sm"
                        className="justify-start text-xs h-auto py-2"
                        onClick={() => copiarPlaceholder(key)}
                      >
                        <Copy className="mr-1 h-3 w-3" />
                        {key}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Textarea
                value={plantillaContrato}
                onChange={(e) => setPlantillaContrato(e.target.value)}
                rows={20}
                className="font-mono text-sm"
                placeholder="Ingrese la plantilla de contrato..."
              />

              <div className="flex gap-2">
                <Button onClick={handleGuardar} className="flex-1">
                  <Save className="mr-2 h-4 w-4" />
                  Guardar Cambios
                </Button>
                <Button 
                  onClick={handleRestaurarContrato} 
                  variant="outline"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Restaurar por Defecto
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
