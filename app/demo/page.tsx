'use client';

import { useOnlineStatus } from '../hooks/useOnlineStatus';

export default function DemoPage() {
  const { 
    isOnline, 
    offlineReason, 
    unreadCount,
    isLoading,
    toggleOnlineStatus,
    updateOfflineReason,
    setUnreadCount 
  } = useOnlineStatus();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Online Status Component - Demo
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Prueba el componente de estado online/offline desde esta página
            </p>
          </div>

          <div className="px-6 py-6 space-y-6">
            <div>
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Estado Actual
              </h2>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Estado:
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        isOnline ? 'bg-green-500' : 'bg-red-500'
                      }`}
                    ></span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {isOnline ? 'En línea' : 'Desconectado'}
                    </span>
                  </div>
                </div>

                {!isOnline && offlineReason && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Motivo:
                    </span>
                    <span className="text-sm text-gray-900 dark:text-white capitalize">
                      {offlineReason.replace('_', ' ')}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Mensajes no leídos:
                  </span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {unreadCount}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Cargando:
                  </span>
                  <span className="text-sm text-gray-900 dark:text-white">
                    {isLoading ? 'Sí' : 'No'}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Controles de Prueba
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Toggle Estado Online/Offline
                  </label>
                  <button
                    onClick={toggleOnlineStatus}
                    disabled={isLoading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isLoading ? 'Actualizando...' : 'Cambiar Estado'}
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Actualizar Motivo de Desconexión
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => updateOfflineReason('lunch')}
                      disabled={isLoading}
                      className="px-3 py-1 text-sm bg-orange-100 text-orange-800 rounded-lg hover:bg-orange-200 disabled:opacity-50 transition-colors dark:bg-orange-900 dark:text-orange-200"
                    >
                      Almuerzo
                    </button>
                    <button
                      onClick={() => updateOfflineReason('meeting')}
                      disabled={isLoading}
                      className="px-3 py-1 text-sm bg-purple-100 text-purple-800 rounded-lg hover:bg-purple-200 disabled:opacity-50 transition-colors dark:bg-purple-900 dark:text-purple-200"
                    >
                      Reunión
                    </button>
                    <button
                      onClick={() => updateOfflineReason('busy')}
                      disabled={isLoading}
                      className="px-3 py-1 text-sm bg-red-100 text-red-800 rounded-lg hover:bg-red-200 disabled:opacity-50 transition-colors dark:bg-red-900 dark:text-red-200"
                    >
                      Ocupado
                    </button>
                    <button
                      onClick={() => updateOfflineReason('end_of_day')}
                      disabled={isLoading}
                      className="px-3 py-1 text-sm bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 disabled:opacity-50 transition-colors dark:bg-gray-700 dark:text-gray-200"
                    >
                      Fin del día
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Simular Mensajes No Leídos
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setUnreadCount(0)}
                      className="px-3 py-1 text-sm bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors dark:bg-gray-700 dark:text-gray-200"
                    >
                      0
                    </button>
                    <button
                      onClick={() => setUnreadCount(3)}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors dark:bg-blue-900 dark:text-blue-200"
                    >
                      3
                    </button>
                    <button
                      onClick={() => setUnreadCount(15)}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors dark:bg-blue-900 dark:text-blue-200"
                    >
                      15
                    </button>
                    <button
                      onClick={() => setUnreadCount(150)}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors dark:bg-blue-900 dark:text-blue-200"
                    >
                      150
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Instrucciones
              </h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 text-blue-500 mr-2">✓</span>
                  <span>
                    El componente de estado online/offline se encuentra en la navbar (arriba a la derecha)
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 text-blue-500 mr-2">✓</span>
                  <span>
                    Haz clic en el indicador de estado para abrir el dropdown
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 text-blue-500 mr-2">✓</span>
                  <span>
                    Usa el toggle switch para cambiar entre online/offline
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 text-blue-500 mr-2">✓</span>
                  <span>
                    Cuando estés offline, selecciona un motivo de desconexión
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 text-blue-500 mr-2">✓</span>
                  <span>
                    El estado se guarda automáticamente en localStorage y se sincroniza con la API
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 text-blue-500 mr-2">✓</span>
                  <span>
                    Usa los controles de prueba en esta página para simular diferentes escenarios
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-blue-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">
                Información adicional
              </h3>
              <div className="mt-2 text-sm text-blue-700 dark:text-blue-300">
                <p>
                  Este componente está totalmente integrado con localStorage y las APIs del backend.
                  Todos los cambios de estado se persisten automáticamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
