"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { contratoFormSchema, ContratoFormData, ContratoRegistro, Plantillas } from "@/lib/types";
import { 
  ESTADOS_CIVIL, 
  MONEDAS, 
  INDICES_REAJUSTE, 
  PROVINCIAS_ARGENTINA,
  PLANTILLA_CONTRATO_DEFAULT 
} from "@/lib/constants";
import { FileDown, Save } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function ContratoForm() {
  const { toast } = useToast();
  const [registros, setRegistros] = useLocalStorage<ContratoRegistro[]>('contratos', []);
  const [plantillas] = useLocalStorage<Plantillas>('plantillas', {
    tasacion: '',
    contrato: PLANTILLA_CONTRATO_DEFAULT
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm<ContratoFormData>({
    resolver: zodResolver(contratoFormSchema),
    defaultValues: {
      moneda: 'ARS',
      duracionContrato: 24,
      reajusteMeses: 12,
      valorExpensas: 0,
    }
  });

  const onSubmit = async (data: ContratoFormData) => {
    const nuevoRegistro: ContratoRegistro = {
      ...data,
      id: Date.now().toString(),
      fecha: new Date().toISOString(),
    };

    setRegistros([nuevoRegistro, ...registros]);
    toast({
      title: "✅ Contrato guardado",
      description: "El registro ha sido guardado exitosamente",
    });
    reset();
  };

  const handleGenerarDocumento = async (data: ContratoFormData) => {
    try {
      toast({
        title: "📄 Generando documento...",
        description: "El contrato se está generando",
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Generar Contrato de Locación</CardTitle>
          <CardDescription>Complete los datos para generar un nuevo contrato.</CardDescription>
        </CardHeader>
      </Card>

      <Accordion type="single" collapsible defaultValue="item-1" className="space-y-4">
        {/* 1. Datos del Locador */}
        <AccordionItem value="item-1">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">1. Datos del Locador (Propietario)</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nombre Completo *</Label>
                    <Input {...register("nombreLocador")} />
                    {errors.nombreLocador && <p className="text-sm text-red-600">{errors.nombreLocador.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label>DNI *</Label>
                    <Input {...register("dniLocador")} />
                    {errors.dniLocador && <p className="text-sm text-red-600">{errors.dniLocador.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label>Nacionalidad *</Label>
                    <Input {...register("nacionalidadLocador")} defaultValue="Argentino/a" />
                  </div>
                  <div className="space-y-2">
                    <Label>Domicilio *</Label>
                    <Input {...register("domicilioLocador")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Ciudad *</Label>
                    <Input {...register("ciudadLocador")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Provincia *</Label>
                    <Select onValueChange={(value) => setValue("provinciaLocador", value)}>
                      <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                      <SelectContent>
                        {PROVINCIAS_ARGENTINA.map((prov) => (
                          <SelectItem key={prov} value={prov}>{prov}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Email *</Label>
                    <Input type="email" {...register("emailLocador")} />
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 2. Datos del Locatario */}
        <AccordionItem value="item-2">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">2. Datos del Locatario (Inquilino)</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nombre Completo *</Label>
                    <Input {...register("nombreLocatario")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Estado Civil *</Label>
                    <Select onValueChange={(value: any) => setValue("estadoCivil", value)}>
                      <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                      <SelectContent>
                        {ESTADOS_CIVIL.map((estado) => (
                          <SelectItem key={estado} value={estado}>{estado}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Nacionalidad *</Label>
                    <Input {...register("nacionalidadLocatario")} defaultValue="Argentino/a" />
                  </div>
                  <div className="space-y-2">
                    <Label>DNI *</Label>
                    <Input {...register("dniLocatario")} />
                  </div>
                  <div className="space-y-2">
                    <Label>CUIL/CUIT *</Label>
                    <Input {...register("cuilCuitLocatario")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Celular *</Label>
                    <Input {...register("celularLocatario")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Domicilio Especial para Notificaciones *</Label>
                    <Input {...register("domicilioLocatario")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Email *</Label>
                    <Input type="email" {...register("emailLocatario")} />
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 3. Datos del Inmueble */}
        <AccordionItem value="item-3">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">3. Datos del Inmueble</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Ubicación / Dirección *</Label>
                    <Input {...register("ubicacionInmueble")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Ciudad *</Label>
                    <Input {...register("ciudadInmueble")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Provincia *</Label>
                    <Select onValueChange={(value) => setValue("provinciaInmueble", value)}>
                      <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                      <SelectContent>
                        {PROVINCIAS_ARGENTINA.map((prov) => (
                          <SelectItem key={prov} value={prov}>{prov}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Unidad Funcional (Opcional)</Label>
                    <Input {...register("unidadFuncional")} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Descripción del Inmueble *</Label>
                    <Textarea {...register("descripcionInmueble")} rows={3} />
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 4. Condiciones del Contrato */}
        <AccordionItem value="item-4">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">4. Condiciones del Contrato</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Duración del Contrato (meses) *</Label>
                    <Input type="number" {...register("duracionContrato")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Fecha de Inicio *</Label>
                    <Input type="date" {...register("fechaInicio")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Fecha de Fin *</Label>
                    <Input type="date" {...register("fechaFin")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Moneda *</Label>
                    <Select onValueChange={(value: any) => setValue("moneda", value)} defaultValue="ARS">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {MONEDAS.map((m) => (
                          <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Alquiler Mensual *</Label>
                    <Input type="number" {...register("alquilerMensual")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Valor Expensas</Label>
                    <Input type="number" {...register("valorExpensas")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Reajuste (meses) *</Label>
                    <Input type="number" {...register("reajusteMeses")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Índice de Reajuste *</Label>
                    <Select onValueChange={(value) => setValue("indiceReajuste", value)}>
                      <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                      <SelectContent>
                        {INDICES_REAJUSTE.map((idx) => (
                          <SelectItem key={idx} value={idx}>{idx}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Fecha de Firma *</Label>
                    <Input type="date" {...register("fechaFirma")} />
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 5. Datos de la Inmobiliaria */}
        <AccordionItem value="item-5">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">5. Datos de la Inmobiliaria (Automático)</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Nombre de la Inmobiliaria *</Label>
                  <Input {...register("nombreInmobiliaria")} placeholder="Tu Inmobiliaria" />
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 6. IDs de Servicios */}
        <AccordionItem value="item-6">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">6. IDs de Servicios y Tasas (Opcional)</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>ID Servicio de Energía (NIC)</Label>
                    <Input {...register("idServicioEnergia")} />
                  </div>
                  <div className="space-y-2">
                    <Label>ID Servicio de Gas (CTA)</Label>
                    <Input {...register("idServicioGas")} />
                  </div>
                  <div className="space-y-2">
                    <Label>ID Servicio de Agua (Cta)</Label>
                    <Input {...register("idServicioAgua")} />
                  </div>
                  <div className="space-y-2">
                    <Label>ID Impuesto Municipal (Padrón)</Label>
                    <Input {...register("idImpuestoMunicipal")} />
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 7. Garantes */}
        <AccordionItem value="item-7">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">7. Garantes</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-6 pt-4">
                <div>
                  <h4 className="font-semibold mb-3">Garante 1 (Obligatorio)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Nombre Completo *</Label>
                      <Input {...register("garante1.nombreCompleto")} />
                    </div>
                    <div className="space-y-2">
                      <Label>DNI *</Label>
                      <Input {...register("garante1.dni")} />
                    </div>
                    <div className="space-y-2">
                      <Label>CUIL/CUIT *</Label>
                      <Input {...register("garante1.cuilCuit")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Celular *</Label>
                      <Input {...register("garante1.celular")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Domicilio *</Label>
                      <Input {...register("garante1.domicilio")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Email *</Label>
                      <Input type="email" {...register("garante1.email")} />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Garante 2 (Opcional)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Nombre Completo</Label>
                      <Input {...register("garante2.nombreCompleto")} />
                    </div>
                    <div className="space-y-2">
                      <Label>DNI</Label>
                      <Input {...register("garante2.dni")} />
                    </div>
                    <div className="space-y-2">
                      <Label>CUIL/CUIT</Label>
                      <Input {...register("garante2.cuilCuit")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Celular</Label>
                      <Input {...register("garante2.celular")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Domicilio</Label>
                      <Input {...register("garante2.domicilio")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input type="email" {...register("garante2.email")} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* 8. Jurisdicción */}
        <AccordionItem value="item-8">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <CardTitle className="text-base">8. Jurisdicción</CardTitle>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Ciudad de Jurisdicción *</Label>
                    <Input {...register("ciudadJurisdiccion")} />
                  </div>
                  <div className="space-y-2">
                    <Label>Provincia de Jurisdicción *</Label>
                    <Select onValueChange={(value) => setValue("provinciaJurisdiccion", value)}>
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
      </Accordion>

      <div className="flex flex-col sm:flex-row gap-3 sticky bottom-4 bg-[#f5f5f0] p-4 rounded-lg shadow-lg">
        <Button type="submit" className="flex-1">
          <Save className="mr-2 h-4 w-4" />
          Guardar Contrato
        </Button>
        <Button type="button" variant="outline" className="flex-1" onClick={handleSubmit(handleGenerarDocumento)}>
          <FileDown className="mr-2 h-4 w-4" />
          Generar Documento
        </Button>
      </div>
    </form>
  );
}
