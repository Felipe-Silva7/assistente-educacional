import { QueryClient } from '@tanstack/react-query';

/**
 * Global React Query client configuration for optimal caching and performance.
 */
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Cache data for 2 minutes before considering it stale (reduced for faster updates)
            staleTime: 2 * 60 * 1000,

            // Keep unused data in cache for 5 minutes
            gcTime: 5 * 60 * 1000,

            // Retry failed requests 2 times with exponential backoff
            retry: 2,
            retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),

            // Refetch on window focus for fresh data
            refetchOnWindowFocus: true,

            // Refetch on mount if data is stale (important for tab navigation!)
            refetchOnMount: true,

            // Refetch on reconnect
            refetchOnReconnect: true,
        },
        mutations: {
            // Retry mutations once on failure
            retry: 1,
        },
    },
});

/**
 * Query keys factory for consistent cache key management
 */
export const queryKeys = {
    // Dashboard
    dashboard: {
        all: ['dashboard'] as const,
        overview: (profileId?: string) => ['dashboard', 'overview', profileId] as const,
    },

    // Classes
    classes: {
        all: ['classes'] as const,
        lists: () => ['classes', 'list'] as const,
        list: (profileId?: string) => ['classes', 'list', profileId] as const,
        detail: (id: string) => ['classes', 'detail', id] as const,
    },

    // Students
    students: {
        all: ['students'] as const,
        lists: () => ['students', 'list'] as const,
        list: (profileId?: string) => ['students', 'list', profileId] as const,
        detail: (id: string) => ['students', 'detail', id] as const,
    },

    // Activities
    activities: {
        all: ['activities'] as const,
        lists: () => ['activities', 'list'] as const,
        list: (profileId?: string) => ['activities', 'list', profileId] as const,
        detail: (id: string) => ['activities', 'detail', id] as const,
    },

    // Materials
    materials: {
        all: ['materials'] as const,
        lists: () => ['materials', 'list'] as const,
        list: (profileId?: string) => ['materials', 'list', profileId] as const,
        detail: (id: string) => ['materials', 'detail', id] as const,
    },

    // Enrollments
    enrollments: {
        all: ['enrollments'] as const,
        lists: () => ['enrollments', 'list'] as const,
        list: (profileId?: string) => ['enrollments', 'list', profileId] as const,
    },

    // Grades
    grades: {
        all: ['grades'] as const,
        byActivity: (activityId: string) => ['grades', 'activity', activityId] as const,
        byStudent: (studentId: string) => ['grades', 'student', studentId] as const,
    },

    // Reports
    reports: {
        all: ['reports'] as const,
        lists: () => ['reports', 'list'] as const,
        list: (profileId?: string) => ['reports', 'list', profileId] as const,
    },

    // School Profiles
    schoolProfiles: {
        all: ['schoolProfiles'] as const,
        lists: () => ['schoolProfiles', 'list'] as const,
    },
};
