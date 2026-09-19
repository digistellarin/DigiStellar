declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
    gtag_report_conversion?: (url?: string) => boolean;
  }
}

export const GOOGLE_ADS_CONVERSION_ID = 'AW-17534861381/TugaCOOL6e8cEMWAo6lB';

/**
 * Fires the Google Ads conversion event for Contact page / lead submissions.
 * Event snippet: gtag('event', 'conversion', {'send_to': 'AW-17534861381/TugaCOOL6e8cEMWAo6lB'});
 */
export function trackContactConversion(callbackUrl?: string) {
  if (typeof window !== 'undefined') {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: GOOGLE_ADS_CONVERSION_ID,
        event_callback: () => {
          if (callbackUrl) {
            window.location.href = callbackUrl;
          }
        }
      });
      console.log('[Analytics] Google Ads conversion event fired:', GOOGLE_ADS_CONVERSION_ID);
    } else {
      console.warn('[Analytics] window.gtag is not available');
      if (callbackUrl) {
        window.location.href = callbackUrl;
      }
    }
  }
}
