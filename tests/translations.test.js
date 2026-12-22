import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { translations } from '../data/translations.js';
import * as content from '../data/content.js';

const keysOf = (lang) => Object.keys(translations[lang]).sort();

describe('UI translations', () => {
  it('has the same keys in Spanish and English', () => {
    expect(keysOf('en')).toEqual(keysOf('es'));
  });

  it('has no empty strings', () => {
    Object.entries(translations).forEach(([lang, dictionary]) => {
      Object.entries(dictionary).forEach(([key, value]) => {
        expect(value.trim(), `${lang}.${key}`).not.toBe('');
      });
    });
  });

  it('defines every key used in index.html', () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    const textKeys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
    const attrKeys = [...html.matchAll(/data-i18n-attr="([^"]+)"/g)].flatMap(
      (m) => m[1].split(';').map((pair) => pair.split(':')[1].trim())
    );

    [...textKeys, ...attrKeys].forEach((key) => {
      expect(translations.es, `missing key: ${key}`).toHaveProperty([key]);
    });
  });
});

describe('content localization', () => {
  // Walks the content tree and collects every localized `{ es, en }` value.
  function collectLocalized(node, path, found) {
    if (Array.isArray(node)) {
      node.forEach((item, i) => collectLocalized(item, `${path}[${i}]`, found));
    } else if (node && typeof node === 'object') {
      if ('es' in node || 'en' in node) {
        found.push({ path, value: node });
        return;
      }
      Object.entries(node).forEach(([key, value]) =>
        collectLocalized(value, `${path}.${key}`, found)
      );
    }
    return found;
  }

  const localized = collectLocalized(content, 'content', []);

  it('finds localized values to check', () => {
    expect(localized.length).toBeGreaterThan(0);
  });

  it('provides both Spanish and English for every localized value', () => {
    localized.forEach(({ path, value }) => {
      expect(typeof value.es, `${path}.es`).toBe('string');
      expect(typeof value.en, `${path}.en`).toBe('string');
      expect(value.en.trim(), `${path}.en`).not.toBe('');
    });
  });
});
