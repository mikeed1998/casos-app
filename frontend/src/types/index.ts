// src/types/index.ts (versión con exportaciones explícitas)

interface Accion {
  id: number;
  tipo: string;
  estado: string;
  orden: number;
  casoId: number;
}

interface Caso {
  id: number;
  numeroCaso: number;
  descripcion: string;
  fechaRegistro: string;
  fechaCompletado: string | null;
  completado: boolean;
  acciones: Accion[];
}

type AccionInput = {
  tipo: string;
  estado: string;
  orden: number;
};

type CrearCasoDTO = {
  numeroCaso: number;
  descripcion: string;
  acciones: AccionInput[];
};

// Exportar todo al final
export type { Accion, Caso, AccionInput, CrearCasoDTO };