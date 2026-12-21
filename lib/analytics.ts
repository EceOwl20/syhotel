export type AnalyticsEvent = {
  event: string;
  [key: string]: string | number | boolean | undefined;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function pushAnalyticsEvent(event: AnalyticsEvent) {
  window.dataLayer ??= [];
  window.dataLayer.push(event);
}
