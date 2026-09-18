/**
 * Loaded in <head>, before the first paint. The open page is kept in the URL
 * hash (#products, #returns, #transactions) so a reload returns to it. The
 * markup starts on the Point of Sale, and cashier.js - loaded at the end of the
 * body - switches pages only after that has been painted, so the requested
 * page is marked here and cashier.css keeps the POS out of sight until
 * cashier.js has opened the right page.
 */
(() => {
    'use strict';

    let section = '';
    try {
        section = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    } catch (error) {
        section = '';
    }
    if (!['products', 'returns', 'transactions'].includes(section)) return;

    const root = document.documentElement;
    root.dataset.bootSection = section;
    // cashier.js clears this once the page is open; this is only the fallback
    // so the page can never stay hidden if cashier.js failed to start
    window.addEventListener('load', () => window.setTimeout(() => { delete root.dataset.bootSection; }, 0));
})();
