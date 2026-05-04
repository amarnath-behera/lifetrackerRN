import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://wxyxscfufdvyspciykrl.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind4eXhzY2Z1ZmR2eXNwY2l5a3JsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3OTUxNzgsImV4cCI6MjA5MzM3MTE3OH0.uglJI3XKd0A3954URQ2TiNPw4NGs1CEUpcxC2pHf_vA";

export const supabase = createClient(supabaseUrl, supabaseKey);
