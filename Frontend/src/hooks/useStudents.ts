import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
    getStudents,
    createStudent,
    deleteStudent,
    type StudentData,
} from '../lib/api';
import { queryKeys } from '../lib/queryClient';

/**
 * Hook for fetching students with caching
 */
export function useStudents(token: string | null, schoolProfileId?: string) {
    return useQuery({
        queryKey: queryKeys.students.list(schoolProfileId),
        queryFn: () => getStudents(token!, schoolProfileId),
        enabled: !!token,
        staleTime: 2 * 60 * 1000,
    });
}

export function useCreateStudent(token: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: Omit<StudentData, 'id'>) => createStudent(data, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.students.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.enrollments.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
        },
    });
}

export function useDeleteStudent(token: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => deleteStudent(id, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.students.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.enrollments.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
        },
    });
}
