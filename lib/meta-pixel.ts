export const META_PIXEL_ID = "2064439184270167";

export type Consent = "all" | "necessary";

const CONSENT_KEY = "cookie-consent";
const CONSENT_EVENT = "cookie-consent-change";

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "all" || v === "necessary" ? v : null;
  } catch {
    return null;
  }
}

/** Stores the choice (null = ask again). Withdrawing consent after the pixel loaded clears its cookies and reloads. */
export function saveConsent(value: Consent | null) {
  const wasAll = readConsent() === "all";
  try {
    if (value) localStorage.setItem(CONSENT_KEY, value);
    else localStorage.removeItem(CONSENT_KEY);
  } catch {
    // storage blocked — the choice lasts for this page view only
  }
  if (wasAll && value !== "all" && window.fbq) {
    clearMetaCookies();
    window.location.reload();
    return;
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function onConsentChange(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  return () => window.removeEventListener(CONSENT_EVENT, cb);
}

function clearMetaCookies() {
  const domain = window.location.hostname.replace(/^www\./, "");
  for (const name of ["_fbp", "_fbc"]) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
  }
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** Meta's base snippet, minus the automatic PageView (sent per route change instead). */
function loadPixel() {
  if (window.fbq) return;
  const s = document.createElement("script");
  s.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');`;
  document.head.appendChild(s);
}

/** Sends a standard Meta event, only with marketing consent. Returns whether it was sent. */
export function fbTrack(event: string, params?: Record<string, unknown>, eventID?: string): boolean {
  if (readConsent() !== "all") return false;
  loadPixel();
  window.fbq?.("track", event, params ?? {}, eventID ? { eventID } : undefined);
  return true;
}
