const activationToken = new URLSearchParams(window.location.hash.replace(/^#/, '')).get('token') || '';

const passwordIcons = {
    visible: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    hidden: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3l18 18"></path><path d="M10.6 10.7a3 3 0 0 0 4.2 4.2"></path><path d="M9.4 5.3A11.4 11.4 0 0 1 12 5c6.4 0 10 7 10 7a18.7 18.7 0 0 1-3 3.8"></path><path d="M6.6 6.7C3.9 8.5 2 12 2 12a18.1 18.1 0 0 0 5.4 5.5"></path></svg>',
};

const isStrongPassword = (password) => password.length >= 8
    && /[a-z]/.test(password)
    && /[A-Z]/.test(password)
    && /[0-9]/.test(password)
    && /[^A-Za-z0-9]/.test(password);

const showActivationFeedback = (message, type = 'error') => {
    const feedback = document.getElementById('activationFeedback');
    const text = feedback?.querySelector('.error-text');
    if (!feedback || !text) return;
    text.textContent = message;
    text.style.color = type === 'success' ? '#86efac' : '#fecaca';
    feedback.style.display = 'flex';
};

const setActivationLoading = (loading) => {
    const button = document.getElementById('activateAccountBtn');
    const text = button?.querySelector('.btn-text');
    const loader = button?.querySelector('.btn-loader');
    if (!button || !text || !loader) return;
    button.disabled = loading;
    text.style.display = loading ? 'none' : 'inline-block';
    loader.style.display = loading ? 'inline-block' : 'none';
};

const initializeActivation = async () => {
    const form = document.getElementById('activationForm');
    const hint = document.getElementById('activationHint');
    const username = document.getElementById('activationUsername');

    document.querySelectorAll('[data-toggle-password]').forEach((button) => {
        const input = document.getElementById(button.dataset.togglePassword);
        const icon = button.querySelector('.eye-icon');
        if (!input || !icon) return;
        const render = () => {
            const visible = input.type === 'text';
            icon.innerHTML = visible ? passwordIcons.visible : passwordIcons.hidden;
            button.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
        };
        render();
        button.addEventListener('click', () => {
            input.type = input.type === 'password' ? 'text' : 'password';
            render();
            input.focus();
        });
    });

    if (!/^[a-f0-9]{64}$/.test(activationToken)) {
        if (hint) hint.textContent = 'This activation link is invalid or incomplete.';
        return;
    }

    try {
        await fetch('api/auth/session.php', { cache: 'no-store' });
        const response = await fetch('api/auth/activation_status.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: activationToken }),
        });
        const result = await response.json();
        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Unable to use this activation link.');
        }

        if (username) username.value = result.account?.username || '';
        if (hint) {
            const email = result.account?.email ? ` (${result.account.email})` : '';
            hint.textContent = `Welcome, ${result.account?.full_name || 'user'}. Create your password to confirm your Gmail${email}.`;
        }
        if (form) form.hidden = false;
        document.getElementById('activationPassword')?.focus();
    } catch (error) {
        if (hint) hint.textContent = error.message || 'Unable to use this activation link.';
    }

    form?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const password = document.getElementById('activationPassword')?.value || '';
        const confirmPassword = document.getElementById('activationConfirmPassword')?.value || '';

        if (password !== confirmPassword) {
            showActivationFeedback('Passwords do not match.');
            return;
        }
        if (!isStrongPassword(password)) {
            showActivationFeedback('Use at least 8 characters with uppercase, lowercase, number, and special character.');
            return;
        }

        setActivationLoading(true);
        try {
            const response = await fetch('api/auth/activate_account.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token: activationToken, password, confirm_password: confirmPassword }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to activate this account.');
            }
            form.reset();
            form.hidden = true;

            const heading = document.querySelector('.form-header h1');
            if (heading) heading.textContent = 'Account Activated';
            if (hint) {
                hint.textContent = 'Your account is ready. You may close this tab and sign in from the device where you use FORGECAST.';
            }

            const signInLink = document.getElementById('activationSignInLink');
            if (signInLink) signInLink.hidden = true;

            document.title = 'Account Activated | FORGECAST';
            window.history.replaceState(null, '', 'activate_account.html');
        } catch (error) {
            showActivationFeedback(error.message || 'Unable to activate this account.');
        } finally {
            setActivationLoading(false);
        }
    });
};

document.addEventListener('DOMContentLoaded', initializeActivation);
