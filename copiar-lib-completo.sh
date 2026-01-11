#!/bin/bash

echo "📚 Creando archivos de src/lib/..."

# src/lib/types.ts
cat > src/lib/types.ts << 'ENDTYPES'
import { z } from 'zod';

export const tasacionFormSchema = z.object({
  nombreCliente: z.string().min(1, 'El nombre del cliente es requerido'),
  dniCliente: z.string().min(1, 'El DNI es requerido'),
  direccionInmueble: z.string().min(1, 'La dirección es requerida'),
  superficieTerreno: z.coerce.number().positive('Debe ser un número positivo'),
  superficieConstruida: z.coerce.number().positive('Debe ser un número positivo'),
  tipoInmueble: z.string().min(1, 'Seleccione un tipo'),
  dormitorios: z.coerce.number().min(0),
  banos: z.coerce.number().min(0),
  cocheras: z.coerce.number().min(0),
  valorTerreno: z.coerce.number().positive('Debe ser un número positivo'),
  valorConstruccion: z.coerce.number().positive('Debe ser un número positivo'),
  anoConstruccion: z.coerce.number().optional(),
  estadoConservacion: z.enum(['Muy Malo', 'Malo', 'Regular', 'Bueno', 'Muy Bueno', 'Excelente']).optional(),
  observaciones: z.string().optional(),
});

export type TasacionFormData = z.infer<typeof tasacionFormSchema>;

export interface TasacionRegistro extends TasacionFormData {
  id: string;
  fecha: string;
  valorTotal: number;
}

export const contratoFormSchema = z.object({
  nombreLocador: z.string().min(1, 'El nombre del locador es requerido'),
  dniLocador: z.string().min(1, 'El DNI es requerido'),
  domicilioLocador: z.string().min(1, 'El domicilio es requerido'),
  nombreLocatario: z.string().min(1, 'El nombre del locatario es requerido'),
  dniLocatario: z.string().min(1, 'El DNI es requerido'),
  domicilioLocatario: z.string().min(1, 'El domicilio es requerido'),
  direccionInmueble: z.string().min(1, 'La dirección es requerida'),
  descripcionInmueble: z.string().min(1, 'La descripción es requerida'),
  montoAlquiler: z.coerce.number().positive('Debe ser un número positivo'),
  moneda: z.enum(['ARS', 'USD']),
  diaVencimiento: z.coerce.number().min(1).max(31),
  duracionMeses: z.coerce.number().positive('La duración debe ser positiva'),
  fechaInicio: z.string().min(1, 'La fecha de inicio es requerida'),
  tipoGarantia: z.string().min(1, 'Seleccione un tipo de garantía'),
  montoDeposito: z.coerce.number().min(0),
  serviciosIncluidos: z.array(z.string()).optional(),
  clausulasAdicionales: z.string().optional(),
});

export type ContratoFormData = z.infer<typeof contratoFormSchema>;

export interface ContratoRegistro extends ContratoFormData {
  id: string;
  fecha: string;
}

export interface Plantillas {
  tasacion: string;
  contrato: string;
}

export type EstadoConservacion = 'Muy Malo' | 'Malo' | 'Regular' | 'Bueno' | 'Muy Bueno' | 'Excelente';

export interface DepreciacionData {
  coeficiente: number;
  valorDepreciado: number;
  porcentajeDepreciacion: number;
}
ENDTYPES

echo "✓ types.ts creado"

# src/lib/constants.ts
cat > src/lib/constants.ts << 'ENDCONST'
export const PLANTILLA_TASACION_DEFAULT = `INFORME DE TASACIÓN

Fecha: {FECHA}
Tasador: [Nombre del Tasador]

DATOS DEL SOLICITANTE
Nombre: {NOMBRE_CLIENTE}
DNI: {DNI_CLIENTE}

IDENTIFICACIÓN DEL INMUEBLE
Dirección: {DIRECCION_INMUEBLE}
Tipo: {TIPO_INMUEBLE}
Superficie del Terreno: {SUPERFICIE_TERRENO} m²
Superficie Construida: {SUPERFICIE_CONSTRUIDA} m²

CARACTERÍSTICAS
Dormitorios: {DORMITORIOS}
Baños: {BANOS}
Cocheras: {COCHERAS}

VALUACIÓN
Valor del Terreno: $ {VALOR_TERRENO}
Valor de la Construcción: $ {VALOR_CONSTRUCCION}
Valor Total Estimado: $ {VALOR_TOTAL}

OBSERVACIONES
{OBSERVACIONES}

_______________________
Firma y Sello del Tasador`;

export const PLANTILLA_CONTRATO_DEFAULT = `CONTRATO DE ALQUILER

En la ciudad de __________, a los _____ días del mes de __________ de 20____, entre:

LOCADOR (PROPIETARIO)
Nombre: {NOMBRE_LOCADOR}
DNI: {DNI_LOCADOR}
Domicilio: {DOMICILIO_LOCADOR}

LOCATARIO (INQUILINO)
Nombre: {NOMBRE_LOCATARIO}
DNI: {DNI_LOCATARIO}
Domicilio: {DOMICILIO_LOCATARIO}

PRIMERA: OBJETO
El LOCADOR da en alquiler al LOCATARIO el inmueble ubicado en {DIRECCION_INMUEBLE}, con las siguientes características: {DESCRIPCION_INMUEBLE}.

SEGUNDA: PLAZO
El presente contrato tendrá una duración de {DURACION_MESES} meses, comenzando el día {FECHA_INICIO}.

TERCERA: PRECIO
El precio del alquiler se fija en {MONEDA} {MONTO_ALQUILER} mensuales, pagaderos hasta el día {DIA_VENCIMIENTO} de cada mes.

CUARTA: GARANTÍA
El LOCATARIO constituye como garantía: {TIPO_GARANTIA}.
Se deja constancia de un depósito en garantía de {MONEDA} {MONTO_DEPOSITO}.

QUINTA: SERVICIOS
Servicios incluidos: {SERVICIOS_INCLUIDOS}

SEXTA: CLÁUSULAS ADICIONALES
{CLAUSULAS_ADICIONALES}

En prueba de conformidad se firman dos ejemplares de un mismo tenor y a un solo efecto.

_______________________          _______________________
Firma LOCADOR                    Firma LOCATARIO`;

export const PLACEHOLDERS_TASACION = [
  { key: '{FECHA}', description: 'Fecha actual' },
  { key: '{NOMBRE_CLIENTE}', description: 'Nombre del cliente' },
  { key: '{DNI_CLIENTE}', description: 'DNI del cliente' },
  { key: '{DIRECCION_INMUEBLE}', description: 'Dirección del inmueble' },
  { key: '{TIPO_INMUEBLE}', description: 'Tipo de inmueble' },
  { key: '{SUPERFICIE_TERRENO}', description: 'Superficie del terreno' },
  { key: '{SUPERFICIE_CONSTRUIDA}', description: 'Superficie construida' },
  { key: '{DORMITORIOS}', description: 'Cantidad de dormitorios' },
  { key: '{BANOS}', description: 'Cantidad de baños' },
  { key: '{COCHERAS}', description: 'Cantidad de cocheras' },
  { key: '{VALOR_TERRENO}', description: 'Valor del terreno' },
  { key: '{VALOR_CONSTRUCCION}', description: 'Valor de la construcción' },
  { key: '{VALOR_TOTAL}', description: 'Valor total' },
  { key: '{OBSERVACIONES}', description: 'Observaciones adicionales' },
];

export const PLACEHOLDERS_CONTRATO = [
  { key: '{NOMBRE_LOCADOR}', description: 'Nombre del locador' },
  { key: '{DNI_LOCADOR}', description: 'DNI del locador' },
  { key: '{DOMICILIO_LOCADOR}', description: 'Domicilio del locador' },
  { key: '{NOMBRE_LOCATARIO}', description: 'Nombre del locatario' },
  { key: '{DNI_LOCATARIO}', description: 'DNI del locatario' },
  { key: '{DOMICILIO_LOCATARIO}', description: 'Domicilio del locatario' },
  { key: '{DIRECCION_INMUEBLE}', description: 'Dirección del inmueble' },
  { key: '{DESCRIPCION_INMUEBLE}', description: 'Descripción del inmueble' },
  { key: '{DURACION_MESES}', description: 'Duración en meses' },
  { key: '{FECHA_INICIO}', description: 'Fecha de inicio' },
  { key: '{MONEDA}', description: 'Moneda (ARS/USD)' },
  { key: '{MONTO_ALQUILER}', description: 'Monto del alquiler' },
  { key: '{DIA_VENCIMIENTO}', description: 'Día de vencimiento' },
  { key: '{TIPO_GARANTIA}', description: 'Tipo de garantía' },
  { key: '{MONTO_DEPOSITO}', description: 'Monto del depósito' },
  { key: '{SERVICIOS_INCLUIDOS}', description: 'Servicios incluidos' },
  { key: '{CLAUSULAS_ADICIONALES}', description: 'Cláusulas adicionales' },
];

export const TIPOS_INMUEBLE = [
  'Casa', 'Departamento', 'PH', 'Local Comercial', 'Oficina', 'Terreno', 'Galpón', 'Otro'
];

export const TIPOS_GARANTIA = [
  'Depósito en efectivo', 'Título de propiedad', 'Aval bancario', 'Seguro de caución', 'Garantía propietaria', 'Sin garantía'
];

export const MONEDAS = [
  { value: 'ARS', label: 'Pesos Argentinos (ARS)' },
  { value: 'USD', label: 'Dólares (USD)' }
];

export const SERVICIOS_COMUNES = [
  'Agua', 'Gas', 'Luz', 'Internet', 'Cable', 'Expensas', 'ABL', 'Seguro'
];
ENDCONST

echo "✓ constants.ts creado"

# src/lib/ross-heidecke.ts
cat > src/lib/ross-heidecke.ts << 'ENDROSS'
import { EstadoConservacion, DepreciacionData } from './types';

const TABLA_ROSS_HEIDECKE: Record<EstadoConservacion, (edad: number) => number> = {
  'Muy Malo': (edad) => {
    if (edad <= 10) return 0.30;
    if (edad <= 20) return 0.20;
    if (edad <= 30) return 0.15;
    if (edad <= 40) return 0.10;
    return 0.05;
  },
  'Malo': (edad) => {
    if (edad <= 10) return 0.45;
    if (edad <= 20) return 0.35;
    if (edad <= 30) return 0.25;
    if (edad <= 40) return 0.20;
    return 0.15;
  },
  'Regular': (edad) => {
    if (edad <= 10) return 0.60;
    if (edad <= 20) return 0.50;
    if (edad <= 30) return 0.40;
    if (edad <= 40) return 0.30;
    return 0.25;
  },
  'Bueno': (edad) => {
    if (edad <= 10) return 0.75;
    if (edad <= 20) return 0.65;
    if (edad <= 30) return 0.55;
    if (edad <= 40) return 0.45;
    return 0.35;
  },
  'Muy Bueno': (edad) => {
    if (edad <= 10) return 0.90;
    if (edad <= 20) return 0.80;
    if (edad <= 30) return 0.70;
    if (edad <= 40) return 0.60;
    return 0.50;
  },
  'Excelente': (edad) => {
    if (edad <= 10) return 0.98;
    if (edad <= 20) return 0.92;
    if (edad <= 30) return 0.85;
    if (edad <= 40) return 0.75;
    return 0.65;
  },
};

export function calcularDepreciacion(
  valorConstruccion: number,
  anoConstruccion: number,
  estadoConservacion: EstadoConservacion
): DepreciacionData {
  const anoActual = new Date().getFullYear();
  const edad = anoActual - anoConstruccion;
  
  if (edad < 0) {
    return {
      coeficiente: 1,
      valorDepreciado: valorConstruccion,
      porcentajeDepreciacion: 0
    };
  }
  
  const coeficiente = TABLA_ROSS_HEIDECKE[estadoConservacion](edad);
  const valorDepreciado = valorConstruccion * coeficiente;
  const porcentajeDepreciacion = ((1 - coeficiente) * 100);
  
  return {
    coeficiente,
    valorDepreciado: Math.round(valorDepreciado),
    porcentajeDepreciacion: Math.round(porcentajeDepreciacion * 100) / 100
  };
}

export function getEdadInmueble(anoConstruccion: number): number {
  const anoActual = new Date().getFullYear();
  return Math.max(0, anoActual - anoConstruccion);
}
ENDROSS

echo "✓ ross-heidecke.ts creado"

echo "✅ Archivos src/lib completados (3/4)"
echo "   Falta: docx-generator.ts (se creará en el siguiente script)"
