import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getDashboardOverview, type DashboardOverview } from '../lib/api';
import { queryKeys } from '../lib/queryClient';

/**
 * Hook for fetching dashboard overview data with caching
 */
export function useDashboardOverview(token: string | null, schoolProfileId?: string) {
    return useQuery({
        queryKey: queryKeys.dashboard.overview(schoolProfileId),
        queryFn: () => getDashboardOverview(token!, schoolProfileId),
        enabled: !!token,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

/**
 * Hook for invalidating dashboard cache after mutations
 */
export function useInvalidateDashboard() {
    const queryClient = useQueryClient();

    return () => {
        queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
    };
}
