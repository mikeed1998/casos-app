import React from 'react';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  TrashIcon,
  CalendarIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface Props {
  onCompletar: (id: number, completado: boolean) => void;
  onEliminar: (id: number) => void;
}

export const CasoCard: React.FC<Props> = ({ caso, onCompletar, onEliminar }) => {
  const getAccionColor = (tipo: string, estado: string) => {
    if (tipo === 'personalizar_seccion') {
      return estado === 'SI' 
        ? 'bg-gradient-to-r from-green-50 to-green-100 text-green-700 border-l-4 border-green-500'
        : 'bg-gradient-to-r from-red-50 to-red-100 text-red-700 border-l-4 border-red-500';
    }
    
    const baseClasses = 'border-l-4';
    if (estado === 'E') {
      return `${baseClasses} border-blue-500 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700`;
    }
    return `${baseClasses} border-purple-500 bg-gradient-to-r from-purple-50 to-purple-100 text-purple-700`;
  };

  const getAccionIcon = (tipo: string) => {
    switch (tipo) {
      case 'personalizar_seccion':
        return '🎨';
      case 'agregar_material':
        return '➕';
      case 'eliminar_material':
        return '➖';
      case 'nuevo_material':
        return '✨';
      case 'editar_material':
        return '✏️';
      default:
        return '•';
    }
  };

  const getAccionTexto = (accion: any) => {
    const textos: { [key: string]: string } = {
      personalizar_seccion: `Personalizar sección`,
      agregar_material: `Agregar material`,
      eliminar_material: `Eliminar material`,
      nuevo_material: `Nuevo material`,
      editar_material: `Editar material`
    };
    
    const estadoTexto = accion.tipo === 'personalizar_seccion' 
      ? `(${accion.estado})`
      : `(${accion.estado === 'E' ? 'Existente' : 'Personalizado'})`;
    
    return `${getAccionIcon(accion.tipo)} ${textos[accion.tipo]} ${estadoTexto}`;
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
      caso.completado ? 'ring-2 ring-green-500 ring-offset-2' : ''
    }`}>
      {/* Header con gradiente según estado */}
      <div className={`px-6 py-4 ${
        caso.completado 
          ? 'bg-gradient-to-r from-green-600 to-green-500' 
          : 'bg-gradient-to-r from-indigo-600 to-indigo-500'
      }`}>
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white/80 text-sm font-medium">
                Caso #{caso.numeroCaso}
              </span>
              {caso.completado && (
                <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">
                  Completado
                </span>
              )}
            </div>
            <h3 className="text-white text-lg font-semibold line-clamp-1">
              {caso.descripcion}
            </h3>
          </div>
          <button
            onClick={() => onEliminar(caso.id)}
            className="text-white/80 hover:text-white transition-colors p-1 hover:bg-white/20 rounded-lg"
            title="Eliminar caso"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Cuerpo de la tarjeta */}
      <div className="p-6">
        {/* Fechas */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <CalendarIcon className="h-4 w-4" />
            <span>{format(new Date(caso.fechaRegistro), "dd/MM/yyyy")}</span>
          </div>
          {caso.fechaCompletado && (
            <div className="flex items-center gap-1">
              <ClockIcon className="h-4 w-4" />
              <span>{format(new Date(caso.fechaCompletado), "dd/MM/yyyy")}</span>
            </div>
          )}
        </div>

        {/* Acciones */}
        <div className="space-y-2 mb-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Secuencia de acciones:
          </p>
          {caso.acciones.map((accion, index) => (
            <div
              key={accion.id}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium shadow-sm ${getAccionColor(accion.tipo, accion.estado)}`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xs bg-white/50 px-2 py-0.5 rounded-full">
                  {index + 1}
                </span>
                <span>{getAccionTexto(accion)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Botón de completar */}
        <button
          onClick={() => onCompletar(caso.id, !caso.completado)}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
            caso.completado
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
              : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300'
          }`}
        >
          {caso.completado ? (
            <>
              <CheckCircleIcon className="h-5 w-5" />
              Marcar como pendiente
            </>
          ) : (
            <>
              <XCircleIcon className="h-5 w-5" />
              Marcar como completado
            </>
          )}
        </button>
      </div>
    </div>
  );
};