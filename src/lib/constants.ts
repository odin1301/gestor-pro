export const ESTADOS_CONSERVACION = [
  { value: '1.0', label: '1.0 - Excelente' },
  { value: '1.5', label: '1.5 - Muy Buena' },
  { value: '2.0', label: '2.0 - Buena' },
  { value: '2.5', label: '2.5 - Normal' },
  { value: '3.0', label: '3.0 - Regular' },
  { value: '3.5', label: '3.5 - Malo' },
  { value: '4.0', label: '4.0 - Muy Malo' },
  { value: '4.5', label: '4.5 - Demolición' },
  { value: '5.0', label: '5.0 - Irrecuperable' },
];

export const TIPOS_INMUEBLE = [
  'Casa', 'Departamento', 'PH', 'Local Comercial', 'Oficina', 
  'Terreno', 'Galpón', 'Campo', 'Otro'
];

export const ESTADOS_CIVIL = [
  'Soltero/a', 'Casado/a', 'Divorciado/a', 'Viudo/a'
];

export const TIPOS_GARANTIA = [
  'Depósito en efectivo',
  'Título de propiedad',
  'Aval bancario',
  'Seguro de caución',
  'Garantía propietaria',
  'Sin garantía'
];

export const SERVICIOS_COMUNES = [
  'Agua', 'Gas', 'Luz', 'Internet', 'Cable', 'Expensas', 'ABL', 'Seguro'
];

export const MONEDAS = [
  { value: 'ARS', label: 'Pesos Argentinos (ARS)' },
  { value: 'USD', label: 'Dólares (USD)' }
];

export const INDICES_REAJUSTE = [
  'ICL (Índice de Contratos de Locación)',
  'IPC (Índice de Precios al Consumidor)',
  'Sin reajuste',
  'Otro'
];

export const SERVICIOS_INMUEBLE = [
  'Luz', 'Agua', 'Cloacas', 'Gas Envasado', 'Gas Natural',
  'Internet', 'Servicios Municipales', 'Derecho a Riego',
  'Asfalto', 'Transporte Público'
];

export const PROVINCIAS_ARGENTINA = [
  'Buenos Aires', 'CABA', 'Catamarca', 'Chaco', 'Chubut', 'Córdoba',
  'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy', 'La Pampa',
  'La Rioja', 'Mendoza', 'Misiones', 'Neuquén', 'Río Negro',
  'Salta', 'San Juan', 'San Luis', 'Santa Cruz', 'Santa Fe',
  'Santiago del Estero', 'Tierra del Fuego', 'Tucumán'
];

export const PLACEHOLDERS_TASACION = [
  { key: '{FECHA_TASACION}', description: 'Fecha de tasación' },
  { key: '{OBJETIVO_TASACION}', description: 'Objetivo de la tasación' },
  { key: '{DIRECCION}', description: 'Dirección del inmueble' },
  { key: '{CIUDAD}', description: 'Ciudad' },
  { key: '{PROVINCIA}', description: 'Provincia' },
  { key: '{TIPO_INMUEBLE}', description: 'Tipo de inmueble' },
  { key: '{NOMBRE_SOLICITANTE}', description: 'Nombre del solicitante' },
  { key: '{CUIT_SOLICITANTE}', description: 'CUIT del solicitante' },
  { key: '{VALOR_TERRENO}', description: 'Valor del terreno' },
  { key: '{VALOR_TASACION_TOTAL}', description: 'Valor total' },
];

export const PLACEHOLDERS_CONTRATO = [
  { key: '{NOMBRE_LOCADOR}', description: 'Nombre del locador' },
  { key: '{DNI_LOCADOR}', description: 'DNI del locador' },
  { key: '{NOMBRE_LOCATARIO}', description: 'Nombre del locatario' },
  { key: '{DNI_LOCATARIO}', description: 'DNI del locatario' },
  { key: '{UBICACION_INMUEBLE}', description: 'Ubicación del inmueble' },
  { key: '{MONEDA}', description: 'Moneda' },
  { key: '{ALQUILER_MENSUAL}', description: 'Alquiler mensual' },
  { key: '{DURACION_CONTRATO}', description: 'Duración del contrato' },
];

export const PLANTILLA_TASACION_DEFAULT = `INFORME DE TASACIÓN
Fecha: {FECHA_TASACION}
Objetivo: {OBJETIVO_TASACION}

DATOS DEL INMUEBLE
Dirección: {DIRECCION}
Ciudad: {CIUDAD}, {PROVINCIA}
Tipo: {TIPO_INMUEBLE}

SOLICITANTE
Nombre: {NOMBRE_SOLICITANTE}
CUIT: {CUIT_SOLICITANTE}

VALUACIÓN
Valor del Terreno: u$d {VALOR_TERRENO}
Valor Total: u$d {VALOR_TASACION_TOTAL}`;

export const PLANTILLA_CONTRATO_DEFAULT = `CONTRATO DE LOCACIÓN

LOCADOR: {NOMBRE_LOCADOR}
DNI: {DNI_LOCADOR}

LOCATARIO: {NOMBRE_LOCATARIO}
DNI: {DNI_LOCATARIO}

INMUEBLE: {UBICACION_INMUEBLE}
ALQUILER: {MONEDA} {ALQUILER_MENSUAL}
DURACIÓN: {DURACION_CONTRATO} meses`;
