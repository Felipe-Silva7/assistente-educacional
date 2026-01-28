import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.BUN_PUBLIC_SUPABASE_URL || "https://zihqlfxonflidjspkabb.supabase.co";
const supabaseAnonKey = process.env.BUN_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
    },
    realtime: {
        params: {
            eventsPerSecond: 10,
        },
        heartbeatIntervalMs: 15000,
        reconnectAfterMs: (tries: number) => {
            return Math.min(1000 * Math.pow(2, tries), 30000);
        },
    },
    global: {
        headers: {
            'x-client-info': 'assistente-educacional',
        },
    },
});