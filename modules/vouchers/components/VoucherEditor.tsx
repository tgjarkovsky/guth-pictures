"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import type { VoucherTheme } from "../lib/design";
import { DEDICATION_MAX, NAME_MAX } from "../lib/validation";
import { CardPreview } from "./CardPreview";

type Card = { theme: VoucherTheme; recipientName: string; dedication: string };
type Copy = {
  title: string; text: string; sentNote?: string; design: string; save: string; saving: string; saved: string; error: string; preview: string;
  recipientName: string; dedication: string; errors: Record<string, string>;
};

const input =
  "w-full bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-text)] px-4 py-3 focus:outline-none focus:border-[var(--color-text-muted)] focus:ring-1 focus:ring-[var(--color-border)] transition-colors";

/** The buyer's voucher with a live preview: name, dedication and photo can change until it is redeemed. */
export function VoucherEditor({ token, locale, choices, initial, copy }: {
  token: string;
  locale: "cs" | "en";
  choices: { id: VoucherTheme; name: string }[];
  initial: Card;
  copy: Copy;
}) {
  const router = useRouter();
  const [card, setCard] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dirty = card.theme !== saved.theme || card.recipientName !== saved.recipientName || card.dedication !== saved.dedication;

  const set = (patch: Partial<Card>) => {
    setCard((c) => ({ ...c, ...patch }));
    setState("idle");
    setErrors({});
  };
  const preview = `/api/vouchers/order/${token}/preview?${new URLSearchParams({ name: card.recipientName, dedication: card.dedication, theme: card.theme })}`;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setState("saving");
    try {
      const res = await fetch(`/api/vouchers/order/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(card),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(String(res.status));
      }
      const next = { theme: data.theme ?? card.theme, recipientName: data.recipientName, dedication: data.dedication };
      setCard(next);
      setSaved(next);
      setState("saved");
      router.refresh();
    } catch {
      setState("error");
    }
  }

  const err = (field: string) =>
    errors[field] ? <p className="mt-1 text-sm" style={{ color: "var(--color-error-fg)" }}>{copy.errors[errors[field]] ?? copy.errors.required}</p> : null;

  return (
    <form className="ed-voucher-design" aria-labelledby="voucher-edit-title" onSubmit={save}>
      <h2 id="voucher-edit-title">{copy.title}</h2>
      <p>{copy.text}</p>
      {copy.sentNote && <p>{copy.sentNote}</p>}

      <CardPreview src={preview} alt={copy.preview} />

      <div className="ed-voucher-form__grid ed-voucher-edit__fields">
        <div>
          <label htmlFor="e-recipient">{copy.recipientName}</label>
          <input id="e-recipient" value={card.recipientName} maxLength={NAME_MAX} autoComplete="off" className={input} onChange={(e) => set({ recipientName: e.target.value })} />
          {err("recipientName")}
        </div>
        <div>
          <label htmlFor="e-dedication">{copy.dedication}</label>
          <textarea id="e-dedication" rows={3} value={card.dedication} maxLength={DEDICATION_MAX} className={`${input} resize-none`} onChange={(e) => set({ dedication: e.target.value.replace(/\n/g, " ") })} />
          <p className="ed-voucher-hint">{card.dedication.length}/{DEDICATION_MAX}</p>
          {err("dedication")}
        </div>
      </div>

      <h3 className="ed-voucher-edit__label">{copy.design}</h3>
      <div className="ed-voucher-design__grid" role="radiogroup" aria-label={copy.design}>
        {choices.map((c) => (
          <label key={c.id} className="ed-voucher-design__option" data-selected={c.id === card.theme || undefined}>
            <input type="radio" name="theme" value={c.id} checked={c.id === card.theme} onChange={() => set({ theme: c.id })} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/vouchers/design/${c.id}?locale=${locale}`} width={465} height={656} alt="" loading="lazy" />
            <span>{c.name}</span>
          </label>
        ))}
      </div>

      <div className="ed-voucher-edit__actions">
        <button type="submit" disabled={!dirty || state === "saving"} className="ed-voucher-cta disabled:opacity-40">
          {state === "saving" ? copy.saving : copy.save}
        </button>
        <p className="ed-voucher-design__status" role="status" aria-live="polite">
          {state === "saved" ? `✓ ${copy.saved}` : state === "error" ? copy.error : " "}
        </p>
      </div>
    </form>
  );
}
