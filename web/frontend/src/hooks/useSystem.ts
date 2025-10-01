import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

export const useSystemStats = () => {
  return useQuery({
    queryKey: ['system', 'stats'],
    queryFn: () => api.getSystemStats(),
    refetchInterval: 10000, // Update every 10 seconds
  });
};
