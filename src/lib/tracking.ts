type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Fires one event to whichever tags are present. Safe to call anywhere: it does nothing on the server
 * and never throws if a tag is missing or blocked.
 */
/** A form was submitted and accepted: Meta's standard Lead event, and GA4's generate_lead. */
export function lead(params: Params = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.fbq?.("track", "Lead", params);
  } catch {
    /* tag blocked or broken; ignore */
  }
  try {
    window.gtag?.("event", "generate_lead", params);
  } catch {
    /* tag blocked or broken; ignore */
  }
}

export function track(eventName: string, params: Params = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.fbq?.("trackCustom", eventName, params);
  } catch {
    /* tag blocked or broken; ignore */
  }
  try {
    window.gtag?.("event", eventName, params);
  } catch {
    /* tag blocked or broken; ignore */
  }
}
