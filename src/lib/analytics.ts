/**
 * Analytics boundary. No provider is connected yet: events are pushed to window.dataLayer
 * only if a tag manager has been installed (after consent). Never pass personal data here.
 */
export type AnalyticsEvent =
  | "calculator_started"
  | "calculator_completed"
  | "calculator_cm_fix"
  | "estimate_form_submitted"
  | "whatsapp_clicked"
  | "product_viewed"
  | "sample_request_submitted"
  | "designer_form_submitted"
  | "commercial_enquiry_submitted"
  | "installation_form_submitted";

export function track(event: AnalyticsEvent, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, ...params });
}
