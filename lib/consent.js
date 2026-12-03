export const CONSENT_KEY = 'pak-cookie-consent'; // 'accepted' | 'declined'
export const readConsent = () => { try { return localStorage.getItem(CONSENT_KEY); } catch { return null; } };
export const saveConsent = (v) => {
  try { v ? localStorage.setItem(CONSENT_KEY, v) : localStorage.removeItem(CONSENT_KEY); } catch {}
  window.dispatchEvent(new Event('cookie-consent'));
};
