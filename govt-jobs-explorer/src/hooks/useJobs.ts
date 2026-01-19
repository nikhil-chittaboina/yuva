import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { jobService, applicationService, favoriteService } from '../services/jobService';

export const useJobs = (filters = {}, options = {}) => {
  return useQuery({
    queryKey: ['jobs', filters],
    queryFn: () => jobService.getJobs(filters),
    ...options,
  });
};

export const useJobById = (jobId, options = {}) => {
  return useQuery({
    queryKey: ['job', jobId],
    queryFn: () => jobService.getJobById(jobId),
    enabled: !!jobId,
    ...options,
  });
};

export const useJobStats = (options = {}) => {
  return useQuery({
    queryKey: ['jobStats'],
    queryFn: () => jobService.getJobStats(),
    ...options,
  });
};

export const useApplyForJob = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (jobId) => applicationService.applyForJob(jobId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
};

export const useMyApplications = (filters = {}, options = {}) => {
  return useQuery({
    queryKey: ['applications', filters],
    queryFn: () => applicationService.getMyApplications(filters),
    ...options,
  });
};

export const useUpdateApplicationStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ applicationId, updates }) =>
      applicationService.updateApplicationStatus(applicationId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
};

export const useDeleteApplication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (applicationId) => applicationService.deleteApplication(applicationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
};

export const useAddFavorite = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (jobId) => favoriteService.addFavorite(jobId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
};

export const useMyFavorites = (filters = {}, options = {}) => {
  return useQuery({
    queryKey: ['favorites', filters],
    queryFn: () => favoriteService.getMyFavorites(filters),
    ...options,
  });
};

export const useRemoveFavorite = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (jobId) => favoriteService.removeFavorite(jobId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
};
