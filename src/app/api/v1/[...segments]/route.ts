import { accountRoute } from "@/lib/server/accounts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Context = { params: Promise<{ segments: string[] }> };
async function handle(request: Request, context: Context) { return accountRoute(request, (await context.params).segments); }
export { handle as GET, handle as POST, handle as PATCH, handle as PUT };
