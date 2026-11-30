import { NextRequest } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { themeForProduct } from "@/modules/vouchers/lib/design";
import { renderSpreadPng } from "@/modules/vouchers/lib/render";
import { draftCard, previewEdits } from "@/modules/vouchers/lib/service";
import { activeProducts, getVoucherSettings } from "@/modules/vouchers/lib/settings";

/** Live preview while filling in the order form: ?locale=&product=&name=&dedication=&theme= */
export async function GET(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!(await checkRateLimit(`voucher-preview:${ip}`, 300, 60 * 60))) return new Response(null, { status: 429 });

  const params = req.nextUrl.searchParams;
  const locale = params.get("locale") === "en" ? "en" : "cs";
  const settings = await getVoucherSettings();
  const products = activeProducts(settings);
  const product = products.find((p) => p.id === params.get("product")) ?? products[0];
  if (!product) return new Response(null, { status: 404 });

  const edits = previewEdits(params, locale);
  const card = await draftCard(
    {
      locale,
      theme: edits.theme ?? themeForProduct(product.id),
      product: { name: product.name[locale], details: product.details[locale] },
      recipientName: edits.recipientName,
      dedication: edits.dedication,
    },
    settings.validityMonths,
  );
  return new Response(Buffer.from(await renderSpreadPng(card)), {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=60, s-maxage=3600" },
  });
}
