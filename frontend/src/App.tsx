import React, { useState, useEffect } from 'react';
import { casosService } from './services/casosService';
import { CasoCard } from './components/CasoCard';
import { CrearCasoModal } from './components/CrearCasoModal';
import { PlusCircleIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';

function App() {
  const [casos, setCasos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalAbierto, setModalAbierto] = useState(false);

  useEffect(() => {
    cargarCasos();
  }, []);

  const cargarCasos = async () => {
    try {
      setLoading(true);
      const data = await casosService.obtenerCasos();
      setCasos(data);
    } catch (error) {
      console.error('Error al cargar casos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompletarCaso = async (id: number, completado: boolean) => {
    try {
      await casosService.actualizarCompletado(id, completado);
      await cargarCasos();
    } catch (error) {
      console.error('Error al actualizar caso:', error);
    }
  };

  const handleEliminarCaso = async (id: number) => {
    if (window.confirm('¿Estás seguro de eliminar este caso?')) {
      try {
        await casosService.eliminarCaso(id);
        await cargarCasos();
      } catch (error) {
        console.error('Error al eliminar caso:', error);
      }
    }
  };

  const handleCrearCaso = async (numeroCaso: number, descripcion: string, acciones: any[]) => {
    try {
      await casosService.crearCaso({ numeroCaso, descripcion, acciones });
      await cargarCasos();
      setModalAbierto(false);
    } catch (error) {
      console.error('Error al crear caso:', error);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <ClipboardDocumentListIcon className="h-10 w-10 text-indigo-600" />
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-1">
                  Gestor de Casos
                </h1>
                <p className="text-gray-600">
                  Registra y da seguimiento a los casos de personalización
                </p>
              </div>
            </div>
            <button
              onClick={() => setModalAbierto(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-all duration-200 flex items-center gap-2 hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <PlusCircleIcon className="h-5 w-5" />
              Nuevo Caso
            </button>
          </div>
          
          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-xl shadow-md p-4">
              <p className="text-gray-500 text-sm">Total Casos</p>
              <p className="text-2xl font-bold text-gray-800">{casos.length}</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-4">
              <p className="text-gray-500 text-sm">Completados</p>
              <p className="text-2xl font-bold text-green-600">
                {casos.filter(c => c.completado).length}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-4">
              <p className="text-gray-500 text-sm">Pendientes</p>
              <p className="text-2xl font-bold text-yellow-600">
                {casos.filter(c => !c.completado).length}
              </p>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-8 w-8 bg-indigo-100 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {casos.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
                <ClipboardDocumentListIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg mb-4">
                  No hay casos registrados
                </p>
                <button
                  onClick={() => setModalAbierto(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors inline-flex items-center gap-2"
                >
                  <PlusCircleIcon className="h-5 w-5" />
                  Crear primer caso
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {casos.map((caso) => (
                  <CasoCard
                    key={caso.id}
                    caso={caso}
                    onCompletar={handleCompletarCaso}
                    onEliminar={handleEliminarCaso}
                  />
                ))}
              </div>
            )}
          </>
        )}

        <CrearCasoModal
          isOpen={modalAbierto}
          onClose={() => setModalAbierto(false)}
          onGuardar={handleCrearCaso}
          ultimoNumeroCaso={casos.length > 0 ? Math.max(...casos.map(c => c.numeroCaso)) : 0}
        />
      </div>
    </div>
  );
}

export default App;