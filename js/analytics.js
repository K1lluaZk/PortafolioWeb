// Google Analytics 4 with opt-in cookie consent.
// GA is only loaded after the visitor accepts; nothing is tracked before that.

const CONSENT_KEY = 'cookie-consent';
export const CONSENT = Object.freeze({
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
});

let measurementId = null;
let analyticsLoaded = false;

export function isValidMeasurementId(id) {
  return typeof id === 'string' && /^G-[A-Z0-9]+$/.test(id);
}

export function parseConsent(value) {
  return Object.values(CONSENT).includes(value) ? value : null;
}

/** Returns the names of the cookies set by Google Analytics (`_ga`, `_ga_<id>`). */
export function getAnalyticsCookieNames(cookieString) {
  return String(cookieString || '')
    .split(';')
    .map((cookie) => cookie.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'));
}

function readConsent() {
  try {
    return parseConsent(localStorage.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
}

function storeConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage unavailable: the banner will be shown again next visit.
  }
}

function loadGoogleAnalytics() {
  if (analyticsLoaded) return;
  analyticsLoaded = true;

  window[`ga-disable-${measurementId}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}

function disableGoogleAnalytics() {
  window[`ga-disable-${measurementId}`] = true;

  const domains = [location.hostname, `.${location.hostname.replace(/^www\./, '')}`];
  getAnalyticsCookieNames(document.cookie).forEach((name) => {
    domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    });
    document.cookie = `${name}=; Max-Age=0; path=/`;
  });
}

/** Sends a custom event if the visitor accepted analytics; otherwise does nothing. */
export function trackEvent(name, params = {}) {
  if (analyticsLoaded && typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
}

export function initAnalytics() {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!isValidMeasurementId(id)) return;
  measurementId = id;

  const banner = document.getElementById('cookie-banner');
  const settingsButton = document.getElementById('cookie-settings');
  if (!banner) return;

  const applyConsent = (value) => {
    if (value === CONSENT.ACCEPTED) loadGoogleAnalytics();
    if (value === CONSENT.REJECTED) disableGoogleAnalytics();
  };

  banner.querySelectorAll('[data-consent]').forEach((button) => {
    button.addEventListener('click', () => {
      const value = parseConsent(button.dataset.consent);
      if (!value) return;
      storeConsent(value);
      applyConsent(value);
      banner.hidden = true;
    });
  });

  if (settingsButton) {
    settingsButton.hidden = false;
    settingsButton.addEventListener('click', () => {
      banner.hidden = false;
    });
  }

  const consent = readConsent();
  if (consent) {
    applyConsent(consent);
  } else {
    banner.hidden = false;
  }
}
