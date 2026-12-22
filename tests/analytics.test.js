import { describe, expect, it } from 'vitest';
import {
  CONSENT,
  getAnalyticsCookieNames,
  isValidMeasurementId,
  parseConsent,
} from '../js/analytics.js';

describe('isValidMeasurementId', () => {
  it('accepts GA4 measurement IDs', () => {
    expect(isValidMeasurementId('G-ABC123XYZ9')).toBe(true);
  });

  it('rejects empty, placeholder or malformed IDs', () => {
    expect(isValidMeasurementId(undefined)).toBe(false);
    expect(isValidMeasurementId('')).toBe(false);
    expect(isValidMeasurementId('G-XXXX XXXX')).toBe(false);
    expect(isValidMeasurementId('UA-12345-1')).toBe(false);
    expect(isValidMeasurementId('G-<script>')).toBe(false);
  });
});

describe('parseConsent', () => {
  it('returns known consent values', () => {
    expect(parseConsent('accepted')).toBe(CONSENT.ACCEPTED);
    expect(parseConsent('rejected')).toBe(CONSENT.REJECTED);
  });

  it('returns null for missing or unknown values', () => {
    expect(parseConsent(null)).toBeNull();
    expect(parseConsent('maybe')).toBeNull();
  });
});

describe('getAnalyticsCookieNames', () => {
  it('returns only Google Analytics cookies', () => {
    const cookies = '_ga=GA1.1.123; theme=dark; _ga_ABC123=GS1.1; _gat=1; lang=en';
    expect(getAnalyticsCookieNames(cookies)).toEqual(['_ga', '_ga_ABC123']);
  });

  it('handles an empty cookie string', () => {
    expect(getAnalyticsCookieNames('')).toEqual([]);
    expect(getAnalyticsCookieNames(undefined)).toEqual([]);
  });
});
