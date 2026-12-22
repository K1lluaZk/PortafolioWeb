import { initStarfield } from './starfield.js';
import { initScrollReveal, initHeroEntrance, initTimelineReveal } from './animations.js';
import { initNavigation } from './navigation.js';
import { initContact } from './contact.js';
import { renderDynamicContent } from './render.js';
import { initI18n, onLanguageChange } from './i18n.js';
import { initAnalytics, trackEvent } from './analytics.js';

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initStarfield();
  renderDynamicContent();
  initNavigation();
  initHeroEntrance();
  initScrollReveal();
  initTimelineReveal();
  initContact();
  initAnalytics();

  onLanguageChange((lang) => {
    // Dynamic sections are rebuilt in the new language, so their
    // reveal animations need to be wired up again.
    renderDynamicContent();
    initScrollReveal();
    initTimelineReveal();
    trackEvent('language_change', { language: lang });
  });
});
