import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
    getClasses,
    createClass,
    updateClass,
    deleteClass,
    type ClassData,
} from '../lib/api';
import { queryKeys } from '../lib/queryClient';

export function useClasses(token: string | null, schoolProfileId?: string) {
    return useQuery({
        queryKey: queryKeys.classes.list(schoolProfileId),
        queryFn: () => getClasses(token!, schoolProfileId),
        enabled: !!token,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

export function useCreateClass(token: string, schoolProfileId?: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: Omit<ClassData, 'id'>) => createClass(data, token),
        onSuccess: () => {
            // Invalidate and refetch classes
            queryClient.invalidateQueries({ queryKey: queryKeys.classes.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
        },
    });
}

export function useUpdateClass(token: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<ClassData> }) =>
            updateClass(id, data, token),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.classes.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.classes.detail(variables.id) });
            queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
        },
    });
}


export function useDeleteClass(token: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => deleteClass(id, token),
        // Optimistic update
        onMutate: async (deletedId) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: queryKeys.classes.lists() });

            // Snapshot previous value
            const previousClasses = queryClient.getQueryData(queryKeys.classes.lists());

            // Optimistically remove from cache
            queryClient.setQueriesData(
                { queryKey: queryKeys.classes.lists() },
                (old: ClassData[] | undefined) => old?.filter((c) => c.id !== deletedId)
            );

            return { previousClasses };
        },
        // Rollback on error
        onError: (err, deletedId, context) => {
            if (context?.previousClasses) {
                queryClient.setQueryData(queryKeys.classes.lists(), context.previousClasses);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.classes.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
        },
    });
}
