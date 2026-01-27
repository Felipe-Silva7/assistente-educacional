import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
    getActivities,
    createActivity,
    updateActivity,
    deleteActivity,
    type ActivityData,
} from '../lib/api';
import { queryKeys } from '../lib/queryClient';

/**
 * Hook for fetching activities with caching
 */
export function useActivities(token: string | null, schoolProfileId?: string) {
    return useQuery({
        queryKey: queryKeys.activities.list(schoolProfileId),
        queryFn: () => getActivities(token!, schoolProfileId),
        enabled: !!token,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook for creating an activity
 */
export function useCreateActivity(token: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: Omit<ActivityData, 'id'>) => createActivity(data, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.activities.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
        },
    });
}

/**
 * Hook for updating an activity
 */
export function useUpdateActivity(token: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<ActivityData> }) =>
            updateActivity(id, data, token),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.activities.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.activities.detail(variables.id) });
            queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
        },
    });
}

/**
 * Hook for deleting an activity
 */
export function useDeleteActivity(token: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => deleteActivity(id, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.activities.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
        },
    });
}
