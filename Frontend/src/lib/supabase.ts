import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
    (import.meta.env && import.meta.env.VITE_SUPABASE_URL) ||
    (import.meta.env && import.meta.env.PUBLIC_SUPABASE_URL) ||
    "https://zihqlfxonflidjspkabb.supabase.co";

const supabaseAnonKey =
    (import.meta.env && import.meta.env.VITE_SUPABASE_ANON_KEY) ||
    (import.meta.env && import.meta.env.PUBLIC_SUPABASE_ANON_KEY) ||
    "sb_secret_47Ayy_-m6zLNinY7SjngJA_0J8S9dXy";

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn("Supabase credentials not found. Realtime features may not work.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    realtime: {
        params: {
            eventsPerSecond: 10,
        },
    },
});
