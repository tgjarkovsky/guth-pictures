import { NextRequest } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { renderSpreadPng } from "@/modules/vouchers/lib/render";
import { draftCard, orderIdFromToken, orderTheme, previewEdits, voucherCard } from "@/modules/vouchers/lib/service";
import { getVoucherSettings } from "@/modules/vouchers/lib/settings";
import { getOrder } from "@/modules/vouchers/lib/store";

/** The buyer's own voucher with unsaved edits: ?name=&dedication=&theme=. Real code and validity once issued. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const token = (await params).token;
  if (!(await checkRateLimit(`voucher-preview:${token.slice(0, 18)}`, 300, 60 * 60))) return new Response(null, { status: 429 });
  const id = await orderIdFromToken(token);
  const order = id ? await getOrder(id) : null;
  if (!order) return new Response(null, { status: 404 });

  const edits = previewEdits(req.nextUrl.searchParams, order.locale);
  const theme = edits.theme ?? orderTheme(order);
  const base = order.code && order.validUntil
    ? await voucherCard(order)
    : await draftCard({ locale: order.locale, theme, product: order.product, recipientName: "" }, (await getVoucherSettings()).validityMonths);
  const png = await renderSpreadPng({ ...base, theme, recipientName: edits.recipientName, dedication: edits.dedication });
  return new Response(Buffer.from(png), { headers: { "Content-Type": "image/png", "Cache-Control": "private, no-store" } });
}
