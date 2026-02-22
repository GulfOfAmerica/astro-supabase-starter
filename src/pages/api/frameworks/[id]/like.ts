import type { APIRoute } from "astro";
import { supabase } from "../../../../utils/database";

export const prerender = false;

export const POST: APIRoute = async ({ params, redirect }) => {
  const { id } = params;
  if (!id) {
    return new Response("No framework id provided", { status: 400 });
  }

  if (supabase) {
    // Atomic increment via RPC to avoid race condition
    const { data, error: rpcError } = await supabase.rpc("increment_likes", {
      framework_id: id,
    });

    if (rpcError) {
      console.error(rpcError);
      return new Response("Failed to update likes", { status: 500 });
    }

    return redirect(`/frameworks/${id}`, 303);
  }

  return new Response("No supabase url provided", { status: 400 });
};
