"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { tasacionFormSchema, TasacionFormData, TasacionRegistro, Plantillas } from "@/lib/types";
import { 
  TIPOS_INMUEBLE, 
  ESTADOS_CONSERVACION, 
  SERVICIOS_INMUEBLE, 
  PROVINCIAS_ARGENTINA,
  PLANTILLA_TASACION_DEFAULT 
} from "@/lib/constants";
import { FileDown, Save, Plus, Trash2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState } from "react";

export function TasacionForm() {
  const { toast } = useToast();
  const [registros, setRegistros] = useLocalStorage<TasacionRegistro[]>('tasaciones', []);
  const [plantillas] = useLocalStorage<Plantillas>('plantillas', {
    tasacion: PLANTILLA_TASACION_DEFAULT,
    contrato: ''
  });
  const [serviciosSeleccionados, setServiciosSeleccionados] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    control,
    reset
  } = useForm<TasacionFormData>({
    resolver: zodResolver(tasacionFormSchema),
    defaultValues: {
      tipoTasacion: 'Urbana',
      construcciones: [{
        detalle: '',
        superficieCubierta: 0,
        valorReposicion: 0,
        anoConstruccion: new Date().getFullYear(),
        estadoConservacion: '2.0',
        valorConstruccion: 0,
      }],
      linderoNorte: { lindero: '', punto1: '', punto2: '', longitud: 0 },
      linderoSur: { lindero: '', punto1: '', punto2: '', longitud: 0 },
      linderoEste: { lindero: '', punto1: '', punto2: '', longitud: 0 },
      linderoOeste: { lindero: '', punto1: '', punto2: '', longitud: 0 },
      planoMensura: {
        confeccionadoPor: '',
        matricula: '',
        mesAnio: '',
        nroRegistroCatastro: '',
        fechaRegistroCatastro: '',
      },
      registroPropiedad: {
        nomenclaturaCatastral: '',
        padronRentas: '',
        dominioNro: '',
        asiento: '',
        fechaRegistro: '',
      },
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "construcciones"
  });

  const onSubmit = async (data: TasacionFormData) => {
    const nuevoRegistro: TasacionRegistro = {
      ...data,
      servicios: serviciosSeleccionados,
      id: Date.now().toString(),
      fecha: new Date().toISOString(),
    };

    setRegistros([nuevoRegistro, ...registros]);
    toast({
      title: "✅ Tasación guardada",
      description: "El registro ha sido guardado exitosamente",
    });
    reset();
    setServiciosSeleccionados([]);
  };

  const handleGenerarDocumento = async (data: TasacionFormData) => {
    try {
      toast({
        title: "📄 Generando documento...",
        description: "El informe se está generando",
      });
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "No se pudo generar el documento",
        variant: "destructive"
      });
    }
  };

  const toggleServicio = (servicio: string) => {
    setServiciosSeleccionados(prev =>
      prev.includes(servicio) ? prev.filter(s => s !== servicio) : [...prev, servicio]
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Generar Informe de Tasación</CardTitle>
          <CardDescription>Complete todos los campos para generar el informe detallado.</CardDescription>
        </CardHeader>
      </Card>

      <Accordion type="single" collapsible defaultValue="item-1" className="space-y-4">
        {/* 1. Datos Generales */}
        <AccordionItem value="item-1">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">1. Datos Generales</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Objetivo de la Tasación *</Label>
                    <Input {...register("objetivoTasacion")} placeholder="Venta" />
                  </div>
                  <div className="space-y-2">
                    <Label>Fecha de Tasación *</Label>
                    <Input type="date" {...register("fechaTasacion")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Tipo de Inmueble *</Label>
                    <Select onValueChange={(value) => setValue("tipoInmueble", value)}>
                      <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                      <SelectContent>
                        {TIPOS_INMUEBLE.map((tipo) => (
                          <SelectItem key={tipo} value={tipo}>{tipo}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Tipo de Tasación *</Label>
                    <div className="flex gap-4 pt-2">
                      <label className="flex items-center gap-2">
                        <input type="radio" {...register("tipoTasacion")} value="Urbana" defaultChecked />
                        <span>Urbana</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="radio" {...register("tipoTasacion")} value="Rural" />
                        <span>Rural</span>
                      </label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 2. Datos del Inmueble */}
        <AccordionItem value="item-2">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">2. Datos del Inmueble</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Dirección *</Label>
                    <Input {...register("direccion")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Distrito</Label>
                    <Input {...register("distrito")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Ciudad *</Label>
                    <Input {...register("ciudad")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Provincia *</Label>
                    <Select onValueChange={(value) => setValue("provincia", value)}>
                      <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                      <SelectContent>
                        {PROVINCIAS_ARGENTINA.map((prov) => (
                          <SelectItem key={prov} value={prov}>{prov}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Año de Construcción (Principal)</Label>
                    <Input type="number" {...register("anoConstruccionPrincipal")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Entre Calle 1</Label>
                    <Input {...register("entreCalle1")} />
                  </div>
                  <div className="space-y-2">
                    <Label>y Calle 2</Label>
                    <Input {...register("entreCalle2")} />
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 3. Datos del Solicitante */}
        <AccordionItem value="item-3">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">3. Datos del Solicitante</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nombre Completo *</Label>
                    <Input {...register("nombreSolicitante")} />
                  </div>
                  <div className="space-y-2">
                    <Label>CUIT *</Label>
                    <Input {...register("cuitSolicitante")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Domicilio *</Label>
                    <Input {...register("domicilioSolicitante")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Ciudad *</Label>
                    <Input {...register("ciudadSolicitante")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Provincia *</Label>
                    <Select onValueChange={(value) => setValue("provinciaSolicitante", value)}>
                      <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                      <SelectContent>
                        {PROVINCIAS_ARGENTINA.map((prov) => (
                          <SelectItem key={prov} value={prov}>{prov}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 4. Superficies y Valuación */}
        <AccordionItem value="item-4">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">4. Superficies y Valuación</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Superficie según Mensura (m²) *</Label>
                    <Input type="number" step="0.01" {...register("superficieMensura")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Superficie según Título (m²) *</Label>
                    <Input type="number" step="0.01" {...register("superficieTitulo")} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">Construcciones</h4>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => append({
                        detalle: '',
                        superficieCubierta: 0,
                        valorReposicion: 0,
                        anoConstruccion: new Date().getFullYear(),
                        estadoConservacion: '2.0',
                        valorConstruccion: 0,
                      })}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Agregar Construcción
                    </Button>
                  </div>

                  {fields.map((field, index) => (
                    <Card key={field.id} className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h5 className="font-medium">Construcción {index + 1}</h5>
                        {fields.length > 1 && (
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={() => remove(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label>Detalle *</Label>
                          <Input {...register(`construcciones.${index}.detalle`)} />
                        </div>
                        <div className="space-y-2">
                          <Label>Superficie Cubierta (m²) *</Label>
                          <Input type="number" step="0.01" {...register(`construcciones.${index}.superficieCubierta`)} />
                        </div>
                        <div className="space-y-2">
                          <Label>Valor Reposición a Nuevo (u$d/m²) *</Label>
                          <Input type="number" {...register(`construcciones.${index}.valorReposicion`)} />
                        </div>
                        <div className="space-y-2">
                          <Label>Año de Construcción *</Label>
                          <Input type="number" {...register(`construcciones.${index}.anoConstruccion`)} />
                        </div>
                        <div className="space-y-2">
                          <Label>Estado de Conservación *</Label>
                          <Select onValueChange={(value: any) => setValue(`construcciones.${index}.estadoConservacion`, value)}>
                            <SelectTrigger><SelectValue placeholder="2.0 - Buena" /></SelectTrigger>
                            <SelectContent>
                              {ESTADOS_CONSERVACION.map((estado) => (
                                <SelectItem key={estado.value} value={estado.value}>{estado.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Valor Construcción (u$d) *</Label>
                          <Input type="number" {...register(`construcciones.${index}.valorConstruccion`)} />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Valor m² Terreno (u$d) *</Label>
                    <Input type="number" {...register("valorM2Terreno")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Valor del Terreno (u$d) *</Label>
                    <Input type="number" {...register("valorTerreno")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Valor de Tasación Total (u$d) *</Label>
                    <Input type="number" {...register("valorTasacionTotal")} />
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 5. Límites y Linderos */}
        <AccordionItem value="item-5">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">5. Límites y Linderos</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                {['Norte', 'Sur', 'Este', 'Oeste'].map((direccion) => (
                  <div key={direccion}>
                    <h5 className="font-semibold mb-2">{direccion}</h5>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label>Lindero</Label>
                        <Input {...register(`lindero${direccion}.lindero` as any)} />
                      </div>
                      <div className="space-y-2">
                        <Label>Punto 1</Label>
                        <Input {...register(`lindero${direccion}.punto1` as any)} />
                      </div>
                      <div className="space-y-2">
                        <Label>Punto 2</Label>
                        <Input {...register(`lindero${direccion}.punto2` as any)} />
                      </div>
                      <div className="space-y-2">
                        <Label>Longitud (mts)</Label>
                        <Input type="number" step="0.01" {...register(`lindero${direccion}.longitud` as any)} />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 6. Inscripciones Registrales */}
        <AccordionItem value="item-6">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">6. Inscripciones Registrales</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-6 pt-4">
                <div>
                  <h5 className="font-semibold mb-3">Plano de Mensura</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Confeccionado por</Label>
                      <Input {...register("planoMensura.confeccionadoPor")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Matrícula</Label>
                      <Input {...register("planoMensura.matricula")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Mes y Año</Label>
                      <Input {...register("planoMensura.mesAnio")} placeholder="MM/AAAA" />
                    </div>
                    <div className="space-y-2">
                      <Label>Nº Registro Catastro</Label>
                      <Input {...register("planoMensura.nroRegistroCatastro")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Fecha Registro Catastro</Label>
                      <Input type="date" {...register("planoMensura.fechaRegistroCatastro")} />
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">Registro de Propiedad</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Nomenclatura Catastral</Label>
                      <Input {...register("registroPropiedad.nomenclaturaCatastral")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Padrón de Rentas</Label>
                      <Input {...register("registroPropiedad.padronRentas")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Dominio Nº</Label>
                      <Input {...register("registroPropiedad.dominioNro")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Asiento</Label>
                      <Input {...register("registroPropiedad.asiento")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Fecha de Registro</Label>
                      <Input type="date" {...register("registroPropiedad.fechaRegistro")} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 7. Descripción y Servicios */}
        <AccordionItem value="item-7">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">7. Descripción y Servicios</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Descripción de Mejoras</Label>
                  <Textarea {...register("descripcionMejoras")} rows={4} />
                </div>

                <div>
                  <Label className="mb-3 block">Servicios Disponibles</Label>
                  <p className="text-sm text-gray-600 mb-3">Seleccione todos los servicios con los que cuenta la propiedad.</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {SERVICIOS_INMUEBLE.map((servicio) => (
                      <div key={servicio} className="flex items-center space-x-2">
                        <Checkbox
                          id={servicio}
                          checked={serviciosSeleccionados.includes(servicio)}
                          onCheckedChange={() => toggleServicio(servicio)}
                        />
                        <Label htmlFor={servicio} className="cursor-pointer font-normal">
                          {servicio}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>
      </Accordion>

      <div className="flex flex-col sm:flex-row gap-3 sticky bottom-4 bg-[#f5f5f0] p-4 rounded-lg shadow-lg">
        <Button type="submit" className="flex-1">
          <Save className="mr-2 h-4 w-4" />
          Guardar Tasación
        </Button>
        <Button type="button" variant="outline" className="flex-1" onClick={handleSubmit(handleGenerarDocumento)}>
          <FileDown className="mr-2 h-4 w-4" />
          Generar Documento
        </Button>
      </div>
    </form>
  );
}
