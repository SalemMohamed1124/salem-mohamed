import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  // We grab these inside the function to ensure they are available
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!

  return createBrowserClient(supabaseUrl, supabaseKey)
}
