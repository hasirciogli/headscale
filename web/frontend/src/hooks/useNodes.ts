import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';

export const useNodes = () => {
  return useQuery({
    queryKey: ['nodes'],
    queryFn: () => api.getNodes(),
    refetchInterval: 30000, // Update every 30 seconds
  });
};

export const useNode = (id: number) => {
  return useQuery({
    queryKey: ['node', id],
    queryFn: () => api.getNode(id),
    enabled: !!id,
  });
};

export const useDeleteNode = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: number) => api.deleteNode(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['nodes'] });
    },
  });
};

export const useRenameNode = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) =>
      api.renameNode(id, name),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['nodes'] });
      queryClient.invalidateQueries({ queryKey: ['node', id] });
    },
  });
};

export const useSetNodeTags = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, tags }: { id: number; tags: string[] }) =>
      api.setNodeTags(id, tags),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['nodes'] });
      queryClient.invalidateQueries({ queryKey: ['node', id] });
    },
  });
};

export const useSetApprovedRoutes = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, routes }: { id: number; routes: string[] }) =>
      api.setApprovedRoutes(id, routes),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['nodes'] });
      queryClient.invalidateQueries({ queryKey: ['node', id] });
    },
  });
};
