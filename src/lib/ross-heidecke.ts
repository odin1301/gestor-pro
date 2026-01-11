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
