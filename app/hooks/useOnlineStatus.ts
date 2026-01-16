'use client';

import { useState, useEffect, useCallback } from 'react';

export type OfflineReason = 'lunch' | 'meeting' | 'busy' | 'end_of_day' | '';

interface OnlineStatusState {
  isOnline: boolean;
  offlineReason: OfflineReason;
  unreadCount: number;
  isLoading: boolean;
}

export function useOnlineStatus() {
  const [state, setState] = useState<OnlineStatusState>({
    isOnline: false,
    offlineReason: '',
    unreadCount: 0,
    isLoading: false,
  });

  useEffect(() => {
    const savedStatus = localStorage.getItem('userOnlineStatus');
    const savedReason = localStorage.getItem('userOfflineReason') as OfflineReason;
    
    if (savedStatus !== null) {
      setState(prev => ({
        ...prev,
        isOnline: savedStatus === 'true',
        offlineReason: savedReason || '',
      }));
    }
  }, []);

  const setOnlineStatus = useCallback(async (online: boolean, reason: OfflineReason = '') => {
    setState(prev => ({ ...prev, isLoading: true }));

    try {
      const response = await fetch('/api/set_user_online', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          online,
          offline_reason: reason,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update status');
      }

      localStorage.setItem('userOnlineStatus', String(online));
      localStorage.setItem('userOfflineReason', reason);

      setState(prev => ({
        ...prev,
        isOnline: online,
        offlineReason: reason,
        isLoading: false,
      }));

      if (!online) {
        const botResponse = await fetch('/api/assign_botted_conversations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!botResponse.ok) {
          console.error('Failed to assign botted conversations');
        }
      }

      return { success: true };
    } catch (error) {
      console.error('Error updating online status:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      return { success: false, error };
    }
  }, []);

  const toggleOnlineStatus = useCallback(async () => {
    const newStatus = !state.isOnline;
    const reason = newStatus ? '' : state.offlineReason;
    return setOnlineStatus(newStatus, reason);
  }, [state.isOnline, state.offlineReason, setOnlineStatus]);

  const updateOfflineReason = useCallback(async (reason: OfflineReason) => {
    return setOnlineStatus(false, reason);
  }, [setOnlineStatus]);

  const setUnreadCount = useCallback((count: number) => {
    setState(prev => ({ ...prev, unreadCount: count }));
  }, []);

  return {
    isOnline: state.isOnline,
    offlineReason: state.offlineReason,
    unreadCount: state.unreadCount,
    isLoading: state.isLoading,
    toggleOnlineStatus,
    updateOfflineReason,
    setUnreadCount,
  };
}
