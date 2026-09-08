const dashboardForMfaRole = (role) => {
    return role === 'cashier' ? 'dashboard_cashier.html' : 'dashboard_admin.html';
};

class MfaVerificationHandler {
    constructor() {
        this.form = document.getElementById('mfaVerificationForm');
        this.otpInput = document.getElementById('mfaOtp');
        this.otpError = document.getElementById('mfaOtpError');
        this.deliveryHint = document.getElementById('mfaDeliveryHint');
        this.verifyButton = document.getElementById('verifyMfaBtn');
        this.resendButton = document.getElementById('resendMfaBtn');
        this.backButton = document.getElementById('backToSignInBtn');
        this.errorPanel = document.getElementById('mfaError');
        this.errorText = this.errorPanel.querySelector('.error-text');
        this.resendTimer = null;
        this.method = 'email';
        this.maskedDestination = '';
        this.expiresIn = 300;

        this.form.addEventListener('submit', (event) => this.verify(event));
        this.otpInput.addEventListener('input', () => this.handleOtpInput());
        this.resendButton.addEventListener('click', () => this.resend());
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

            this.method = result.method;
            this.maskedDestination = result.delivery_hint;
            this.expiresIn = Number(result.expires_in || 300);
            this.updateDeliveryHint();
            this.startResendCooldown(result.resend_after || 0);
            this.form.setAttribute('aria-busy', 'false');
            this.otpInput.disabled = false;
            this.verifyButton.disabled = false;
            this.otpInput.focus();
        } catch (error) {
            this.form.setAttribute('aria-busy', 'false');
            this.showError('Unable to load the verification step. Return to sign in and try again.');
        }
    }

    updateDeliveryHint() {
        const channel = this.method === 'sms' ? 'text message' : 'Gmail';
        const minutes = Math.max(1, Math.ceil(this.expiresIn / 60));
        const expiryText = minutes === 1 ? '1 minute' : `${minutes} minutes`;
        this.deliveryHint.textContent = `Enter the 6-digit code sent through ${channel} to ${this.maskedDestination}. The code expires in ${expiryText}.`;
    }

    handleOtpInput() {
        this.otpInput.value = this.otpInput.value.replace(/\D/g, '').slice(0, 6);
        this.otpInput.classList.remove('error');
        this.otpError.textContent = '';
        this.hideError();
    }

    setVerifyLoading(loading) {
        const text = this.verifyButton.querySelector('.btn-text');
        const loader = this.verifyButton.querySelector('.btn-loader');
        this.verifyButton.disabled = loading;
        text.hidden = loading;
        loader.hidden = !loading;
    }

    startResendCooldown(seconds) {
        let remaining = Math.max(0, Number(seconds || 0));
        clearInterval(this.resendTimer);

        if (remaining <= 0) {
            this.resendButton.disabled = false;
            this.resendButton.textContent = 'Resend code';
            return;
        }

        this.resendButton.disabled = true;
        const update = () => {
            this.resendButton.textContent = `Resend in ${remaining}s`;
        };
        update();

        this.resendTimer = window.setInterval(() => {
            remaining -= 1;
            if (remaining <= 0) {
                clearInterval(this.resendTimer);
                this.resendTimer = null;
                this.resendButton.disabled = false;
                this.resendButton.textContent = 'Resend code';
                return;
            }
            update();
        }, 1000);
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
        const otp = this.otpInput.value.trim();
        if (!/^\d{6}$/.test(otp)) {
            this.otpInput.classList.add('error');
            this.otpError.textContent = 'Enter the complete 6-digit code.';
            this.otpInput.focus();
            return;
        }

        this.setVerifyLoading(true);
        this.hideError();
        try {
            const response = await fetch('api/auth/verify_mfa.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ otp }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to verify the security code.');
            }

            this.saveRememberedUsername();
            this.verifyButton.classList.add('login-btn-success');
            window.setTimeout(() => window.location.replace(result.redirect || 'dashboard_admin.html'), 250);
        } catch (error) {
            this.setVerifyLoading(false);
            this.showError(error.message || 'Unable to verify the security code.');
            this.otpInput.focus();
            this.otpInput.select();
        }
    }

    async resend() {
        this.hideError();
        this.resendButton.disabled = true;
        try {
            const response = await fetch('api/auth/resend_mfa.php', { method: 'POST' });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to resend the security code.');
            }

            this.maskedDestination = result.delivery_hint || this.maskedDestination;
            this.expiresIn = Number(result.expires_in || 300);
            this.updateDeliveryHint();
            this.startResendCooldown(result.resend_after || 60);
            this.otpInput.value = '';
            this.otpInput.focus();
        } catch (error) {
            this.showError(error.message || 'Unable to resend the security code.');
            this.resendButton.disabled = false;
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
