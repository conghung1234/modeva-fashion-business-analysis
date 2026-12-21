import { checkReadiness } from "@/lib/server/readiness";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const status = await checkReadiness();
  return Response.json({ status, simulation: true, checkedAt: new Date().toISOString() }, {
    status: status === "ready" ? 200 : 503, headers: { "Cache-Control": "no-store" },
  });
}
