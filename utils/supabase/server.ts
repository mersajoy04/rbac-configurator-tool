import { createServerClient } from '@supabase/ssr';
import { cookies } from "next/headers";
import { Database } from "@/types/supabase";

export async function createClient() {
  const cookieStore = cookies(); // ⛔️ no need for `await` here!

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: async (name: string) => {
            const cookieStore = await cookies();
            return cookieStore.get(name)?.value;
        },
    }

    }
  );
}
