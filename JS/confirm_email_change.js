const emailChangeToken = new URLSearchParams(window.location.hash.replace(/^#/, '')).get('token') || '';

const showEmailChangeFeedback = (message) => {
    const feedback = document.getElementById('emailChangeFeedback');
    const text = feedback?.querySelector('.error-text');
    if (!feedback || !text) return;
    text.textContent = message;
    feedback.style.display = 'flex';
};

const setEmailChangeLoading = (loading) => {
    const button = document.getElementById('confirmEmailChangeBtn');
    const text = button?.querySelector('.btn-text');
    const loader = button?.querySelector('.btn-loader');
    if (!button || !text || !loader) return;
    button.disabled = loading;
    text.style.display = loading ? 'none' : 'inline-block';
    loader.style.display = loading ? 'inline-block' : 'none';
};

const initializeEmailChange = async () => {
    const hint = document.getElementById('emailChangeHint');
    const action = document.getElementById('emailChangeAction');
    const button = document.getElementById('confirmEmailChangeBtn');

    if (!/^[a-f0-9]{64}$/.test(emailChangeToken)) {
        if (hint) hint.textContent = 'This Gmail confirmation link is invalid or incomplete.';
        return;
    }

    try {
        await fetch('api/auth/session.php', { cache: 'no-store' });
        const response = await fetch('api/auth/email_change_status.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: emailChangeToken }),
        });
        const result = await response.json();
        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Unable to use this Gmail confirmation link.');
        }

        if (hint) {
            hint.textContent = `Confirm ${result.change?.new_email || 'this Gmail'} as the new sign-in and recovery address for ${result.change?.full_name || 'this account'}.`;
        }
        if (action) action.hidden = false;
    } catch (error) {
        if (hint) hint.textContent = error.message || 'Unable to use this Gmail confirmation link.';
    }

    button?.addEventListener('click', async () => {
        setEmailChangeLoading(true);
        try {
            const response = await fetch('api/auth/confirm_email_change.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token: emailChangeToken }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to confirm the new Gmail.');
            }

            if (action) action.hidden = true;
            const heading = document.querySelector('.form-header h1');
            if (heading) heading.textContent = 'Gmail Confirmed';
            if (hint) hint.textContent = 'Your new Gmail is now active and verified. All existing sessions were signed out; you may close this tab.';
            document.title = 'Gmail Confirmed | FORGECAST';
            window.history.replaceState(null, '', 'confirm_email_change.html');
        } catch (error) {
            showEmailChangeFeedback(error.message || 'Unable to confirm the new Gmail.');
        } finally {
            setEmailChangeLoading(false);
        }
    });
};

document.addEventListener('DOMContentLoaded', initializeEmailChange);
