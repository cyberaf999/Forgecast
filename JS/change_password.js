const redirectLocalFileToXampp = () => {
    if (window.location.protocol !== 'file:') {
        return false;
    }

    window.location.href = 'http://localhost/Forgecast/change_password.html';
    return true;
};

const dashboardForRole = (role) => role === 'cashier' ? 'dashboard_cashier.html' : 'dashboard_admin.html';

const passwordIcons = {
    visible: `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        </svg>
    `,
    hidden: `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 3l18 18"></path>
            <path d="M10.6 10.7a3 3 0 0 0 4.2 4.2"></path>
            <path d="M9.4 5.3A11.4 11.4 0 0 1 12 5c6.4 0 10 7 10 7a18.7 18.7 0 0 1-3 3.8"></path>
            <path d="M6.6 6.7C3.9 8.5 2 12 2 12a18.1 18.1 0 0 0 5.4 5.5"></path>
        </svg>
    `,
};

const isStrongPassword = (password) => password.length >= 8
    && /[a-z]/.test(password)
    && /[A-Z]/.test(password)
    && /[0-9]/.test(password)
    && /[^A-Za-z0-9]/.test(password);

const setPasswordIcon = (button, input) => {
    const icon = button.querySelector('.eye-icon');
    if (!icon) return;

    const visible = input.type === 'text';
    icon.innerHTML = visible ? passwordIcons.visible : passwordIcons.hidden;
    button.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
};

const showFeedback = (message, type = 'error') => {
    const feedback = document.getElementById('changePasswordFeedback');
    const text = feedback?.querySelector('.error-text');
    if (!feedback || !text) return;

    text.textContent = message;
    text.style.color = type === 'success' ? '#86efac' : '#fecaca';
    feedback.style.display = 'flex';
};

const hideFeedback = () => {
    const feedback = document.getElementById('changePasswordFeedback');
    if (feedback) feedback.style.display = 'none';
};

const setLoading = (loading) => {
    const button = document.getElementById('changePasswordBtn');
    const text = button?.querySelector('.btn-text');
    const loader = button?.querySelector('.btn-loader');
    if (!button || !text || !loader) return;

    button.disabled = loading;
    text.style.display = loading ? 'none' : 'inline-block';
    loader.style.display = loading ? 'inline-block' : 'none';
};

const initialize = async () => {
    try {
        const response = await fetch('api/auth/session.php', { cache: 'no-store' });
        const result = await response.json();

        if (!result.authenticated) {
            window.location.replace('login.html');
            return;
        }

        if (!result.user?.must_change_password) {
            window.location.replace(dashboardForRole(result.user?.role));
            return;
        }
    } catch (error) {
        window.location.replace('login.html');
        return;
    }

    document.querySelectorAll('[data-toggle-password]').forEach((button) => {
        const input = document.getElementById(button.dataset.togglePassword);
        if (!input) return;

        setPasswordIcon(button, input);
        button.addEventListener('click', () => {
            input.type = input.type === 'password' ? 'text' : 'password';
            setPasswordIcon(button, input);
            input.focus();
        });
    });

    document.getElementById('changePasswordForm')?.addEventListener('submit', async (event) => {
        event.preventDefault();
        hideFeedback();

        const password = document.getElementById('newPassword')?.value || '';
        const confirmPassword = document.getElementById('confirmPassword')?.value || '';

        if (password !== confirmPassword) {
            showFeedback('Passwords do not match.');
            return;
        }

        if (!isStrongPassword(password)) {
            showFeedback('Password must be at least 8 characters with uppercase, lowercase, number, and special character.');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('api/auth/change_initial_password.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password, confirm_password: confirmPassword }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to change password.');
            }

            showFeedback(result.message || 'Password changed successfully.', 'success');
            window.setTimeout(() => {
                window.location.replace(result.redirect || 'dashboard_admin.html');
            }, 450);
        } catch (error) {
            showFeedback(error.message || 'Failed to change password.');
        } finally {
            setLoading(false);
        }
    });
};

if (!redirectLocalFileToXampp()) {
    document.addEventListener('DOMContentLoaded', initialize);
}

