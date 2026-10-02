const dashboardForRole = (role) => {
    return role === 'cashier' ? 'dashboard_cashier.html' : 'dashboard_manager.html';
};

const redirectIfAuthenticated = async () => {
    try {
        const response = await fetch('api/auth/session.php', { cache: 'no-store' });
        const result = await response.json();

        if (result.authenticated && result.user?.role) {
            window.location.replace(result.user.must_change_password ? 'change_password.html' : dashboardForRole(result.user.role));
            return true;
        }
    } catch (error) {
        return false;
    }

    return false;
};

class LoginHandler {
    constructor() {
        this.form = document.getElementById('loginForm');
        this.usernameInput = document.getElementById('username');
        this.passwordInput = document.getElementById('password');
        this.loginBtn = document.getElementById('loginBtn');
        this.passwordToggle = document.getElementById('passwordToggle');
        this.rememberMeCheckbox = document.getElementById('rememberMe');
        this.usernameSuggestions = document.getElementById('usernameSuggestions');
        this.loginError = document.getElementById('loginError');
        this.errorText = this.loginError.querySelector('.error-text');
        this.eyeIcon = this.passwordToggle.querySelector('.eye-icon');
        this.cooldownTimer = null;

        this.setPasswordIcon(true);
        this.initializeEventListeners();
        this.loadRememberedUsername();

        const query = new URLSearchParams(window.location.search);
        if (query.get('session') === 'expired') {
            this.showLoginError('Your session expired. Please sign in again.');
            window.history.replaceState(null, '', window.location.pathname);
        }
    }

    setPasswordIcon(isHidden) {
        if (!this.eyeIcon) {
            return;
        }

        const eyeOpen = `
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"></path>
                <circle cx="12" cy="12" r="3"></circle>
            </svg>
        `;

        const eyeClosed = `
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 3l18 18"></path>
                <path d="M10.6 10.7a3 3 0 0 0 4.2 4.2"></path>
                <path d="M9.4 5.3A11.4 11.4 0 0 1 12 5c6.4 0 10 7 10 7a18.7 18.7 0 0 1-3 3.8"></path>
                <path d="M6.6 6.7C3.9 8.5 2 12 2 12a18.1 18.1 0 0 0 5.4 5.5"></path>
            </svg>
        `;

        this.eyeIcon.innerHTML = isHidden ? eyeClosed : eyeOpen;
    }

    initializeEventListeners() {
        this.form.addEventListener('submit', (event) => this.handleSubmit(event));
        this.passwordToggle.addEventListener('click', () => this.togglePasswordVisibility());

        this.usernameInput.addEventListener('input', () => this.clearFieldError('username'));
        this.passwordInput.addEventListener('input', () => this.clearFieldError('password'));
        this.usernameInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                this.passwordInput.focus();
            }
        });
    }

    togglePasswordVisibility() {
        const type = this.passwordInput.type === 'password' ? 'text' : 'password';
        this.passwordInput.type = type;
        const isHidden = type === 'password';
        this.setPasswordIcon(isHidden);
        this.passwordToggle.setAttribute('aria-label', isHidden ? 'Show password' : 'Hide password');
        this.passwordToggle.setAttribute('aria-pressed', String(!isHidden));
    }

    validateField(fieldId, value) {
        const errors = {
            username: {
                required: 'Username is required',
                minLength: 'Username must be at least 3 characters',
                pattern: 'Username can only contain letters, numbers, and underscores',
            },
            password: {
                required: 'Password is required',
                minLength: 'Password must be at least 4 characters',
            },
        };

        const fieldErrors = errors[fieldId];

        if (!value || value.trim() === '') {
            return fieldErrors.required;
        }

        if (fieldId === 'username') {
            if (value.length < 3) return fieldErrors.minLength;
            if (!/^[a-zA-Z0-9_]+$/.test(value)) return fieldErrors.pattern;
        }

        if (fieldId === 'password' && value.length < 4) {
            return fieldErrors.minLength;
        }

        return null;
    }

    showFieldError(fieldId, message) {
        const input = document.getElementById(fieldId);
        const errorElement = document.getElementById(`${fieldId}-error`);

        input.classList.add('error');
        errorElement.textContent = message;
    }

    clearFieldError(fieldId) {
        const input = document.getElementById(fieldId);
        const errorElement = document.getElementById(`${fieldId}-error`);

        input.classList.remove('error');
        errorElement.textContent = '';
        this.hideLoginError();
    }

    showLoginError(message) {
        this.errorText.textContent = message;
        this.loginError.hidden = false;
    }

    hideLoginError() {
        this.loginError.hidden = true;
        this.errorText.textContent = '';
    }

    setLoading(loading) {
        const btnText = this.loginBtn.querySelector('.btn-text');
        const btnLoader = this.loginBtn.querySelector('.btn-loader');

        this.loginBtn.disabled = loading;
        btnText.style.display = loading ? 'none' : 'inline-block';
        btnLoader.style.display = loading ? 'inline-block' : 'none';
    }

    startCooldown(seconds) {
        const btnText = this.loginBtn.querySelector('.btn-text');
        const btnLoader = this.loginBtn.querySelector('.btn-loader');
        let remaining = Math.max(1, Number(seconds || 0));

        clearInterval(this.cooldownTimer);
        this.loginBtn.disabled = true;
        btnLoader.style.display = 'none';
        btnText.style.display = 'inline-block';

        const updateButton = () => {
            const minutes = Math.floor(remaining / 60);
            const secondsPart = String(remaining % 60).padStart(2, '0');
            btnText.textContent = `TRY AGAIN IN ${minutes}:${secondsPart}`;
        };

        updateButton();

        this.cooldownTimer = setInterval(() => {
            remaining -= 1;

            if (remaining <= 0) {
                clearInterval(this.cooldownTimer);
                this.cooldownTimer = null;
                this.loginBtn.disabled = false;
                btnText.textContent = 'SIGN IN';
                return;
            }

            updateButton();
        }, 1000);
    }

    saveRememberedCredentials(username) {
        if (this.rememberMeCheckbox.checked) {
            localStorage.setItem('rememberedUsername', username);
            localStorage.setItem('rememberMe', 'true');
        } else {
            localStorage.removeItem('rememberedUsername');
            localStorage.removeItem('rememberMe');
        }
    }

    loadRememberedUsername() {
        const rememberedUsername = localStorage.getItem('rememberedUsername');
        const rememberMe = localStorage.getItem('rememberMe');

        if (rememberedUsername && rememberMe === 'true') {
            // the only suggestion is the name this browser was told to remember
            this.usernameSuggestions.replaceChildren(new Option('', rememberedUsername));
        }

        this.rememberMeCheckbox.checked = false;
        this.usernameInput.value = '';
        this.passwordInput.value = '';
    }

    async handleSubmit(event) {
        event.preventDefault();

        this.hideLoginError();
        this.clearFieldError('username');
        this.clearFieldError('password');

        const username = this.usernameInput.value.trim();
        const password = this.passwordInput.value;

        const usernameError = this.validateField('username', username);
        const passwordError = this.validateField('password', password);

        if (usernameError) {
            this.showFieldError('username', usernameError);
            this.usernameInput.focus();
            return;
        }

        if (passwordError) {
            this.showFieldError('password', passwordError);
            this.passwordInput.focus();
            return;
        }

        this.setLoading(true);

        try {
            const response = await fetch('api/auth/login.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                const loginError = new Error(result.message || 'Login failed.');
                loginError.cooldownSeconds = result.cooldown_seconds;
                throw loginError;
            }

            if (result.mfa_required) {
                sessionStorage.setItem('forgecastMfaUsername', username);
                sessionStorage.setItem('forgecastMfaRemember', this.rememberMeCheckbox.checked ? '1' : '0');
                window.location.replace(result.redirect || 'verify_mfa.html');
                return;
            }

            // The name the server confirmed, not the one that was typed: sign-in
            // wants the exact spelling, so remembering a near miss would hand this
            // browser a name that no longer works.
            this.saveRememberedCredentials((result.user && result.user.username) || username);
            this.loginBtn.classList.add('login-btn-success');

            setTimeout(() => {
                window.location.replace(result.redirect || 'dashboard_manager.html');
            }, 350);
        } catch (error) {
            this.setLoading(false);
            const message = error instanceof TypeError
                ? 'Connection failed. Open the configured FORGECAST URL and make sure Apache and MySQL are running.'
                : error.message || 'Unable to log in right now.';

            if (message.toLowerCase().includes('invalid username or password')) {
                this.showFieldError('password', message);
                this.hideLoginError();
            } else if (error.cooldownSeconds) {
                this.showFieldError('password', message);
                this.hideLoginError();
            } else {
                this.showLoginError(message);
            }

            this.passwordInput.focus();
            this.passwordInput.select();
        }
    }
}

if (!window.ForgecastApp.isFileRedirecting()) {
    let loginHandler = null;

    const initializeLogin = async () => {
        const redirected = await redirectIfAuthenticated();

        if (!redirected && !loginHandler) {
            loginHandler = new LoginHandler();
        }
    };

    document.addEventListener('DOMContentLoaded', initializeLogin);

    window.addEventListener('pageshow', async () => {
        await redirectIfAuthenticated();
    });
}
