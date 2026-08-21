class ForgotPasswordPage {
    constructor() {
        this.title = document.getElementById('recoveryTitle');
        this.subtitle = document.getElementById('recoverySubtitle');
        this.feedback = document.getElementById('forgotFeedback');
        this.accountForm = document.getElementById('forgotAccountForm');
        this.otpForm = document.getElementById('forgotOtpForm');
        this.resetForm = document.getElementById('forgotResetForm');
        this.sendOtpBtn = document.getElementById('sendOtpBtn');
        this.verifyOtpBtn = document.getElementById('verifyOtpBtn');
        this.resetPasswordBtn = document.getElementById('resetPasswordBtn');
        this.passwordToggleButtons = document.querySelectorAll('[data-toggle-password]');
        this.passwordIcons = {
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

        this.initializeEventListeners();
    }

    initializeEventListeners() {
        this.accountForm.addEventListener('submit', (event) => this.sendOtp(event));
        this.otpForm.addEventListener('submit', (event) => this.verifyOtp(event));
        this.resetForm.addEventListener('submit', (event) => this.resetPassword(event));
        this.initializePasswordToggles();
    }

    setPasswordToggleIcon(button, isHidden) {
        const icon = button.querySelector('.eye-icon');
        if (!icon) return;

        icon.innerHTML = isHidden ? this.passwordIcons.hidden : this.passwordIcons.visible;
        button.setAttribute('aria-label', isHidden ? 'Show password' : 'Hide password');
    }

    initializePasswordToggles() {
        this.passwordToggleButtons.forEach((button) => {
            const input = document.getElementById(button.dataset.togglePassword);

            if (!input) {
                return;
            }

            this.setPasswordToggleIcon(button, input.type === 'password');

            button.addEventListener('click', () => {
                input.type = input.type === 'password' ? 'text' : 'password';
                this.setPasswordToggleIcon(button, input.type === 'password');
                input.focus();
            });
        });
    }

    showStep(step) {
        const steps = {
            account: {
                title: 'Find Your Account',
                subtitle: 'Enter your Gmail or contact number. We will send the OTP to your registered Gmail.',
                form: this.accountForm,
            },
            otp: {
                title: 'Enter OTP',
                subtitle: 'Check your registered Gmail and enter the 6-digit OTP. The code expires in 5 minutes.',
                form: this.otpForm,
            },
            reset: {
                title: 'Create New Password',
                subtitle: 'Use a strong password with uppercase, lowercase, number, and special character.',
                form: this.resetForm,
            },
        };

        [this.accountForm, this.otpForm, this.resetForm].forEach((form) => {
            form.classList.remove('active');
        });

        this.title.textContent = steps[step].title;
        this.subtitle.textContent = steps[step].subtitle;
        steps[step].form.classList.add('active');
        this.showFeedback('');
    }

    showFeedback(message, type = '') {
        this.feedback.textContent = message;
        this.feedback.className = `forgot-feedback ${type}`.trim();
    }

    setButtonLoading(button, loading, defaultText) {
        button.disabled = loading;
        button.textContent = loading ? 'Please wait...' : defaultText;
    }

    isStrongPassword(password) {
        return password.length >= 8
            && /[a-z]/.test(password)
            && /[A-Z]/.test(password)
            && /[0-9]/.test(password)
            && /[^A-Za-z0-9]/.test(password);
    }

    async postJson(url, payload) {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Request failed.');
        }

        return result;
    }

    async sendOtp(event) {
        event.preventDefault();

        const formData = new FormData(this.accountForm);
        const payload = Object.fromEntries(formData.entries());
        payload.account_identifier = String(payload.account_identifier || '').trim();

        if (!payload.account_identifier) {
            this.showFeedback('Please enter your Gmail or contact number.', 'error');
            return;
        }

        this.setButtonLoading(this.sendOtpBtn, true, 'Send OTP');

        try {
            const result = await this.postJson('api/auth/send_password_otp.php', payload);
            this.showStep('otp');
            this.showFeedback(result.message, 'success');
        } catch (error) {
            this.showFeedback(error.message || 'Failed to send OTP.', 'error');
        } finally {
            this.setButtonLoading(this.sendOtpBtn, false, 'Send OTP');
        }
    }

    async verifyOtp(event) {
        event.preventDefault();

        const formData = new FormData(this.otpForm);
        const payload = Object.fromEntries(formData.entries());

        if (!/^\d{6}$/.test(String(payload.otp || ''))) {
            this.showFeedback('Please enter the 6-digit OTP.', 'error');
            return;
        }

        this.setButtonLoading(this.verifyOtpBtn, true, 'Verify OTP');

        try {
            const result = await this.postJson('api/auth/verify_password_otp.php', payload);
            this.showStep('reset');
            this.showFeedback(result.message, 'success');
        } catch (error) {
            this.showFeedback(error.message || 'Invalid OTP.', 'error');
        } finally {
            this.setButtonLoading(this.verifyOtpBtn, false, 'Verify OTP');
        }
    }

    async resetPassword(event) {
        event.preventDefault();

        const formData = new FormData(this.resetForm);
        const payload = Object.fromEntries(formData.entries());

        if (payload.password !== payload.confirm_password) {
            this.showFeedback('Passwords do not match.', 'error');
            return;
        }

        if (!this.isStrongPassword(String(payload.password || ''))) {
            this.showFeedback('Password must be at least 8 characters with uppercase, lowercase, number, and special character.', 'error');
            return;
        }

        this.setButtonLoading(this.resetPasswordBtn, true, 'Reset Password');

        try {
            const result = await this.postJson('api/auth/reset_password.php', payload);
            this.showFeedback(result.message, 'success');

            setTimeout(() => {
                window.location.replace('login.html');
            }, 1200);
        } catch (error) {
            this.showFeedback(error.message || 'Failed to reset password.', 'error');
        } finally {
            this.setButtonLoading(this.resetPasswordBtn, false, 'Reset Password');
        }
    }
}

const redirectAuthenticatedRecoveryUser = async () => {
    try {
        const response = await fetch('api/auth/session.php', { cache: 'no-store' });
        const result = await response.json();
        if (response.ok && result.authenticated && result.user?.role) {
            const dashboard = result.user.role === 'cashier'
                ? 'dashboard_cashier.html'
                : 'dashboard_admin.html';
            window.location.replace(result.user.must_change_password ? 'change_password.html' : dashboard);
            return true;
        }
    } catch (error) {
        // The recovery form remains available if the session check is unavailable.
    }
    return false;
};

if (!window.ForgecastApp.isFileRedirecting()) {
    document.addEventListener('DOMContentLoaded', async () => {
        if (await redirectAuthenticatedRecoveryUser()) return;
        new ForgotPasswordPage();
    });

    window.addEventListener('pageshow', (event) => {
        if (event.persisted) void redirectAuthenticatedRecoveryUser();
    });
}
