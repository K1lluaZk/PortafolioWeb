import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  localize,
  resolveInitialLanguage,
  translate,
} from '../js/i18n.js';

describe('resolveInitialLanguage', () => {
  it('prefers the stored language', () => {
    expect(resolveInitialLanguage('en', 'es-DO')).toBe('en');
  });

  it('falls back to the browser language when nothing valid is stored', () => {
    expect(resolveInitialLanguage(null, 'en-US')).toBe('en');
    expect(resolveInitialLanguage('fr', 'es-ES')).toBe('es');
  });

  it('uses the default language for unsupported browser languages', () => {
    expect(resolveInitialLanguage(null, 'fr-FR')).toBe(DEFAULT_LANGUAGE);
    expect(resolveInitialLanguage(undefined, undefined)).toBe(DEFAULT_LANGUAGE);
  });
});

describe('isSupportedLanguage', () => {
  it('accepts only es and en', () => {
    expect(isSupportedLanguage('es')).toBe(true);
    expect(isSupportedLanguage('en')).toBe(true);
    expect(isSupportedLanguage('pt')).toBe(false);
    expect(isSupportedLanguage(null)).toBe(false);
  });
});

describe('translate', () => {
  const dictionary = {
    es: { greeting: 'Hola {name}', onlyEs: 'Solo español' },
    en: { greeting: 'Hi {name}' },
  };

  it('returns the text in the requested language', () => {
    expect(translate(dictionary, 'en', 'greeting', { name: 'Mario' })).toBe(
      'Hi Mario'
    );
  });

  it('falls back to the default language when the key is missing', () => {
    expect(translate(dictionary, 'en', 'onlyEs')).toBe('Solo español');
  });

  it('returns the key when it does not exist anywhere', () => {
    expect(translate(dictionary, 'en', 'missing.key')).toBe('missing.key');
  });
});

describe('localize', () => {
  it('resolves localized objects', () => {
    expect(localize({ es: 'Hola', en: 'Hello' }, 'en')).toBe('Hello');
    expect(localize({ es: 'Hola', en: 'Hello' }, 'es')).toBe('Hola');
  });

  it('falls back to the default language when a translation is missing', () => {
    expect(localize({ es: 'Hola' }, 'en')).toBe('Hola');
  });

  it('returns plain values untouched', () => {
    expect(localize('React', 'en')).toBe('React');
    expect(localize(2026, 'en')).toBe(2026);
    expect(localize(null, 'en')).toBe(null);
  });
});
