(() => {
    'use strict';

    const configuredBaseUrl = String(window.FORGECAST_APP_URL || '').trim();
    const localBaseUrl = configuredBaseUrl || 'http://forgecast.local';
    let fileRedirecting = false;
    let sessionRedirecting = false;

    if (window.location.protocol === 'file:') {
        const page = window.location.pathname.split('/').pop() || 'login.html';
        const suffix = `${window.location.search || ''}${window.location.hash || ''}`;
        window.location.replace(`${localBaseUrl.replace(/\/$/, '')}/${page}${suffix}`);
        fileRedirecting = true;
    }

    window.ForgecastApp = Object.freeze({
        baseUrl: localBaseUrl,
        isFileRedirecting: () => fileRedirecting,
    });

    const nativeFetch = window.fetch.bind(window);
    const csrfToken = () => {
        const cookie = document.cookie
            .split('; ')
            .find((entry) => entry.startsWith('XSRF-TOKEN='));
        return cookie ? decodeURIComponent(cookie.slice('XSRF-TOKEN='.length)) : '';
    };

    window.fetch = async (input, options = {}) => {
        const request = input instanceof Request ? input : null;
        const method = String(options.method || request?.method || 'GET').toUpperCase();
        const target = request?.url || String(input);
        const url = new URL(target, window.location.href);
        const sameOrigin = url.origin === window.location.origin;
        const headers = new Headers(request?.headers || undefined);
        new Headers(options.headers || undefined).forEach((value, key) => headers.set(key, value));

        if (sameOrigin && !['GET', 'HEAD', 'OPTIONS'].includes(method)) {
            const token = csrfToken();
            if (token) headers.set('X-CSRF-Token', token);
        }

        const response = await nativeFetch(input, {
            ...options,
            headers,
            credentials: sameOrigin ? 'same-origin' : options.credentials,
        });

        const currentPage = window.location.pathname.split('/').pop() || '';
        const isProtectedPage = ['dashboard_manager.html', 'dashboard_cashier.html'].includes(currentPage);
        if (sameOrigin && isProtectedPage && response.status === 401) {
            let payload = null;
            try {
                payload = await response.clone().json();
            } catch (error) {
                payload = null;
            }

            if (payload?.code === 'AUTH_SESSION_INVALID') {
                if (!sessionRedirecting) {
                    sessionRedirecting = true;
                    window.location.replace('login.html?session=expired');
                }

                return new Promise(() => {});
            }
        }

        return response;
    };
})();
