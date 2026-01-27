import { createClient } from "@supabase/supabase-js";

// Detecta o ambiente
const isBrowser = typeof window !== 'undefined';

const supabaseUrl = isBrowser 
    ? import.meta.env?.VITE_SUPABASE_URL || ""
    : process.env.VITE_SUPABASE_URL || "";

const supabaseAnonKey = isBrowser
    ? import.meta.env?.VITE_SUPABASE_ANON_KEY || ""
    : process.env.VITE_SUPABASE_ANON_KEY || "";

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn("Supabase URL and Anon Key are missing. Supabase features will be disabled.");
}

export const supabase = createClient(
    supabaseUrl || "https://placeholder.supabase.co", 
    supabaseAnonKey || "placeholder", 
    {
        realtime: {
            params: {
                eventsPerSecond: 10,
            },
        },
    }
);