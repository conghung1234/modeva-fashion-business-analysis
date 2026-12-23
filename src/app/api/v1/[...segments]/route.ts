import { handlesMomo, momoRoute } from "@/lib/server/momo-transfer";
import { handlesReports, reportRoute } from "@/lib/server/reporting";
import { handlesAfterSales,afterSalesRoute } from "@/lib/server/aftersales";
import { handlesCancellations,cancellationsRoute } from "@/lib/server/cancellations";
import { handlesCod,codRoute } from "@/lib/server/cod";
import { deliveryRoute,handlesDelivery } from "@/lib/server/delivery";
import { orderWorkRoute,handlesOrderWork } from "@/lib/server/order-work";
import { paymentRoute, handlesPayments } from "@/lib/server/payments";
import { stockRoute, handlesStock } from "@/lib/server/stock";
import { checkoutRoute, handlesCheckout } from "@/lib/server/checkout";
import { cartRoute, handlesCart } from "@/lib/server/cart";
import { accountRoute } from "@/lib/server/accounts";
import { catalogueRoute, handlesCatalogue } from "@/lib/server/catalogue";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Context = { params: Promise<{ segments: string[] }> };
async function handle(request: Request, context: Context) { const { segments } = await context.params; return handlesMomo(segments.join("/")) ? momoRoute(request,segments) : handlesReports(segments.join("/")) ? reportRoute(request,segments) : handlesAfterSales(segments.join("/")) ? afterSalesRoute(request,segments) : handlesCancellations(segments.join("/")) ? cancellationsRoute(request,segments) : handlesCod(segments.join("/")) ? codRoute(request,segments) : handlesDelivery(segments.join("/")) ? deliveryRoute(request,segments) : handlesOrderWork(segments.join("/")) ? orderWorkRoute(request, segments) : handlesPayments(segments.join("/")) ? paymentRoute(request, segments) : handlesCheckout(segments.join("/")) ? checkoutRoute(request, segments) : handlesCart(segments.join("/")) ? cartRoute(request, segments) : handlesStock(segments.join("/")) ? stockRoute(request, segments) : handlesCatalogue(segments.join("/")) ? catalogueRoute(request, segments) : accountRoute(request, segments); }
export { handle as GET, handle as POST, handle as PATCH, handle as PUT };
