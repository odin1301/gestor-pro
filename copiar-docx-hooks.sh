#!/bin/bash

echo "📄 Creando docx-generator y hooks..."

# src/lib/docx-generator.ts
cat > src/lib/docx-generator.ts << 'ENDDOCX'
import { Document, Paragraph, TextRun, AlignmentType, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';
import { Packer } from 'docx';
import { TasacionFormData, ContratoFormData } from './types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export async function generateTasacionDocx(
  data: TasacionFormData,
  plantilla: string,
  valorTotal: number
) {
  const fecha = format(new Date(), 'dd/MM/yyyy', { locale: es });
  
  let contenido = plantilla
    .replace(/{FECHA}/g, fecha)
    .replace(/{NOMBRE_CLIENTE}/g, data.nombreCliente)
    .replace(/{DNI_CLIENTE}/g, data.dniCliente)
    .replace(/{DIRECCION_INMUEBLE}/g, data.direccionInmueble)
    .replace(/{TIPO_INMUEBLE}/g, data.tipoInmueble)
    .replace(/{SUPERFICIE_TERRENO}/g, data.superficieTerreno.toString())
    .replace(/{SUPERFICIE_CONSTRUIDA}/g, data.superficieConstruida.toString())
    .replace(/{DORMITORIOS}/g, data.dormitorios.toString())
    .replace(/{BANOS}/g, data.banos.toString())
    .replace(/{COCHERAS}/g, data.cocheras.toString())
    .replace(/{VALOR_TERRENO}/g, data.valorTerreno.toLocaleString('es-AR'))
    .replace(/{VALOR_CONSTRUCCION}/g, data.valorConstruccion.toLocaleString('es-AR'))
    .replace(/{VALOR_TOTAL}/g, valorTotal.toLocaleString('es-AR'))
    .replace(/{OBSERVACIONES}/g, data.observaciones || 'Sin observaciones');
  
  const paragraphs = contenido.split('\n').map(line => {
    if (line.trim().startsWith('INFORME DE TASACIÓN')) {
      return new Paragraph({
        text: line,
        heading: HeadingLevel.TITLE,
        alignment: AlignmentType.CENTER,
      });
    }
    
    if (line.trim().match(/^[A-Z\sÁÉÍÓÚÑ]{10,}$/)) {
      return new Paragraph({
        text: line,
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 100 }
      });
    }
    
    return new Paragraph({
      children: [new TextRun(line)],
      spacing: { after: 100 }
    });
  });
  
  const doc = new Document({
    sections: [{
      properties: {},
      children: paragraphs,
    }],
  });
  
  const blob = await Packer.toBlob(doc);
  const filename = `Tasacion_${data.nombreCliente.replace(/\s/g, '_')}_${fecha.replace(/\//g, '-')}.docx`;
  saveAs(blob, filename);
}

export async function generateContratoDocx(
  data: ContratoFormData,
  plantilla: string
) {
  const fecha = format(new Date(), 'dd/MM/yyyy', { locale: es });
  
  let contenido = plantilla
    .replace(/{NOMBRE_LOCADOR}/g, data.nombreLocador)
    .replace(/{DNI_LOCADOR}/g, data.dniLocador)
    .replace(/{DOMICILIO_LOCADOR}/g, data.domicilioLocador)
    .replace(/{NOMBRE_LOCATARIO}/g, data.nombreLocatario)
    .replace(/{DNI_LOCATARIO}/g, data.dniLocatario)
    .replace(/{DOMICILIO_LOCATARIO}/g, data.domicilioLocatario)
    .replace(/{DIRECCION_INMUEBLE}/g, data.direccionInmueble)
    .replace(/{DESCRIPCION_INMUEBLE}/g, data.descripcionInmueble)
    .replace(/{DURACION_MESES}/g, data.duracionMeses.toString())
    .replace(/{FECHA_INICIO}/g, format(new Date(data.fechaInicio), 'dd/MM/yyyy', { locale: es }))
    .replace(/{MONEDA}/g, data.moneda)
    .replace(/{MONTO_ALQUILER}/g, data.montoAlquiler.toLocaleString('es-AR'))
    .replace(/{DIA_VENCIMIENTO}/g, data.diaVencimiento.toString())
    .replace(/{TIPO_GARANTIA}/g, data.tipoGarantia)
    .replace(/{MONTO_DEPOSITO}/g, data.montoDeposito.toLocaleString('es-AR'))
    .replace(/{SERVICIOS_INCLUIDOS}/g, data.serviciosIncluidos?.join(', ') || 'Ninguno')
    .replace(/{CLAUSULAS_ADICIONALES}/g, data.clausulasAdicionales || 'Sin cláusulas adicionales');
  
  const paragraphs = contenido.split('\n').map(line => {
    if (line.trim().startsWith('CONTRATO DE ALQUILER')) {
      return new Paragraph({
        text: line,
        heading: HeadingLevel.TITLE,
        alignment: AlignmentType.CENTER,
      });
    }
    
    if (line.trim().match(/^[A-Z\sÁÉÍÓÚÑ()]{10,}$/)) {
      return new Paragraph({
        text: line,
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 100 }
      });
    }
    
    return new Paragraph({
      children: [new TextRun(line)],
      spacing: { after: 100 }
    });
  });
  
  const doc = new Document({
    sections: [{
      properties: {},
      children: paragraphs,
    }],
  });
  
  const blob = await Packer.toBlob(doc);
  const filename = `Contrato_${data.nombreLocatario.replace(/\s/g, '_')}_${fecha.replace(/\//g, '-')}.docx`;
  saveAs(blob, filename);
}
ENDDOCX

echo "✓ docx-generator.ts creado"

# src/hooks/use-local-storage.ts
cat > src/hooks/use-local-storage.ts << 'ENDLOCALSTORAGE'
import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error al leer localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error al guardar en localStorage key "${key}":`, error);
    }
  };

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error('Error al parsear el valor del storage:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue] as const;
}
ENDLOCALSTORAGE

echo "✓ use-local-storage.ts creado"

echo "✅ docx-generator y hooks completados"
