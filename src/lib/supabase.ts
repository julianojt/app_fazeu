import { createClient } from "@supabase/supabase-js";

// A chave abaixo é a chave pública (anon/publishable) do projeto fazeu-rebuild.
// Por design, essa chave é segura para ficar no frontend — o acesso real aos
// dados é controlado pelo RLS configurado no banco, não por esta chave.
const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string) ||
  "https://yfwrfbjelkrnsjxkfizq.supabase.co";
const supabaseKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string) ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlmd3JmYmplbGtybnNqeGtmaXpxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ1MTc1MDEsImV4cCI6MjEwMDA5MzUwMX0.Nyi8Hu2QFWpkGMMKuHJrbISjSUkXDvpoP9vD2JELkmM";

export const supabase = createClient(supabaseUrl, supabaseKey);
