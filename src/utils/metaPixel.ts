declare global {
  interface Window {
    fbq?: (
      command: 'init' | 'track',
      eventName: string
    ) => void;
  }
}

export const META_PIXEL_ID = '1523579428333170';

/**
 * Meta Health & Wellness compliant tracking:
 * Fires only standard Meta events (Contact, FindLocation) without passing
 * medical terms, procedure names, or personal attributes in event parameters.
 */
export function trackSafeLinkClick(linkId: string) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }

  if (linkId === 'localizacao') {
    window.fbq('track', 'FindLocation');
    return;
  }

  if (linkId === 'avaliacoes' || linkId === 'promo-cadastro-abrir') {
    return;
  }

  window.fbq('track', 'Contact');
}

export function trackSafeLeadSignup() {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }
  window.fbq('track', 'Lead');
}
