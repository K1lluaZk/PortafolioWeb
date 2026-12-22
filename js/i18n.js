import { translations } from '../data/translations.js';

export const SUPPORTED_LANGUAGES = ['es', 'en'];
export const DEFAULT_LANGUAGE = 'es';
const STORAGE_KEY = 'lang';

let currentLanguage = DEFAULT_LANGUAGE;
const listeners = new Set();

export function isSupportedLanguage(lang) {
  return SUPPORTED_LANGUAGES.includes(lang);
}

/**
 * Picks the language to use on first load: the stored choice wins,
 * then the browser language, then the default.
 */
export function resolveInitialLanguage(storedLang, browserLang) {
  if (isSupportedLanguage(storedLang)) return storedLang;

  const base = String(browserLang || '').toLowerCase().slice(0, 2);
  return isSupportedLanguage(base) ? base : DEFAULT_LANGUAGE;
}

/**
 * Looks up a key in the dictionary, falling back to the default language
 * and finally to the key itself. Supports `{param}` interpolation.
 */
export function translate(dictionary, lang, key, params = {}) {
  const text =
    dictionary[lang]?.[key] ?? dictionary[DEFAULT_LANGUAGE]?.[key] ?? key;

  return Object.entries(params).reduce(
    (result, [name, value]) => result.replaceAll(`{${name}}`, value),
    text
  );
}

/**
 * Resolves a content value that may be localized (`{ es, en }`)
 * or a plain value shared by every language.
 */
export function localize(value, lang) {
  const isLocalized =
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    DEFAULT_LANGUAGE in value;

  if (!isLocalized) return value;
  return value[lang] ?? value[DEFAULT_LANGUAGE];
}

export function getLanguage() {
  return currentLanguage;
}

export function t(key, params) {
  return translate(translations, currentLanguage, key, params);
}

export function onLanguageChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readStoredLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage may be unavailable (private mode); the choice just won't persist.
  }
}

/**
 * Translates static markup:
 * - `data-i18n="key"` replaces the element text.
 * - `data-i18n-attr="aria-label:key;title:key"` replaces attributes.
 */
export function applyStaticTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((part) => part.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });

  document.documentElement.lang = currentLanguage;
  document.title = t('meta.title');
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', t('meta.description'));
}

export function setLanguage(lang) {
  if (!isSupportedLanguage(lang) || lang === currentLanguage) return;

  currentLanguage = lang;
  storeLanguage(lang);
  applyStaticTranslations();
  listeners.forEach((listener) => listener(lang));
}

function initLanguageToggle() {
  const options = document.querySelectorAll('[data-lang-option]');

  const syncState = () => {
    options.forEach((option) => {
      const isActive = option.dataset.langOption === currentLanguage;
      option.classList.toggle('active', isActive);
      option.setAttribute('aria-pressed', String(isActive));
    });
  };

  options.forEach((option) => {
    option.addEventListener('click', () =>
      setLanguage(option.dataset.langOption)
    );
  });

  onLanguageChange(syncState);
  syncState();
}

export function initI18n() {
  currentLanguage = resolveInitialLanguage(
    readStoredLanguage(),
    navigator.language
  );
  applyStaticTranslations();
  initLanguageToggle();
}
