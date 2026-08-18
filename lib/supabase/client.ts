import { createBrowserClient } from "@supabase/ssr";

// Esta función crea la conexión a Supabase que se usa DENTRO del navegador,
// por ejemplo en formularios de login o botones que guardan datos.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
