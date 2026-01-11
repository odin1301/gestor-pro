import { z } from 'zod';

// ==================== ESQUEMAS DE TASACIÓN ====================
export const construccionSchema = z.object({
  detalle: z.string().min(1, 'El detalle es requerido'),
  superficieCubierta: z.coerce.number().positive(),
  valorReposicion: z.coerce.number().positive(),
  anoConstruccion: z.coerce.number().min(1800),
  estadoConservacion: z.enum(['1.0', '1.5', '2.0', '2.5', '3.0', '3.5', '4.0', '4.5', '5.0']),
  valorConstruccion: z.coerce.number().positive(),
});

export const linderoSchema = z.object({
  lindero: z.string(),
  punto1: z.string(),
  punto2: z.string(),
  longitud: z.coerce.number(),
});

export const tasacionFormSchema = z.object({
  // Datos Generales
  objetivoTasacion: z.string().min(1),
  fechaTasacion: z.string().min(1),
  tipoInmueble: z.string().min(1),
  tipoTasacion: z.enum(['Urbana', 'Rural']),
  
  // Datos del Inmueble
  direccion: z.string().min(1),
  distrito: z.string(),
  ciudad: z.string().min(1),
  provincia: z.string().min(1),
  anoConstruccionPrincipal: z.coerce.number().optional(),
  entreCalle1: z.string(),
  entreCalle2: z.string(),
  
  // Datos del Solicitante
  nombreSolicitante: z.string().min(1),
  cuitSolicitante: z.string().min(1),
  domicilioSolicitante: z.string().min(1),
  ciudadSolicitante: z.string().min(1),
  provinciaSolicitante: z.string().min(1),
  
  // Superficies y Valuación
  superficieMensura: z.coerce.number().positive(),
  superficieTitulo: z.coerce.number().positive(),
  construcciones: z.array(construccionSchema),
  valorM2Terreno: z.coerce.number().positive(),
  valorTerreno: z.coerce.number().positive(),
  valorTasacionTotal: z.coerce.number().positive(),
  
  // Límites y Linderos
  linderoNorte: linderoSchema,
  linderoSur: linderoSchema,
  linderoEste: linderoSchema,
  linderoOeste: linderoSchema,
  
  // Inscripciones Registrales
  planoMensura: z.object({
    confeccionadoPor: z.string(),
    matricula: z.string(),
    mesAnio: z.string(),
    nroRegistroCatastro: z.string(),
    fechaRegistroCatastro: z.string(),
  }),
  registroPropiedad: z.object({
    nomenclaturaCatastral: z.string(),
    padronRentas: z.string(),
    dominioNro: z.string(),
    asiento: z.string(),
    fechaRegistro: z.string(),
  }),
  
  // Descripción y Servicios
  descripcionMejoras: z.string(),
  servicios: z.array(z.string()),
});

export type TasacionFormData = z.infer<typeof tasacionFormSchema>;
export type Construccion = z.infer<typeof construccionSchema>;
export type Lindero = z.infer<typeof linderoSchema>;

export interface TasacionRegistro extends TasacionFormData {
  id: string;
  fecha: string;
}

// ==================== ESQUEMAS DE CONTRATO ====================
export const garanteSchema = z.object({
  nombreCompleto: z.string().min(1),
  dni: z.string().min(1),
  cuilCuit: z.string().min(1),
  celular: z.string().min(1),
  domicilio: z.string().min(1),
  email: z.string().email(),
});

export const contratoFormSchema = z.object({
  // Locador
  nombreLocador: z.string().min(1),
  dniLocador: z.string().min(1),
  nacionalidadLocador: z.string().min(1),
  domicilioLocador: z.string().min(1),
  ciudadLocador: z.string().min(1),
  provinciaLocador: z.string().min(1),
  emailLocador: z.string().email(),
  
  // Locatario
  nombreLocatario: z.string().min(1),
  estadoCivil: z.enum(['Soltero/a', 'Casado/a', 'Divorciado/a', 'Viudo/a']),
  nacionalidadLocatario: z.string().min(1),
  dniLocatario: z.string().min(1),
  cuilCuitLocatario: z.string().min(1),
  celularLocatario: z.string().min(1),
  domicilioLocatario: z.string().min(1),
  emailLocatario: z.string().email(),
  
  // Inmueble
  ubicacionInmueble: z.string().min(1),
  ciudadInmueble: z.string().min(1),
  provinciaInmueble: z.string().min(1),
  unidadFuncional: z.string().optional(),
  descripcionInmueble: z.string().min(1),
  
  // Condiciones
  duracionContrato: z.coerce.number().positive(),
  fechaInicio: z.string().min(1),
  fechaFin: z.string().min(1),
  moneda: z.enum(['ARS', 'USD']),
  alquilerMensual: z.coerce.number().positive(),
  valorExpensas: z.coerce.number().min(0),
  reajusteMeses: z.coerce.number().positive(),
  indiceReajuste: z.string().min(1),
  fechaFirma: z.string().min(1),
  
  // Inmobiliaria
  nombreInmobiliaria: z.string().min(1),
  
  // IDs Servicios
  idServicioEnergia: z.string().optional(),
  idServicioGas: z.string().optional(),
  idServicioAgua: z.string().optional(),
  idImpuestoMunicipal: z.string().optional(),
  
  // Garantes
  garante1: garanteSchema,
  garante2: garanteSchema.optional(),
  
  // Jurisdicción
  ciudadJurisdiccion: z.string().min(1),
  provinciaJurisdiccion: z.string().min(1),
});

export type ContratoFormData = z.infer<typeof contratoFormSchema>;
export type Garante = z.infer<typeof garanteSchema>;

export interface ContratoRegistro extends ContratoFormData {
  id: string;
  fecha: string;
}

// ==================== PLANTILLAS ====================
export interface Plantillas {
  tasacion: string;
  contrato: string;
}
