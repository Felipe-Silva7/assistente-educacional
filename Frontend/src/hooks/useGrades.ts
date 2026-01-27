import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getGrades, saveGrade, updateGrade } from '../lib/api/grades';
import { queryKeys } from '../lib/queryClient';
import type { ActivityGradeData } from '../lib/api/types';

export function useGrades(token: string | null, activityId?: string, studentId?: string) {
    return useQuery({
        queryKey: ['grades', activityId, studentId],
        queryFn: () => getGrades(token!, activityId, studentId),
        enabled: !!token,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

export function useGradeMutations(token: string) {
    const queryClient = useQueryClient();

    const createGrade = useMutation({
        mutationFn: (data: Omit<ActivityGradeData, "id">) => saveGrade(data, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['grades'] });
        },
    });

    const editGrade = useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<ActivityGradeData> }) =>
            updateGrade(id, data, token),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['grades'] });
        },
    });

    return { createGrade, editGrade };
}
