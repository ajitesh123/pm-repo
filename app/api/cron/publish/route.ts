import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

/**
 * Called daily by the Vercel Cron in vercel.json. Pages already revalidate hourly;
 * this purges every cached page right after midnight IST so scheduled posts, the
 * sitemap, tag pages and homepage cards update at once. If DEPLOY_HOOK_URL is set it
 * also triggers a full production rebuild.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return Response.json({ ok: false, error: "CRON_SECRET is not set" }, { status: 500 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  revalidatePath("/", "layout");

  let deploy: string = "skipped (DEPLOY_HOOK_URL not set)";
  const hook = process.env.DEPLOY_HOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST" });
    deploy = res.ok ? "triggered" : `failed with HTTP ${res.status}`;
  }

  return Response.json({ ok: true, revalidated: "/", deploy, at: new Date().toISOString() });
}
