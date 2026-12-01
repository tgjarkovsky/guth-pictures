"use client";

import { useEffect } from "react";
import { fbTrack, onConsentChange } from "@/lib/meta-pixel";

/** Reports a paid voucher to Meta once per order and browser; retries if consent arrives later. */
export function MetaPurchase({ vs, value, name }: { vs: string; value: number; name: string }) {
  useEffect(() => {
    const key = `fb-purchase-${vs}`;
    const send = () => {
      try {
        if (localStorage.getItem(key)) return;
      } catch {
        return;
      }
      if (fbTrack("Purchase", { value, currency: "CZK", content_name: name }, `voucher-${vs}`)) {
        localStorage.setItem(key, "1");
      }
    };
    send();
    return onConsentChange(send);
  }, [vs, value, name]);
  return null;
}
