/**
 * Loaded in <head>, before the first paint. A reload keeps the open section in
 * the URL hash (#stock-receiving), but the page markup starts on the
 * Dashboard, and manager.js - loaded at the end of the body - switches sections
 * only after the Dashboard has already been painted. That was the flash on
 * reload. Marking the requested section here lets manager.css keep the Dashboard
 * out of sight until manager.js has opened the right page.
 */
(() => {
    'use strict';

    let section = '';
    try {
        section = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    } catch (error) {
        section = '';
    }
    if (!section || section === 'dashboard' || !/^[a-z0-9-]+$/.test(section)) return;

    const root = document.documentElement;
    root.dataset.bootSection = section;
    // manager.js clears this once the section is open; this is only the fallback
    // so the page can never stay hidden if manager.js failed to start
    window.addEventListener('load', () => window.setTimeout(() => { delete root.dataset.bootSection; }, 0));
})();
