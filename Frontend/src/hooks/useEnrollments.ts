import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
    getEnrollments,
    enrollStudent,
    type EnrollmentData,
} from '../lib/api';
import { queryKeys } from '../lib/queryClient';

/**
 * Hook for fetching enrollments with caching
 */
export function useEnrollments(token: string | null, schoolProfileId?: string) {
    return useQuery({
        queryKey: queryKeys.enrollments.list(schoolProfileId),
        queryFn: () => getEnrollments(token!, schoolProfileId),
        enabled: !!token,
        staleTime: 2 * 60 * 1000, // 2 minutes
    });
}

/**
 * Hook for enrolling a student in a class
 */
export function useEnrollStudent(token: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ classId, studentId, schoolProfileId }: { classId: string; studentId: string; schoolProfileId?: string }) =>
            enrollStudent(classId, studentId, token, schoolProfileId),
        onSuccess: () => {
            // Invalidate enrollments, classes (for student counts), and dashboard
            queryClient.invalidateQueries({ queryKey: queryKeys.enrollments.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.classes.lists() });
            queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
        },
    });
}
