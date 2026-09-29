/**
 * Helpers shared by the manager and cashier dashboards.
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

    /**
     * A number field accepts more than digits: Chrome also takes 'e' and 'E' for
     * exponents and a leading '+' or '-'. Measured in Chrome, typing '1e5' leaves
     * the field reading 1e5, which is a hundred thousand, while a half-typed '1e'
     * reads as empty - so what is on screen is not what the field holds either
     * way. The server does check each range, so this kept no bad figure out of the
     * database; it was the typing that made no sense. Only digits and a decimal
     * point get in now.
     *
     * One listener on the document covers every number field on both dashboards,
     * including the ones drawn after this runs, and it also catches a paste,
     * where event.data is the whole pasted string.
     */
    /**
     * A phone field is the same problem told differently: type="tel" tells a phone
     * which keyboard to show and refuses nothing at all, so letters went in and were
     * only turned away when the form was saved. A number nobody can dial should not
     * reach the field in the first place.
     *
     * What is allowed is what a number is written with at a counter - digits, and the
     * spaces, dashes, brackets and leading + people put around them. How many digits
     * it needs is the form's business, not this guard's; this only keeps out what
     * could never be part of a number.
     */
    const ALLOWED_BY_FIELD = {
        number: /^[0-9]*\.?[0-9]*$/,
        tel: /^[0-9+()\- ]*$/,
    };

    /** Every phone number in this shop is eleven digits; the rest is punctuation. */
    const PHONE_DIGITS = 11;

    /** What the field would hold if this insertion went ahead. */
    const valueAfterInput = (field, data) => {
        const current = field.value;
        const start = field.selectionStart ?? current.length;
        const end = field.selectionEnd ?? current.length;
        return current.slice(0, start) + data + current.slice(end);
    };

    document.addEventListener('beforeinput', (event) => {
        const field = event.target;
        if (!(field instanceof HTMLInputElement)) return;
        const allowed = ALLOWED_BY_FIELD[field.type];
        if (!allowed) return;
        // deletions, and anything that inserts nothing, carry no data
        if (event.data == null) return;

        if (!allowed.test(event.data)) {
            event.preventDefault();
            return;
        }

        // Counting the digits, not the characters: maxlength cannot do this, because
        // "0917 123 4567" is eleven digits in thirteen characters. Without it the
        // field took a twelfth digit and only the save refused it.
        if (field.type === 'tel'
            && valueAfterInput(field, event.data).replace(/\D/g, '').length > PHONE_DIGITS) {
            event.preventDefault();
        }
    });

    /**
     * A focused number field changes its own value when the wheel rolls over it.
     * Nobody means that: the hand is scrolling the page, and a stock quantity or a
     * tendered amount quietly becomes a different number with nothing to show for it.
     *
     * The field gives up focus instead of the event being cancelled, so the page goes
     * on scrolling under the pointer the way it would anywhere else - cancelling the
     * wheel would keep the value safe and pin the page in place, which is its own
     * surprise. The value stays exactly as it was typed.
     */
    document.addEventListener('wheel', (event) => {
        const field = event.target;
        if (!(field instanceof HTMLInputElement) || field.type !== 'number') return;
        if (document.activeElement !== field) return;
        field.blur();
    }, { passive: true });

    /**
     * Asks before an accidental close throws away what someone typed.
     *
     * A modal can be closed half a dozen ways - the X, a Cancel button, a click on
     * the backdrop, the Escape key - and each one runs a different closing function,
     * so the question is asked in front of the event instead of inside thirty
     * closers. A capture-phase listener sees the click before the modal's own
     * handler does, stops it, asks, and only replays the original close if the
     * answer is yes.
     *
     * Asking in front of the *event* is what makes the other half of the rule free:
     * a close the code performs itself - after a save succeeds, or when a flow moves
     * on to its next step - is not a click and is never questioned. Only a person
     * closing a window gets asked.
     */

    /** Hidden and push-button inputs hold nothing a person typed. */
    const GUARDED_FIELDS = 'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select';

    /**
     * A modal is often opened first and filled a moment later - an edit form fetches
     * the record, a date field is set to today - and none of that is the person's
     * work. Rather than guess which writes were the app's, the baseline is re-taken
     * until the first real keystroke, so whatever the app put there is what the form
     * is expected to hold. It stops the moment someone types.
     */
    const BASELINE_SAMPLE_MS = 120;

    const installDiscardGuard = ({ overlaySelector, ask, isOpen = (overlay) => overlay.classList.contains('active') }) => {
        const states = new Map();
        let replaying = false;
        let asking = false;

        const fieldValue = (field) => (
            field.type === 'checkbox' || field.type === 'radio'
                ? (field.checked ? '1' : '0')
                : String(field.value ?? '')
        );

        // An ordered list of values, not a map keyed by element: some editors redraw
        // their rows on every keystroke, which replaces the input elements but not
        // what they hold. Adding or removing a row changes the length, so that still
        // reads as a change.
        const snapshot = (overlay) => Array.from(overlay.querySelectorAll(GUARDED_FIELDS))
            .filter((field) => !field.closest('[data-discard-ignore]'))
            .map(fieldValue)
            .join('\u0000');

        // Both halves are needed. Without the typing flag, a form the app populated
        // would look changed; without the comparison, typing a character and deleting
        // it again would be enough to be asked about nothing.
        const isDirty = (overlay) => {
            const state = states.get(overlay);
            return Boolean(state?.touched) && snapshot(overlay) !== state.baseline;
        };

        const stopSampling = (state) => {
            window.clearInterval(state.sampler);
            state.sampler = 0;
        };

        const startBaseline = (overlay, state) => {
            state.touched = false;
            state.baseline = snapshot(overlay);
            stopSampling(state);
            state.sampler = window.setInterval(() => {
                if (state.touched || !isOpen(overlay)) {
                    stopSampling(state);
                    return;
                }
                state.baseline = snapshot(overlay);
            }, BASELINE_SAMPLE_MS);
        };

        const watch = (overlay) => {
            if (states.has(overlay)) return;
            if (overlay.dataset.discardGuard === 'off') return;
            // Nothing to lose in a window with no fields in it.
            if (!overlay.querySelector(GUARDED_FIELDS)) return;

            const state = { touched: false, baseline: '', sampler: 0 };
            states.set(overlay, state);

            let wasOpen = isOpen(overlay);
            if (wasOpen) startBaseline(overlay, state);

            new MutationObserver(() => {
                const open = isOpen(overlay);
                if (open === wasOpen) return;
                wasOpen = open;
                if (open) startBaseline(overlay, state);
                else {
                    stopSampling(state);
                    state.touched = false;
                }
            }).observe(overlay, { attributes: true, attributeFilter: ['class'] });

            // Delegated, so rows drawn after this still count; and only a trusted
            // event marks the form, which is what keeps the app's own filling out of
            // it - a value set from script raises no event at all, and a dispatched
            // one is not trusted.
            const markTouched = (event) => {
                if (!event.isTrusted) return;
                if (event.target instanceof Element && event.target.closest('[data-discard-ignore]')) return;
                state.touched = true;
            };
            overlay.addEventListener('input', markTouched);
            overlay.addEventListener('change', markTouched);
        };

        const requestClose = async (overlay, replay) => {
            asking = true;
            let agreed = false;
            try {
                agreed = await ask();
            } finally {
                asking = false;
            }
            if (!agreed) return;

            const state = states.get(overlay);
            if (state) state.touched = false;
            replaying = true;
            try {
                replay();
            } finally {
                replaying = false;
            }
        };

        /**
         * These modals are siblings in one flat list and stack by document order, so
         * the last open one is the one on top. It matters for Escape, which arrives
         * with no target: without this, an Escape aimed at a confirmation stacked over
         * a form would be answered by the form underneath it.
         */
        const topmostOpenOverlay = () => {
            const open = Array.from(document.querySelectorAll(overlaySelector)).filter(isOpen);
            return open.length ? open[open.length - 1] : null;
        };

        document.addEventListener('click', (event) => {
            if (replaying || asking) return;
            const target = event.target instanceof Element ? event.target : null;
            if (!target) return;
            const overlay = target.closest(overlaySelector);
            if (!overlay || !states.has(overlay) || !isOpen(overlay)) return;

            // The backdrop is the overlay itself; every other control has to say so.
            const control = target === overlay ? null : target.closest('[data-modal-dismiss]');
            if (!control && target !== overlay) return;
            if (!isDirty(overlay)) return;

            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();

            void requestClose(overlay, () => {
                if (control) control.click();
                else overlay.dispatchEvent(new MouseEvent('click', { bubbles: true }));
            });
        }, true);

        document.addEventListener('keydown', (event) => {
            if (replaying || asking) return;
            if (event.key !== 'Escape') return;
            const overlay = topmostOpenOverlay();
            if (!overlay || !states.has(overlay) || !isDirty(overlay)) return;

            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();

            void requestClose(overlay, () => document.dispatchEvent(
                new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
            ));
        }, true);

        document.querySelectorAll(overlaySelector).forEach(watch);

        // Closing is not the only way typed work is lost: switching section moves the
        // page out from under an open window, and a live refresh rebuilds the table
        // behind it. Both ask this before they go ahead.
        return {
            hasUnsavedWork: () => Array.from(states.keys()).some((overlay) => isOpen(overlay) && isDirty(overlay)),
        };
    };

    // iconButtonMarkup is not exported: only setIconButtonLabel calls it, and
    // neither dashboard used it directly.
    window.ForgecastUtils = Object.freeze({
        escapeHtml,
        setIconButtonLabel,
        truncateText,
        isStrongPassword,
        formatNotificationTime,
        installDiscardGuard,
    });
})();
