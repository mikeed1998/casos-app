import React, { useState, Fragment } from 'react';
import { Dialog, Transition, Listbox } from '@headlessui/react';
import { 
  XMarkIcon, 
  PlusIcon, 
  TrashIcon,
  CheckIcon,
  ChevronUpDownIcon 
} from '@heroicons/react/24/outline';

interface AccionForm {
  tipo: string;
  estado: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onGuardar: (numeroCaso: number, descripcion: string, acciones: any[]) => void;
  ultimoNumeroCaso: number;
}

const tiposAccion = [
  { id: 'personalizar_seccion', name: 'Personalizar sección', icon: '🎨' },
  { id: 'agregar_material', name: 'Agregar material', icon: '➕' },
  { id: 'eliminar_material', name: 'Eliminar material', icon: '➖' },
  { id: 'nuevo_material', name: 'Nuevo material', icon: '✨' },
  { id: 'editar_material', name: 'Editar material', icon: '✏️' },
];

export const CrearCasoModal: React.FC<Props> = ({ 
  isOpen, 
  onClose, 
  onGuardar,
  ultimoNumeroCaso 
}) => {
  const [numeroCaso, setNumeroCaso] = useState<number>(ultimoNumeroCaso + 1);
  const [descripcion, setDescripcion] = useState('');
  const [acciones, setAcciones] = useState<AccionForm[]>([
    { tipo: 'personalizar_seccion', estado: 'SI' }
  ]);

  const agregarAccion = () => {
    setAcciones([...acciones, { tipo: 'agregar_material', estado: 'E' }]);
  };

  const eliminarAccion = (index: number) => {
    setAcciones(acciones.filter((_, i) => i !== index));
  };

  const actualizarAccion = (index: number, campo: keyof AccionForm, valor: string) => {
    const nuevasAcciones = [...acciones];
    nuevasAcciones[index] = { ...nuevasAcciones[index], [campo]: valor };
    setAcciones(nuevasAcciones);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const accionesFormateadas = acciones.map((accion, index) => ({
      tipo: accion.tipo,
      estado: accion.estado,
      orden: index
    }));

    onGuardar(numeroCaso, descripcion, accionesFormateadas);
    
    // Resetear formulario
    setNumeroCaso(prev => prev + 1);
    setDescripcion('');
    setAcciones([{ tipo: 'personalizar_seccion', estado: 'SI' }]);
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
                <Dialog.Title
                  as="div"
                  className="flex justify-between items-center mb-6"
                >
                  <div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      Crear Nuevo Caso
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Define las acciones que componen este caso
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition-colors"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </Dialog.Title>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Número de Caso
                      </label>
                      <input
                        type="number"
                        value={numeroCaso}
                        onChange={(e) => setNumeroCaso(parseInt(e.target.value))}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                        required
                        min="1"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Descripción
                      </label>
                      <input
                        type="text"
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                        placeholder="Ej: Personalización de sección principal"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className="block text-sm font-semibold text-gray-700">
                        Acciones del Caso
                      </label>
                      <span className="text-xs text-gray-500">
                        {acciones.length} {acciones.length === 1 ? 'acción' : 'acciones'}
                      </span>
                    </div>
                    
                    <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                      {acciones.map((accion, index) => (
                        <div 
                          key={index} 
                          className="flex gap-3 p-3 bg-gray-50 rounded-xl border-2 border-gray-100 hover:border-indigo-200 transition-colors"
                        >
                          <div className="flex-1 grid grid-cols-2 gap-2">
                            <div className="relative">
                              <select
                                value={accion.tipo}
                                onChange={(e) => actualizarAccion(index, 'tipo', e.target.value)}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none appearance-none bg-white"
                              >
                                {tiposAccion.map((tipo) => (
                                  <option key={tipo.id} value={tipo.id}>
                                    {tipo.icon} {tipo.name}
                                  </option>
                                ))}
                              </select>
                              <ChevronUpDownIcon className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                            </div>

                            {accion.tipo === 'personalizar_seccion' ? (
                              <div className="flex gap-2">
                                {['SI', 'NO'].map((opcion) => (
                                  <button
                                    key={opcion}
                                    type="button"
                                    onClick={() => actualizarAccion(index, 'estado', opcion)}
                                    className={`flex-1 py-2.5 px-3 rounded-lg font-medium transition-all ${
                                      accion.estado === opcion
                                        ? opcion === 'SI'
                                          ? 'bg-green-500 text-white shadow-md'
                                          : 'bg-red-500 text-white shadow-md'
                                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                    }`}
                                  >
                                    {opcion}
                                  </button>
                                ))}
                              </div>
                            ) : (
                              <div className="flex gap-2">
                                {[
                                  { value: 'E', label: 'E', full: 'Existente', color: 'blue' },
                                  { value: 'P', label: 'P', full: 'Personalizado', color: 'purple' }
                                ].map((opcion) => (
                                  <button
                                    key={opcion.value}
                                    type="button"
                                    onClick={() => actualizarAccion(index, 'estado', opcion.value)}
                                    className={`flex-1 py-2.5 px-3 rounded-lg font-medium transition-all ${
                                      accion.estado === opcion.value
                                        ? `bg-${opcion.color}-500 text-white shadow-md`
                                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                    }`}
                                    title={opcion.full}
                                  >
                                    {opcion.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          {acciones.length > 1 && (
                            <button
                              type="button"
                              onClick={() => eliminarAccion(index)}
                              className="px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                              title="Eliminar acción"
                            >
                              <TrashIcon className="h-5 w-5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={agregarAccion}
                      className="mt-4 w-full py-3 border-2 border-dashed border-indigo-300 rounded-xl text-indigo-600 hover:border-indigo-500 hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 font-medium"
                    >
                      <PlusIcon className="h-5 w-5" />
                      Agregar nueva acción
                    </button>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 py-3 px-4 border-2 border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                    >
                      Guardar Caso
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};