"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useToast } from "@/hooks/use-toast";
import { ContratoRegistro, Plantillas } from "@/lib/types";
import { generateContratoDocx } from "@/lib/docx-generator";
import { PLANTILLA_CONTRATO_DEFAULT } from "@/lib/constants";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Search, Trash2, FileDown, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ContratosRegistrosPage() {
  const { toast } = useToast();
  const [registros, setRegistros] = useLocalStorage<ContratoRegistro[]>('contratos', []);
  const [plantillas] = useLocalStorage<Plantillas>('plantillas', {
    tasacion: '',
    contrato: PLANTILLA_CONTRATO_DEFAULT
  });
  const [busqueda, setBusqueda] = useState("");

  const registrosFiltrados = registros.filter(
    (reg) =>
      reg.nombreLocador.toLowerCase().includes(busqueda.toLowerCase()) ||
      reg.nombreLocatario.toLowerCase().includes(busqueda.toLowerCase()) ||
      reg.direccionInmueble.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleEliminar = (id: string) => {
    setRegistros(registros.filter((reg) => reg.id !== id));
    toast({
      title: "🗑️ Registro eliminado",
      description: "El contrato ha sido eliminado",
    });
  };

  const handleDescargar = async (registro: ContratoRegistro) => {
    try {
      await generateContratoDocx(registro, plantillas.contrato);
      toast({
        title: "📄 Documento descargado",
        description: "El contrato ha sido generado",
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
          <CardTitle>Registro de Contratos</CardTitle>
          <CardDescription>
            {registros.length} contratos guardados
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por locador, locatario o dirección..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="max-w-md"
            />
          </div>

          {registrosFiltrados.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              {busqueda ? "No se encontraron resultados" : "No hay contratos registrados"}
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Locador</TableHead>
                    <TableHead>Locatario</TableHead>
                    <TableHead>Dirección</TableHead>
                    <TableHead className="text-right">Monto</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {registrosFiltrados.map((registro) => (
                    <TableRow key={registro.id}>
                      <TableCell>
                        {format(new Date(registro.fecha), "dd/MM/yyyy", { locale: es })}
                      </TableCell>
                      <TableCell className="font-medium">
                        {registro.nombreLocador}
                        <div className="text-sm text-muted-foreground">
                          DNI: {registro.dniLocador}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {registro.nombreLocatario}
                        <div className="text-sm text-muted-foreground">
                          DNI: {registro.dniLocatario}
                        </div>
                      </TableCell>
                      <TableCell>{registro.direccionInmueble}</TableCell>
                      <TableCell className="text-right font-semibold">
                        <Badge variant="secondary">
                          {registro.moneda} ${registro.montoAlquiler.toLocaleString('es-AR')}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Detalle de Contrato</DialogTitle>
                                <DialogDescription>
                                  {registro.nombreLocatario} - {format(new Date(registro.fecha), "dd/MM/yyyy", { locale: es })}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <h3 className="font-semibold mb-2">Locador (Propietario)</h3>
                                  <p>Nombre: {registro.nombreLocador}</p>
                                  <p>DNI: {registro.dniLocador}</p>
                                  <p>Domicilio: {registro.domicilioLocador}</p>
                                </div>
                                <div>
                                  <h3 className="font-semibold mb-2">Locatario (Inquilino)</h3>
                                  <p>Nombre: {registro.nombreLocatario}</p>
                                  <p>DNI: {registro.dniLocatario}</p>
                                  <p>Domicilio: {registro.domicilioLocatario}</p>
                                </div>
                                <div>
                                  <h3 className="font-semibold mb-2">Inmueble</h3>
                                  <p>Dirección: {registro.direccionInmueble}</p>
                                  <p className="text-sm text-muted-foreground mt-1">{registro.descripcionInmueble}</p>
                                </div>
                                <div>
                                  <h3 className="font-semibold mb-2">Condiciones</h3>
                                  <p>Monto: {registro.moneda} ${registro.montoAlquiler.toLocaleString('es-AR')}</p>
                                  <p>Vencimiento: Día {registro.diaVencimiento}</p>
                                  <p>Duración: {registro.duracionMeses} meses</p>
                                  <p>Inicio: {format(new Date(registro.fechaInicio), "dd/MM/yyyy", { locale: es })}</p>
                                  <p>Garantía: {registro.tipoGarantia}</p>
                                  {registro.montoDeposito > 0 && (
                                    <p>Depósito: ${registro.montoDeposito.toLocaleString('es-AR')}</p>
                                  )}
                                </div>
                                {registro.serviciosIncluidos && registro.serviciosIncluidos.length > 0 && (
                                  <div>
                                    <h3 className="font-semibold mb-2">Servicios Incluidos</h3>
                                    <p>{registro.serviciosIncluidos.join(', ')}</p>
                                  </div>
                                )}
                                {registro.clausulasAdicionales && (
                                  <div>
                                    <h3 className="font-semibold mb-2">Cláusulas Adicionales</h3>
                                    <p className="text-sm text-muted-foreground">{registro.clausulasAdicionales}</p>
                                  </div>
                                )}
                              </div>
                            </DialogContent>
                          </Dialog>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDescargar(registro)}
                          >
                            <FileDown className="h-4 w-4" />
                          </Button>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>¿Eliminar registro?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Esta acción no se puede deshacer. Se eliminará permanentemente
                                  el contrato de {registro.nombreLocatario}.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleEliminar(registro.id)}>
                                  Eliminar
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
