/**
 * Helpers shared by the admin and cashier dashboards.
 *
 * Both pages had grown their own copy of each of these. They are here because
 * the two copies were already the same thing, not because a helper looks
 * reusable: getProfileInitials, formatRoleLabel and formatQuantityWithUnit
 * also appear in both files but differ in defaults or escaping, so they stay
 * where they are rather than being merged into a single version that is wrong
 * for one of the callers.
 */
(() => {
    'use strict';

    const escapeHtml = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');

    const iconButtonMarkup = (iconId, label) => (
        `<svg class="button-icon"><use href="#${iconId}"></use></svg><span>${escapeHtml(label)}</span>`
    );

    const setIconButtonLabel = (button, label, iconId = 'icon-check') => {
        if (!button) return;
        button.innerHTML = iconButtonMarkup(iconId, label);
    };

    const truncateText = (value, fallback = '-') => {
        const text = String(value || fallback);
        const safeText = escapeHtml(text);

        return `<span class="truncate-text" title="${safeText}">${safeText}</span>`;
    };

    const isStrongPassword = (password) => [...password].length >= 15 && [...password].length <= 128;

    /**
     * Server timestamps arrive without a zone; they are Asia/Manila.
     */
    const formatNotificationTime = (value) => {
        if (!value) return '';
        const normalized = String(value).includes('T') ? String(value) : `${String(value).replace(' ', 'T')}+08:00`;
        const createdAt = new Date(normalized);
        if (Number.isNaN(createdAt.getTime())) return String(value);
        const seconds = Math.max(0, Math.floor((Date.now() - createdAt.getTime()) / 1000));
        if (seconds < 60) return 'Just now';
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        if (days < 7) return `${days}d ago`;
        return createdAt.toLocaleDateString('en-PH', { month: 'short', day: '2-digit', year: 'numeric' });
    };

    // iconButtonMarkup is not exported: only setIconButtonLabel calls it, and
    // neither dashboard used it directly.
    window.ForgecastUtils = Object.freeze({
        escapeHtml,
        setIconButtonLabel,
        truncateText,
        isStrongPassword,
        formatNotificationTime,
    });
})();
