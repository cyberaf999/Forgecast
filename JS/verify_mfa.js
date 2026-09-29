const dashboardForMfaRole = (role) => {
    return role === 'cashier' ? 'dashboard_cashier.html' : 'dashboard_manager.html';
};

// The second sign-in step: the 6-digit code from the user's authenticator app,
// or one of their one-use backup codes when the phone is not at hand.
class MfaVerificationHandler {
    constructor() {
        this.form = document.getElementById('mfaVerificationForm');
        this.codeInput = document.getElementById('mfaOtp');
        this.codeLabel = document.getElementById('mfaOtpLabel');
        this.codeError = document.getElementById('mfaOtpError');
        this.hint = document.getElementById('mfaDeliveryHint');
        this.verifyButton = document.getElementById('verifyMfaBtn');
        this.backupButton = document.getElementById('useBackupCodeBtn');
        this.backButton = document.getElementById('backToSignInBtn');
        this.errorPanel = document.getElementById('mfaError');
        this.errorText = this.errorPanel.querySelector('.error-text');
        this.usingBackupCode = false;

        this.form.addEventListener('submit', (event) => this.verify(event));
        this.codeInput.addEventListener('input', () => this.handleInput());
        this.backupButton.addEventListener('click', () => this.setBackupMode(!this.usingBackupCode));
        this.backButton.addEventListener('click', () => this.backToSignIn());
    }

    async initialize() {
        try {
            const sessionResponse = await fetch('api/auth/session.php', { cache: 'no-store' });
            const sessionResult = await sessionResponse.json();
            if (sessionResult.authenticated && sessionResult.user?.role) {
                const redirect = sessionResult.user.must_change_password
                    ? 'change_password.html'
                    : dashboardForMfaRole(sessionResult.user.role);
                window.location.replace(redirect);
                return;
            }

            const response = await fetch('api/auth/mfa_pending.php', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success || !result.pending) {
                this.clearSignInIntent();
                window.location.replace('login.html');
                return;
            }

            this.setBackupMode(false);
            this.form.setAttribute('aria-busy', 'false');
            this.codeInput.disabled = false;
            this.verifyButton.disabled = false;
            this.backupButton.disabled = false;
            this.codeInput.focus();
        } catch (error) {
            this.form.setAttribute('aria-busy', 'false');
            this.showError('Unable to load the verification step. Return to sign in and try again.');
        }
    }

    setBackupMode(useBackup) {
        this.usingBackupCode = useBackup;
        this.codeInput.value = '';
        this.codeInput.classList.remove('error');
        this.codeError.textContent = '';
        this.hideError();
        if (useBackup) {
            this.codeLabel.textContent = 'Backup code';
            this.codeInput.inputMode = 'text';
            this.codeInput.autocomplete = 'off';
            this.codeInput.maxLength = 9;
            this.codeInput.placeholder = 'abcd-2345';
            this.hint.textContent = 'Enter one of the backup codes you saved when you set up the authenticator app. Each code works once.';
            this.backupButton.textContent = 'Use the authenticator app instead';
        } else {
            this.codeLabel.textContent = 'Authenticator code';
            this.codeInput.inputMode = 'numeric';
            this.codeInput.autocomplete = 'one-time-code';
            this.codeInput.maxLength = 6;
            this.codeInput.placeholder = '000000';
            this.hint.textContent = 'Open your authenticator app and enter the 6-digit code shown for Forgecast.';
            this.backupButton.textContent = 'Use a backup code instead';
        }
        if (!this.codeInput.disabled) this.codeInput.focus();
    }

    handleInput() {
        if (!this.usingBackupCode) {
            this.codeInput.value = this.codeInput.value.replace(/\D/g, '').slice(0, 6);
        }
        this.codeInput.classList.remove('error');
        this.codeError.textContent = '';
        this.hideError();
    }

    setVerifyLoading(loading) {
        const text = this.verifyButton.querySelector('.btn-text');
        const loader = this.verifyButton.querySelector('.btn-loader');
        this.verifyButton.disabled = loading;
        text.hidden = loading;
        loader.hidden = !loading;
    }

    showError(message) {
        this.errorText.textContent = message;
        this.errorPanel.hidden = false;
    }

    hideError() {
        this.errorText.textContent = '';
        this.errorPanel.hidden = true;
    }

    saveRememberedUsername() {
        const username = sessionStorage.getItem('forgecastMfaUsername') || '';
        const remember = sessionStorage.getItem('forgecastMfaRemember') === '1';

        if (remember && username) {
            localStorage.setItem('rememberedUsername', username);
            localStorage.setItem('rememberMe', 'true');
        } else {
            localStorage.removeItem('rememberedUsername');
            localStorage.removeItem('rememberMe');
        }

        this.clearSignInIntent();
    }

    clearSignInIntent() {
        sessionStorage.removeItem('forgecastMfaUsername');
        sessionStorage.removeItem('forgecastMfaRemember');
    }

    async verify(event) {
        event.preventDefault();
        const code = this.codeInput.value.trim();
        const valid = this.usingBackupCode
            ? /^[a-z0-9]{4}[\s-]?[a-z0-9]{4}$/i.test(code)
            : /^\d{6}$/.test(code);
        if (!valid) {
            this.codeInput.classList.add('error');
            this.codeError.textContent = this.usingBackupCode
                ? 'Enter a backup code, for example abcd-2345.'
                : 'Enter the 6-digit code from your authenticator app.';
            this.codeInput.focus();
            return;
        }

        this.setVerifyLoading(true);
        this.hideError();
        try {
            const response = await fetch('api/auth/verify_mfa.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                const error = new Error(result.message || 'Unable to verify the code.');
                error.restart = Boolean(result.restart) || response.status === 409;
                throw error;
            }

            this.saveRememberedUsername();
            this.verifyButton.classList.add('login-btn-success');
            window.setTimeout(() => window.location.replace(result.redirect || 'dashboard_manager.html'), 250);
        } catch (error) {
            this.setVerifyLoading(false);
            this.showError(error.message || 'Unable to verify the code.');
            if (error.restart) {
                this.codeInput.disabled = true;
                this.verifyButton.disabled = true;
                this.backupButton.disabled = true;
                this.backButton.focus();
                return;
            }
            this.codeInput.focus();
            this.codeInput.select();
        }
    }

    async backToSignIn() {
        this.backButton.disabled = true;
        this.clearSignInIntent();
        try {
            await fetch('api/auth/logout.php', { method: 'POST' });
        } finally {
            window.location.replace('login.html');
        }
    }
}

if (!window.ForgecastApp.isFileRedirecting()) {
    document.addEventListener('DOMContentLoaded', () => {
        const handler = new MfaVerificationHandler();
        handler.initialize();
    });
}
