'use client';

import { useState, useRef, useEffect } from 'react';
import { useOnlineStatus, type OfflineReason } from '../hooks/useOnlineStatus';

const offlineReasons = [
  { value: 'lunch' as OfflineReason, label: 'En almuerzo' },
  { value: 'meeting' as OfflineReason, label: 'En reunión' },
  { value: 'busy' as OfflineReason, label: 'Ocupado' },
  { value: 'end_of_day' as OfflineReason, label: 'Fin del día' },
];

export default function OnlineStatus() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const {
    isOnline,
    offlineReason,
    unreadCount,
    isLoading,
    toggleOnlineStatus,
    updateOfflineReason,
  } = useOnlineStatus();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = async () => {
    await toggleOnlineStatus();
  };

  const handleReasonChange = async (reason: OfflineReason) => {
    await updateOfflineReason(reason);
  };

  const getStatusText = () => {
    if (isOnline) return 'En línea';
    if (offlineReason) {
      const reason = offlineReasons.find(r => r.value === offlineReason);
      return reason?.label || 'Desconectado';
    }
    return 'Desconectado';
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors dark:text-gray-200 dark:hover:bg-gray-800"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="relative flex h-3 w-3">
          <span
            className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
              isOnline ? 'bg-green-400 animate-ping' : 'bg-red-400'
            }`}
          ></span>
          <span
            className={`relative inline-flex h-3 w-3 rounded-full ${
              isOnline ? 'bg-green-500' : 'bg-red-500'
            }`}
          ></span>
        </span>
        <span className="hidden sm:inline">{getStatusText()}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Estado de disponibilidad
              </span>
              {isLoading && (
                <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
              )}
            </div>

            <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <span
                  className={`h-3 w-3 rounded-full ${
                    isOnline ? 'bg-green-500' : 'bg-red-500'
                  }`}
                ></span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  {isOnline ? 'En línea' : 'Desconectado'}
                </span>
              </div>
              <button
                onClick={handleToggle}
                disabled={isLoading}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isOnline ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isOnline ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {!isOnline && (
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                  Motivo de desconexión
                </label>
                <select
                  value={offlineReason}
                  onChange={(e) => handleReasonChange(e.target.value as OfflineReason)}
                  disabled={isLoading}
                  className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 disabled:opacity-50"
                >
                  <option value="">Seleccionar motivo...</option>
                  {offlineReasons.map((reason) => (
                    <option key={reason.value} value={reason.value}>
                      {reason.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {unreadCount > 0 && (
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Mensajes nuevos
                  </span>
                  <span className="flex items-center justify-center min-w-[24px] h-6 px-2 bg-blue-500 text-white text-xs font-semibold rounded-full">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
