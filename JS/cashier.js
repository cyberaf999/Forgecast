if (!window.ForgecastApp.isFileRedirecting()) {
document.addEventListener('DOMContentLoaded', () => {
    const cashierMenuItems = document.querySelectorAll('.cashier-menu-item');
    const cashierUserMenu = document.querySelector('.cashier-user-menu');
    const cashierUserMenuBtn = document.getElementById('cashierUserMenuBtn');
    const cashierUserDropdown = document.getElementById('cashierUserDropdown');
    const cashierAvatarInitial = document.getElementById('cashierAvatarInitial');
    const cashierProfileName = document.getElementById('cashierProfileName');
    const cashierProfileRole = document.getElementById('cashierProfileRole');
    const cashierDropdownName = document.getElementById('cashierDropdownName');
    const cashierDropdownUsername = document.getElementById('cashierDropdownUsername');
    const cashierDropdownAvatarInitial = document.getElementById('cashierDropdownAvatarInitial');
    const openCashierProfileBtn = document.getElementById('openCashierProfileBtn');
    const toggleCashierThemeBtn = document.getElementById('toggleCashierThemeBtn');
    const cashierThemeLabel = document.getElementById('cashierThemeLabel');
    const cashierThemeIcon = document.getElementById('cashierThemeIcon');
    const openCashierPasswordBtn = document.getElementById('openCashierPasswordBtn');
    const cashierPasswordModal = document.getElementById('cashierPasswordModal');
    const cancelCashierPasswordBtn = document.getElementById('cancelCashierPasswordBtn');
    const cashierPasswordForm = document.getElementById('cashierPasswordForm');
    const cashierCurrentPassword = document.getElementById('cashierCurrentPassword');
    const cashierNewPassword = document.getElementById('cashierNewPassword');
    const cashierConfirmPassword = document.getElementById('cashierConfirmPassword');
    const cashierPasswordFeedback = document.getElementById('cashierPasswordFeedback');
    const saveCashierPasswordBtn = document.getElementById('saveCashierPasswordBtn');
    const cashierProfileModal = document.getElementById('cashierProfileModal');
    const cancelCashierProfileBtn = document.getElementById('cancelCashierProfileBtn');
    const cashierProfileForm = document.getElementById('cashierProfileForm');
    const cashierProfileAvatarPreview = document.getElementById('cashierProfileAvatarPreview');
    const cashierProfileNameInput = document.getElementById('cashierProfileNameInput');
    const cashierProfileUsernameInput = document.getElementById('cashierProfileUsernameInput');
    const cashierProfileEmailInput = document.getElementById('cashierProfileEmailInput');
    const cashierProfileContactInput = document.getElementById('cashierProfileContactInput');
    const changeCashierEmailBtn = document.getElementById('changeCashierEmailBtn');
    const changeCashierContactBtn = document.getElementById('changeCashierContactBtn');

    cashierProfileNameInput?.addEventListener('input', () => {
        const sanitizedName = cashierProfileNameInput.value
            .replace(/[^\p{L}\p{M} .'-]/gu, '')
            .replace(/\s{2,}/g, ' ');
        if (cashierProfileNameInput.value !== sanitizedName) cashierProfileNameInput.value = sanitizedName;
    });

    cashierProfileContactInput?.addEventListener('input', () => {
        const digits = cashierProfileContactInput.value.replace(/\D/g, '').slice(0, 11);
        if (cashierProfileContactInput.value !== digits) cashierProfileContactInput.value = digits;
    });
    const cashierSensitiveConfirmModal = document.getElementById('cashierSensitiveConfirmModal');
    const cashierSensitivePasswordInput = document.getElementById('cashierSensitivePasswordInput');
    const cashierSensitivePasswordFeedback = document.getElementById('cashierSensitivePasswordFeedback');
    const cancelCashierSensitiveBtn = document.getElementById('cancelCashierSensitiveBtn');
    const confirmCashierSensitiveBtn = document.getElementById('confirmCashierSensitiveBtn');
    const cashierProfileFeedback = document.getElementById('cashierProfileFeedback');
    const cashierProfileHelper = document.getElementById('cashierProfileHelper');
    const saveCashierProfileBtn = document.getElementById('saveCashierProfileBtn');
    const logoutBtn = document.getElementById('cashierLogoutBtn');
    const headerLabel = document.querySelector('.cashier-header-label');
    const headerTitle = document.querySelector('.cashier-header-title');
    const cashierHeaderDate = document.getElementById('cashierHeaderDate');
    const cashierNotificationBtn = document.getElementById('cashierNotificationBtn');
    const cashierNotificationBadge = document.getElementById('cashierNotificationBadge');
    const cashierNotificationDropdown = document.getElementById('cashierNotificationDropdown');
    const cashierNotificationList = document.getElementById('cashierNotificationList');
    const cashierMarkAllNotificationsRead = document.getElementById('cashierMarkAllNotificationsRead');
    const cashierClearNotifications = document.getElementById('cashierClearNotifications');
    const panels = {
        sales: document.getElementById('salesPanel'),
        products: document.getElementById('productsPanel'),
        returns: document.getElementById('returnsPanel'),
        transactions: document.getElementById('transactionsPanel'),
    };

    const salesProductSearch = document.getElementById('salesProductSearch');
    const salesProductsList = document.getElementById('salesProductsList');
    const saleTypeButtons = document.querySelectorAll('[data-sale-type]');
    const cartItems = document.getElementById('cartItems');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const togglePaymentDetailsBtn = document.getElementById('togglePaymentDetailsBtn');
    const cartPaymentDetails = document.getElementById('cartPaymentDetails');
    const cartPaymentDrawer = togglePaymentDetailsBtn?.closest('.cart-payment-drawer');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const discountTypeInput = document.getElementById('discountTypeInput');
    const discountValueInput = document.getElementById('discountValueInput');
    const discountValueLabel = document.getElementById('discountValueLabel');
    const discountReasonField = document.getElementById('discountReasonField');
    const discountReasonLabel = document.getElementById('discountReasonLabel');
    const discountReasonInput = document.getElementById('discountReasonInput');
    const cartDiscountRow = document.getElementById('cartDiscountRow');
    const cartDiscount = document.getElementById('cartDiscount');
    const cartTotal = document.getElementById('cartTotal');
    const cartChangeLabel = document.getElementById('cartChangeLabel');
    const cartChange = document.getElementById('cartChange');
    const cashReceivedInput = document.getElementById('cashReceivedInput');
    const exactAmountBtn = document.getElementById('exactAmountBtn');
    const saleFeedback = document.getElementById('saleFeedback');
    const completeSaleBtn = document.getElementById('completeSaleBtn');
    const receiptModal = document.getElementById('receiptModal');
    const receiptModalTitle = document.getElementById('receiptModalTitle');
    const receiptPreview = document.getElementById('receiptPreview');
    const closeReceiptBtn = document.getElementById('closeReceiptBtn');
    const printReceiptBtn = document.getElementById('printReceiptBtn');
    const receiptActions = printReceiptBtn?.closest('.receipt-actions');

    const productsTableBody = document.getElementById('productsTableBody');
    const productsStatus = document.getElementById('productsStatus');
    const productSearchInput = document.getElementById('productSearchInput');
    const productCategoryFilter = document.getElementById('productCategoryFilter');
    const productCount = document.getElementById('productCount');
    const lowStockCount = document.getElementById('lowStockCount');
    const outStockCount = document.getElementById('outStockCount');
    const transactionTabs = document.querySelectorAll('[data-transaction-tab]');
    const transactionSearchInput = document.getElementById('transactionSearchInput');
    const transactionDateFilter = document.getElementById('transactionDateFilter');
    const transactionsStatus = document.getElementById('transactionsStatus');
    const transactionsTableHead = document.getElementById('transactionsTableHead');
    const transactionsTableBody = document.getElementById('transactionsTableBody');
    const returnReceiptSearch = document.getElementById('returnReceiptSearch');
    const returnReceiptSuggestions = document.getElementById('returnReceiptSuggestions');
    const returnFeedback = document.getElementById('returnFeedback');
    const returnReceiptSummary = document.getElementById('returnReceiptSummary');
    const returnReceiptNo = document.getElementById('returnReceiptNo');
    const returnReceiptDate = document.getElementById('returnReceiptDate');
    const returnReceiptTotal = document.getElementById('returnReceiptTotal');
    const returnTotalAmount = document.getElementById('returnTotalAmount');
    const returnItemsWrap = document.getElementById('returnItemsWrap');
    const returnItemsTableBody = document.getElementById('returnItemsTableBody');
    const returnActions = document.getElementById('returnActions');
    const clearReturnBtn = document.getElementById('clearReturnBtn');
    const processReturnBtn = document.getElementById('processReturnBtn');

    let products = [];
    let cart = [];
    let saleMode = 'retail';
    let transactions = [];
    let returnTransactions = [];
    let currentReturnSale = null;
    let activeReceiptSale = null;
    let returnSuggestionTimer = null;
    let activeTransactionTab = 'sales';
    let cashierProfileSensitiveUnlocked = false;
    let cashierProfileSensitivePassword = '';
    let pendingSensitiveField = null;
    let pendingSensitiveAction = 'unlock';
    let activeSection = 'sales';
    let productsLoading = false;
    let transactionsLoading = false;
    let saleModeSwitching = false;
    let currentCashierUser = null;
    const cashierProductsPageSize = 10;
    let cashierProductsPage = 1;
    const cashierTransactionsPageSize = 10;
    let cashierTransactionsPage = 1;
    let cashierTransactionsTotalPages = 1;
    let cashierTransactionsTotalRows = 0;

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

    const sectionTitles = {
        sales: 'Point of Sale',
        products: 'Products',
        returns: 'Returns',
        transactions: 'Transactions',
    };

    const applyCashierTheme = (theme) => {
        const normalized = theme === 'light' ? 'light' : 'dark';
        document.body.classList.toggle('cashier-light-theme', normalized === 'light');
        localStorage.setItem('forgecastCashierTheme', normalized);
        if (cashierThemeLabel) {
            cashierThemeLabel.textContent = normalized === 'light' ? 'Light Mode' : 'Dark Mode';
        }
        cashierThemeIcon?.setAttribute('href', normalized === 'light' ? '#icon-sun' : '#icon-moon');
        toggleCashierThemeBtn?.classList.toggle('active', normalized === 'light');
        toggleCashierThemeBtn?.setAttribute('aria-pressed', normalized === 'light' ? 'true' : 'false');
    };

    applyCashierTheme(localStorage.getItem('forgecastCashierTheme') || 'dark');

    const updateCashierHeaderDate = () => {
        if (!cashierHeaderDate) return;

        cashierHeaderDate.textContent = new Date().toLocaleString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const formatRoleLabel = (role) => {
        const normalized = String(role || '').toLowerCase();
        if (normalized === 'admin') return 'Administrator';
        if (normalized === 'cashier') return 'Cashier';
        return role || 'Cashier';
    };

    const getProfileInitials = (name, fallback = 'C') => {
        const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
        if (!parts.length) return fallback;
        return parts.slice(0, 2).map((part) => part[0]?.toUpperCase() || '').join('') || fallback;
    };

    const updateCashierIdentity = (profile = {}) => {
        currentCashierUser = { ...(currentCashierUser || {}), ...profile };
        const displayName = currentCashierUser.full_name || currentCashierUser.username || 'Cashier';
        const username = currentCashierUser.username || 'cashier';
        const role = formatRoleLabel(currentCashierUser.role || 'cashier');
        const initials = getProfileInitials(displayName, 'C');

        if (cashierAvatarInitial) cashierAvatarInitial.textContent = initials;
        if (cashierDropdownAvatarInitial) cashierDropdownAvatarInitial.textContent = initials;
        if (cashierProfileAvatarPreview) cashierProfileAvatarPreview.textContent = initials;
        if (cashierProfileName) cashierProfileName.textContent = displayName;
        if (cashierProfileRole) cashierProfileRole.textContent = role;
        if (cashierDropdownName) cashierDropdownName.textContent = displayName;
        if (cashierDropdownUsername) cashierDropdownUsername.textContent = username;
        if (cashierProfileNameInput) cashierProfileNameInput.value = displayName;
        if (cashierProfileUsernameInput) cashierProfileUsernameInput.value = username;
        if (cashierProfileEmailInput) cashierProfileEmailInput.value = currentCashierUser.email || '';
        if (cashierProfileContactInput) cashierProfileContactInput.value = currentCashierUser.contact_number || '';
        if (cashierProfileHelper) {
            cashierProfileHelper.textContent = currentCashierUser.pending_email
                ? `Waiting for confirmation from ${currentCashierUser.pending_email}. Your current Gmail remains active.`
                : 'Name can be edited anytime. A new Gmail becomes active only after confirmation.';
        }
    };

    const loadCashierProfile = async () => {
        try {
            const response = await fetch('api/users/profile.php', { cache: 'no-store' });
            const result = await response.json();
            if (response.ok && result.success && result.profile) {
                updateCashierIdentity(result.profile);
            }
        } catch (error) {
            // Session check still protects the page; profile details can quietly fall back.
        }
    };

    const lockCashierProfileSensitiveFields = () => {
        cashierProfileSensitiveUnlocked = false;
        if (cashierProfileEmailInput) cashierProfileEmailInput.readOnly = true;
        if (cashierProfileContactInput) cashierProfileContactInput.readOnly = true;
        cashierProfileSensitivePassword = '';
        pendingSensitiveField = null;
        pendingSensitiveAction = 'unlock';
        changeCashierEmailBtn?.classList.remove('active');
        changeCashierContactBtn?.classList.remove('active');
    };

    const unlockCashierProfileSensitiveFields = (field = 'email') => {
        cashierProfileSensitiveUnlocked = true;
        if (field === 'email' && cashierProfileEmailInput) {
            cashierProfileEmailInput.readOnly = false;
            cashierProfileEmailInput.focus();
            changeCashierEmailBtn?.classList.add('active');
        }
        if (field === 'contact' && cashierProfileContactInput) {
            cashierProfileContactInput.readOnly = false;
            cashierProfileContactInput.focus();
            changeCashierContactBtn?.classList.add('active');
        }
    };

    const openSensitiveConfirmModal = (field = 'email', action = 'unlock') => {
        pendingSensitiveField = field;
        pendingSensitiveAction = action;
        if (cashierSensitivePasswordInput) cashierSensitivePasswordInput.value = '';
        if (cashierSensitivePasswordFeedback) {
            cashierSensitivePasswordFeedback.textContent = '';
            cashierSensitivePasswordFeedback.className = 'cashier-profile-feedback';
        }
        cashierSensitiveConfirmModal?.classList.add('active');
        cashierSensitiveConfirmModal?.setAttribute('aria-hidden', 'false');
        setTimeout(() => cashierSensitivePasswordInput?.focus(), 0);
    };

    const closeSensitiveConfirmModal = () => {
        cashierSensitiveConfirmModal?.classList.remove('active');
        cashierSensitiveConfirmModal?.setAttribute('aria-hidden', 'true');
        pendingSensitiveField = null;
        pendingSensitiveAction = 'unlock';
    };

    const confirmSensitiveProfileChange = async () => {
        const password = cashierSensitivePasswordInput?.value || '';
        if (!password) {
            if (cashierSensitivePasswordFeedback) {
                cashierSensitivePasswordFeedback.textContent = 'Password is required.';
                cashierSensitivePasswordFeedback.className = 'cashier-profile-feedback error';
            }
            cashierSensitivePasswordInput?.focus();
            return;
        }

        const originalLabel = confirmCashierSensitiveBtn?.innerHTML;
        if (confirmCashierSensitiveBtn) {
            confirmCashierSensitiveBtn.disabled = true;
            confirmCashierSensitiveBtn.textContent = 'Checking...';
        }

        try {
            const response = await fetch('api/users/verify_password.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ current_password: password }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Password is incorrect.');
            }

            const fieldToUnlock = pendingSensitiveField || 'email';
            const actionAfterConfirm = pendingSensitiveAction;
            cashierProfileSensitivePassword = password;
            unlockCashierProfileSensitiveFields(fieldToUnlock);
            closeSensitiveConfirmModal();

            if (actionAfterConfirm === 'save') {
                setTimeout(() => cashierProfileForm?.requestSubmit(), 0);
            }
        } catch (error) {
            if (cashierSensitivePasswordFeedback) {
                cashierSensitivePasswordFeedback.textContent = error.message || 'Password is incorrect.';
                cashierSensitivePasswordFeedback.className = 'cashier-profile-feedback error';
            }
            cashierSensitivePasswordInput?.focus();
            cashierSensitivePasswordInput?.select();
        } finally {
            if (confirmCashierSensitiveBtn) {
                confirmCashierSensitiveBtn.disabled = false;
                confirmCashierSensitiveBtn.innerHTML = originalLabel || 'Continue';
            }
        }
    };

    const openCashierProfileModal = () => {
        updateCashierIdentity(currentCashierUser || {});
        lockCashierProfileSensitiveFields();
        if (cashierProfileFeedback) {
            cashierProfileFeedback.textContent = '';
            cashierProfileFeedback.className = 'cashier-profile-feedback';
        }
        cashierProfileModal?.classList.add('active');
        cashierProfileModal?.setAttribute('aria-hidden', 'false');
        cashierProfileNameInput?.focus();
    };

    const closeCashierProfileModal = () => {
        cashierProfileModal?.classList.remove('active');
        cashierProfileModal?.setAttribute('aria-hidden', 'true');
        lockCashierProfileSensitiveFields();
    };

    const isStrongPassword = (password) => [...password].length >= 15 && [...password].length <= 128;

    const openCashierPasswordModal = () => {
        cashierPasswordForm?.reset();
        if (cashierPasswordFeedback) {
            cashierPasswordFeedback.textContent = '';
            cashierPasswordFeedback.className = 'cashier-profile-feedback';
        }
        cashierPasswordModal?.classList.add('active');
        cashierPasswordModal?.setAttribute('aria-hidden', 'false');
        cashierCurrentPassword?.focus();
    };

    const closeCashierPasswordModal = () => {
        cashierPasswordModal?.classList.remove('active');
        cashierPasswordModal?.setAttribute('aria-hidden', 'true');
    };

    const closeCashierUserDropdown = () => {
        if (!cashierUserDropdown || !cashierUserMenuBtn) return;

        cashierUserDropdown.hidden = true;
        cashierUserMenuBtn.setAttribute('aria-expanded', 'false');
    };

    const toggleCashierUserDropdown = () => {
        if (!cashierUserDropdown || !cashierUserMenuBtn) return;

        const isOpen = !cashierUserDropdown.hidden;
        cashierUserDropdown.hidden = isOpen;
        cashierUserMenuBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        if (!isOpen) {
            window.requestAnimationFrame(() => cashierUserDropdown.querySelector('[role="menuitem"]')?.focus());
        }
    };

    let cashierNotifications = [];
    let cashierNotificationUnreadCount = 0;
    let cashierNotificationsLoading = false;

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

    const updateCashierNotificationBadge = () => {
        if (!cashierNotificationBadge) return;
        cashierNotificationBadge.hidden = cashierNotificationUnreadCount <= 0;
        cashierNotificationBadge.textContent = cashierNotificationUnreadCount > 99 ? '99+' : String(cashierNotificationUnreadCount);
        cashierNotificationBtn?.setAttribute('aria-label', cashierNotificationUnreadCount > 0
            ? `Notifications, ${cashierNotificationUnreadCount} unread`
            : 'Notifications');
        if (cashierMarkAllNotificationsRead) cashierMarkAllNotificationsRead.disabled = cashierNotificationUnreadCount <= 0;
        if (cashierClearNotifications) cashierClearNotifications.disabled = cashierNotifications.length <= 0;
    };

    const renderCashierNotifications = () => {
        updateCashierNotificationBadge();
        if (!cashierNotificationList) return;
        if (!cashierNotifications.length) {
            cashierNotificationList.innerHTML = '<div class="cashier-notification-empty">You have no notifications.</div>';
            return;
        }

        cashierNotificationList.innerHTML = cashierNotifications.map((notification) => `
            <button type="button" class="cashier-notification-item${notification.is_read ? '' : ' unread'}" data-cashier-notification-id="${Number(notification.id)}">
                <span class="cashier-notification-severity ${escapeHtml(notification.severity || 'info')}" aria-hidden="true"></span>
                <span class="cashier-notification-copy">
                    <strong>${escapeHtml(notification.title || 'Notification')}</strong>
                    <span>${escapeHtml(notification.message || '')}</span>
                    <time datetime="${escapeHtml(notification.created_at || '')}">${escapeHtml(formatNotificationTime(notification.created_at))}</time>
                </span>
            </button>
        `).join('');
    };

    const loadCashierNotifications = async () => {
        if (cashierNotificationsLoading || !cashierNotificationList) return;
        cashierNotificationsLoading = true;
        try {
            const response = await fetch('api/notifications/list.php?limit=20', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load notifications.');
            cashierNotifications = Array.isArray(result.notifications) ? result.notifications : [];
            cashierNotificationUnreadCount = Math.max(0, Number(result.unread_count || 0));
            renderCashierNotifications();
        } catch (error) {
            if (!cashierNotifications.length) {
                cashierNotificationList.innerHTML = '<div class="cashier-notification-empty">Unable to load notifications.</div>';
            }
        } finally {
            cashierNotificationsLoading = false;
        }
    };

    const closeCashierNotificationDropdown = () => {
        if (!cashierNotificationDropdown || !cashierNotificationBtn) return;
        cashierNotificationDropdown.hidden = true;
        cashierNotificationBtn.setAttribute('aria-expanded', 'false');
    };

    const toggleCashierNotificationDropdown = () => {
        if (!cashierNotificationDropdown || !cashierNotificationBtn) return;
        const willOpen = cashierNotificationDropdown.hidden;
        cashierNotificationDropdown.hidden = !willOpen;
        cashierNotificationBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (willOpen) {
            closeCashierUserDropdown();
            void loadCashierNotifications();
        }
    };

    const markCashierNotificationRead = async (notificationId) => {
        const notification = cashierNotifications.find((item) => Number(item.id) === Number(notificationId));
        if (!notification || notification.is_read) return;
        const response = await fetch('api/notifications/read.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: Number(notificationId) }),
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || 'Unable to update notification.');
        notification.is_read = true;
        cashierNotificationUnreadCount = Math.max(0, cashierNotificationUnreadCount - 1);
        renderCashierNotifications();
    };

    const navigateFromCashierNotification = (notification) => {
        closeCashierNotificationDropdown();
        if (notification.destination === 'stock') {
            void setActiveSection('products');
            return;
        }
        if (notification.destination === 'sign-in-security') {
            openCashierProfileModal();
        }
    };

    const truncateText = (value, fallback = '-') => {
        const text = String(value || fallback);
        const safeText = escapeHtml(text);

        return `<span class="truncate-text" title="${safeText}">${safeText}</span>`;
    };

    const money = (value) => `₱ ${Number(value || 0).toFixed(2)}`;

    const quantity = (value) => Number(value || 0).toLocaleString('en-PH', {
        minimumFractionDigits: Number.isInteger(Number(value || 0)) ? 0 : 2,
        maximumFractionDigits: 2,
    });

    const allowsDecimalQuantity = (unit) => {
        return ['meter', 'ft', 'foot', 'yard', 'kg', 'kilogram', 'gram', 'liter', 'gallon'].includes(String(unit || '').toLowerCase());
    };

    const quantityStep = (unit) => allowsDecimalQuantity(unit) ? '0.01' : '1';
    const returnReasons = [
        'Damaged Item',
        'Wrong Item',
        'Customer Changed Mind',
        'Defective',
        'Other',
    ];

    const isLowStock = (item) => {
        const stock = Number(item.stock || 0);
        const targetStock = Number(item.target_stock || 0);

        if (targetStock <= 0) {
            return false;
        }

        return stock > 0 && (stock / targetStock) * 100 <= 30;
    };

    const stockStatus = (item) => {
        const stock = Number(item.stock || 0);

        if (stock <= 0) {
            return { className: 'out', label: 'Out of Stock' };
        }

        if (isLowStock(item)) {
            return { className: 'low', label: 'Low Stock' };
        }

        return { className: 'ok', label: '' };
    };

    const cartSubtotalAmount = () => cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);

    const cartDiscountDetails = () => {
        const subtotal = cartSubtotalAmount();
        const type = ['percentage', 'fixed'].includes(discountTypeInput?.value) ? discountTypeInput.value : 'none';
        const value = Math.max(0, Number(discountValueInput?.value || 0));
        const maxPercent = Math.max(0, Math.min(100, Number(getReceiptSettings().maxDiscountPercent ?? 20)));
        const maxAmount = subtotal * (maxPercent / 100);
        let amount = 0;

        if (type === 'percentage') amount = subtotal * (Math.min(value, maxPercent) / 100);
        if (type === 'fixed') amount = Math.min(value, maxAmount);

        return { subtotal, type, value, amount: Math.min(subtotal, Math.max(0, amount)), maxPercent, maxAmount };
    };

    const resetDiscount = () => {
        if (discountTypeInput) discountTypeInput.value = 'none';
        if (discountValueInput) {
            discountValueInput.value = '0';
            discountValueInput.disabled = true;
        }
        if (discountReasonInput) discountReasonInput.value = '';
        if (discountReasonField) discountReasonField.hidden = true;
    };

    const updateDiscountControls = () => {
        const type = discountTypeInput?.value || 'none';
        const enabled = type !== 'none';
        if (discountValueInput) discountValueInput.disabled = !enabled;
        if (discountReasonField) discountReasonField.hidden = !enabled;
        if (discountValueLabel) discountValueLabel.textContent = type === 'percentage' ? 'Percent' : 'Amount';
        if (discountReasonLabel) discountReasonLabel.textContent = 'Discount Reason (Optional)';
        if (!enabled) {
            if (discountValueInput) discountValueInput.value = '0';
            if (discountReasonInput) discountReasonInput.value = '';
        }
        updateCartTotals();
    };

    const updateCartTotals = () => {
        const discount = cartDiscountDetails();
        const total = Math.max(0, discount.subtotal - discount.amount);
        const cashInputValue = String(cashReceivedInput?.value || '').trim();
        const cash = Number(cashInputValue || 0);
        const hasTenderedAmount = cashInputValue !== '';
        const balanceDue = Math.max(0, total - cash);
        const change = Math.max(0, cash - total);
        const isShort = Boolean(cart.length && hasTenderedAmount && cash < total);

        if (cartSubtotal) cartSubtotal.textContent = money(discount.subtotal);
        if (cartDiscount) cartDiscount.textContent = `- ${money(discount.amount)}`;
        if (cartDiscountRow) cartDiscountRow.hidden = false;
        if (cartTotal) cartTotal.textContent = money(total);
        if (cartChangeLabel) cartChangeLabel.textContent = isShort ? 'Balance Due' : 'Change';
        if (cartChange) cartChange.textContent = money(!cart.length ? 0 : (isShort ? balanceDue : change));
        cartChange?.closest('.cart-change-preview')?.classList.toggle('is-balance-due', isShort);
        if (completeSaleBtn) completeSaleBtn.disabled = !cart.length;
    };

    const setSaleFeedback = (message = '', type = '') => {
        if (!saleFeedback) return;

        saleFeedback.textContent = message;
        saleFeedback.className = 'cart-feedback';

        if (type) {
            saleFeedback.classList.add(type);
        }
    };

    const setReturnFeedback = (message = '', type = '') => {
        if (!returnFeedback) return;

        returnFeedback.textContent = message;
        returnFeedback.className = 'cart-feedback';

        if (type) {
            returnFeedback.classList.add(type);
        }
    };

    const clearReturnForm = () => {
        currentReturnSale = null;

        if (returnReceiptSearch) returnReceiptSearch.value = '';
        hideReturnSuggestions();
        if (returnReceiptSummary) returnReceiptSummary.hidden = true;
        if (returnItemsWrap) returnItemsWrap.hidden = true;
        if (returnActions) returnActions.hidden = true;
        if (returnItemsTableBody) {
            returnItemsTableBody.innerHTML = '<tr><td colspan="6" class="cashier-table-empty">Search a receipt first.</td></tr>';
        }
        if (returnReceiptNo) returnReceiptNo.textContent = '-';
        if (returnReceiptDate) returnReceiptDate.textContent = '-';
        if (returnReceiptTotal) returnReceiptTotal.textContent = money(0);
        if (returnTotalAmount) returnTotalAmount.textContent = money(0);
        if (processReturnBtn) processReturnBtn.disabled = true;

        setReturnFeedback();
    };

    const returnRowsPayload = () => {
        if (!returnItemsTableBody || !currentReturnSale) return [];

        return Array.from(returnItemsTableBody.querySelectorAll('tr[data-return-row]')).map((row) => {
            const item = currentReturnSale.items.find((saleItem) => String(saleItem.sale_item_id) === String(row.dataset.returnRow));
            const quantityInput = row.querySelector('[data-return-qty]');
            const reasonSelect = row.querySelector('[data-return-reason]');
            const stockCheck = row.querySelector('[data-return-stock]');
            const maxQty = Number(item?.remaining_qty || 0);
            let qty = Number(quantityInput?.value || 0);

            if (!allowsDecimalQuantity(item?.selling_unit)) {
                qty = Math.floor(qty);
            }

            if (!Number.isFinite(qty) || qty < 0) {
                qty = 0;
            }

            if (qty > maxQty) {
                qty = maxQty;
                if (quantityInput) quantityInput.value = String(qty);
            }

            return {
                sale_item_id: row.dataset.returnRow,
                quantity: qty,
                reason: reasonSelect?.value || '',
                return_to_stock: Boolean(stockCheck?.checked),
                selling_price: Number(item?.selling_price || 0),
            };
        }).filter((item) => item.quantity > 0);
    };

    const updateReturnTotal = () => {
        const payload = returnRowsPayload();
        const total = payload.reduce((sum, item) => sum + (Number(item.quantity) * Number(item.selling_price)), 0);
        const hasMissingReason = payload.some((item) => !item.reason);

        if (returnTotalAmount) returnTotalAmount.textContent = money(total);
        if (processReturnBtn) processReturnBtn.disabled = !payload.length || hasMissingReason;

        if (payload.length && hasMissingReason) {
            setReturnFeedback('Please select a reason for each returned item.', 'error');
        } else if (returnFeedback?.classList.contains('error')) {
            setReturnFeedback();
        }
    };

    const hideReturnSuggestions = () => {
        if (!returnReceiptSuggestions) return;

        returnReceiptSuggestions.hidden = true;
        returnReceiptSuggestions.innerHTML = '';
    };

    const renderReturnSuggestions = (receipts) => {
        if (!returnReceiptSuggestions) return;

        if (!receipts.length) {
            hideReturnSuggestions();
            return;
        }

        returnReceiptSuggestions.innerHTML = receipts.map((receipt) => `
            <button type="button" class="return-suggestion-item" data-receipt-no="${escapeHtml(receipt.receipt_no)}">
                <span>
                    <strong>${escapeHtml(receipt.receipt_no)}</strong>
                    <small>${escapeHtml(formatReceiptDate(receipt.sold_at))}</small>
                </span>
                <em>${money(receipt.total_amount)}</em>
            </button>
        `).join('');
        returnReceiptSuggestions.hidden = false;
    };

    const loadReturnSuggestions = async () => {
        const search = returnReceiptSearch?.value.trim() || '';

        if (search.length < 2) {
            hideReturnSuggestions();
            return;
        }

        try {
            const response = await fetch(`api/returns/suggest_receipts.php?search=${encodeURIComponent(search)}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load receipt suggestions.');
            }

            if ((returnReceiptSearch?.value.trim() || '') !== search) {
                return;
            }

            renderReturnSuggestions(Array.isArray(result.receipts) ? result.receipts : []);
        } catch (error) {
            hideReturnSuggestions();
        }
    };

    const queueReturnSuggestions = () => {
        window.clearTimeout(returnSuggestionTimer);
        returnSuggestionTimer = window.setTimeout(loadReturnSuggestions, 180);
    };

    const renderReturnReceipt = (sale) => {
        currentReturnSale = sale;

        if (returnReceiptSummary) returnReceiptSummary.hidden = false;
        if (returnItemsWrap) returnItemsWrap.hidden = false;
        if (returnActions) returnActions.hidden = false;

        if (returnReceiptNo) returnReceiptNo.textContent = sale.receipt_no || '-';
        if (returnReceiptDate) returnReceiptDate.textContent = formatReceiptDate(sale.sold_at);
        if (returnReceiptTotal) returnReceiptTotal.textContent = money(sale.total_amount);

        const items = Array.isArray(sale.items) ? sale.items : [];

        if (!returnItemsTableBody) return;

        if (!items.length) {
            returnItemsTableBody.innerHTML = '<tr><td colspan="6" class="cashier-table-empty">No returnable items found.</td></tr>';
            updateReturnTotal();
            return;
        }

        returnItemsTableBody.innerHTML = items.map((item) => {
            const remainingQty = Number(item.remaining_qty || 0);
            const disabled = remainingQty <= 0 ? 'disabled' : '';
            const reasonOptions = ['<option value="">Select reason</option>']
                .concat(returnReasons.map((reason) => `<option value="${escapeHtml(reason)}">${escapeHtml(reason)}</option>`))
                .join('');

            return `
                <tr data-return-row="${escapeHtml(item.sale_item_id)}">
                    <td>
                        ${truncateText(item.product_name)}
                        <small>${escapeHtml(item.product_code || '')}</small>
                    </td>
                    <td>${quantity(item.quantity)} ${escapeHtml(item.selling_unit || '')}</td>
                    <td>${quantity(item.returned_qty)} ${escapeHtml(item.selling_unit || '')}</td>
                    <td>
                        <input
                            type="number"
                            class="return-qty-input"
                            data-return-qty="${escapeHtml(item.sale_item_id)}"
                            min="0"
                            max="${remainingQty}"
                            step="${quantityStep(item.selling_unit)}"
                            placeholder="0"
                            ${disabled}
                        >
                    </td>
                    <td>
                        <select class="return-reason-select" data-return-reason="${escapeHtml(item.sale_item_id)}" ${disabled}>
                            ${reasonOptions}
                        </select>
                    </td>
                    <td>
                        <label class="return-stock-check">
                            <input type="checkbox" data-return-stock="${escapeHtml(item.sale_item_id)}" checked ${disabled}>
                            <span>Yes</span>
                        </label>
                    </td>
                </tr>
            `;
        }).join('');

        updateReturnTotal();
    };

    const findReturnReceipt = async (silent = false) => {
        const receiptNo = returnReceiptSearch?.value.trim() || '';

        if (!receiptNo) {
            setReturnFeedback('Enter receipt number first.', 'error');
            return;
        }

        hideReturnSuggestions();

        if (!silent) setReturnFeedback();

        try {
            const response = await fetch(`api/returns/find_receipt.php?receipt_no=${encodeURIComponent(receiptNo)}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Receipt not found.');
            }

            renderReturnReceipt(result.sale);
            if (!silent) setReturnFeedback('Receipt found. Select the items to return.', 'success');
        } catch (error) {
            currentReturnSale = null;
            if (returnReceiptSummary) returnReceiptSummary.hidden = true;
            if (returnItemsWrap) returnItemsWrap.hidden = true;
            if (returnActions) returnActions.hidden = true;
            if (returnItemsTableBody) {
                returnItemsTableBody.innerHTML = '<tr><td colspan="6" class="cashier-table-empty">Search a receipt first.</td></tr>';
            }
            if (processReturnBtn) processReturnBtn.disabled = true;
            if (!silent) setReturnFeedback(error.message || 'Receipt not found.', 'error');
        }
    };

    const processReturn = async () => {
        if (!currentReturnSale) {
            setReturnFeedback('Search a receipt first.', 'error');
            return;
        }

        const payload = returnRowsPayload();

        if (!payload.length) {
            setReturnFeedback('Enter at least one return quantity.', 'error');
            return;
        }

        if (payload.some((item) => !item.reason)) {
            setReturnFeedback('Please select a reason for each returned item.', 'error');
            return;
        }

        if (processReturnBtn) {
            processReturnBtn.disabled = true;
            setIconButtonLabel(processReturnBtn, 'Saving...');
        }

        try {
            const response = await fetch('api/returns/create.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sale_id: currentReturnSale.sale_id,
                    items: payload.map((item) => ({
                        sale_item_id: item.sale_item_id,
                        quantity: item.quantity,
                        reason: item.reason,
                        return_to_stock: item.return_to_stock,
                    })),
                }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to process return.');
            }

            setReturnFeedback(`Return recorded. Return No: ${result.return_no}.`, 'success');
            await findReturnReceipt(true);
            await loadProducts();
        } catch (error) {
            setReturnFeedback(error.message || 'Failed to process return.', 'error');
        } finally {
            if (processReturnBtn) {
                setIconButtonLabel(processReturnBtn, 'Process Return');
                updateReturnTotal();
            }
        }
    };

    const ensureCashierSession = async () => {
        try {
            const response = await fetch('api/auth/session.php', { cache: 'no-store' });
            const result = await response.json();

            if (!result.authenticated || result.user?.role !== 'cashier') {
                window.location.replace('login.html');
            } else if (result.user?.must_change_password) {
                window.location.replace('change_password.html');
            } else {
                updateCashierIdentity(result.user || {});
                loadCashierProfile();
                void loadCashierNotifications();
            }
        } catch (error) {
            window.location.replace('login.html');
        }
    };

    ensureCashierSession();

    window.addEventListener('pageshow', () => {
        ensureCashierSession();
    });

    const renderCart = () => {
        if (!cartItems) return;

        if (!cart.length) {
            cartItems.innerHTML = '<div class="cart-empty">No items added.</div>';
        } else {
            cartItems.innerHTML = cart.map((item) => {
                const isWholesale = saleMode === 'wholesale';
                const conversionFactor = Number(item.units_per_purchase || 1) || 1;
                const maxQuantity = isWholesale ? Math.floor(Number(item.stock || 0) / conversionFactor) : Number(item.stock || 0);

                return `
                    <div class="cart-item">
                        <div class="cart-item-top">
                            <p class="cart-item-name">${escapeHtml(item.name)}</p>
                            <button type="button" class="cart-remove-btn" data-remove-cart="${item.id}">Remove</button>
                        </div>
                        <div class="cart-item-bottom">
                            <label class="cart-item-controls">
                                <span class="cart-item-label">Quantity</span>
                                <input type="number" class="cart-qty-input" data-cart-qty="${item.id}" min="${isWholesale ? '1' : (allowsDecimalQuantity(item.selling_unit) ? '0.01' : '1')}" step="${isWholesale ? '1' : quantityStep(item.selling_unit)}" max="${maxQuantity}" value="${item.quantity}">
                            </label>
                            <div class="cart-item-total">
                                <span class="cart-item-label">Price</span>
                                <strong class="cart-item-subtotal">${money(item.price)}</strong>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        updateCartTotals();
    };

    const renderSalesProducts = () => {
        if (!salesProductsList) return;

        const query = (salesProductSearch?.value || '').trim().toLowerCase();
        const filtered = products.filter((item) => {
            return !query
                || item.product_code.toLowerCase().includes(query)
                || item.name.toLowerCase().includes(query)
                || item.category.toLowerCase().includes(query)
                || String(item.barcode || '').toLowerCase().includes(query);
        });

        if (!filtered.length) {
            salesProductsList.innerHTML = '<div class="cashier-table-empty">No products found.</div>';
            return;
        }

        salesProductsList.innerHTML = filtered.map((item) => {
            const stock = Number(item.stock || 0);
            const isWholesale = saleMode === 'wholesale';
            const conversionFactor = Number(item.units_per_purchase || 1) || 1;
            const wholesaleAvailable = Number(item.wholesale_price || 0) > 0 && stock >= conversionFactor;
            const disabled = stock <= 0 || (isWholesale && !wholesaleAvailable) ? 'disabled' : '';
            const activePrice = isWholesale ? Number(item.wholesale_price || 0) : Number(item.price || 0);
            const activeUnit = isWholesale ? (item.purchase_unit || 'unit') : (item.selling_unit || 'unit');
            const stockState = stockStatus(item).className;
            return `
                <button type="button" class="sales-product-item pos-product-card" data-add-product="${item.id}" ${disabled} title="${escapeHtml(item.name)}">
                    <div class="pos-product-card-top">
                        <div class="pos-product-identity">
                            <p class="sales-product-name">${escapeHtml(item.name)}</p>
                            <span class="pos-product-category">${escapeHtml(item.category || 'Uncategorized')}</span>
                        </div>
                        <span class="pos-product-icon" aria-hidden="true">
                            <svg><use href="#icon-boxes"></use></svg>
                        </span>
                    </div>

                    <dl class="pos-product-details">
                        <div>
                            <dt>Price</dt>
                            <dd>${money(activePrice)} <small>/ ${escapeHtml(activeUnit)}</small></dd>
                        </div>
                        <div>
                            <dt>Available stock</dt>
                            <dd class="pos-available-stock ${stockState}">${quantity(stock)} ${escapeHtml(item.selling_unit || '')}</dd>
                        </div>
                        <div>
                            <dt>Barcode</dt>
                            <dd title="${escapeHtml(item.barcode || 'No barcode')}">${escapeHtml(item.barcode || 'No barcode')}</dd>
                        </div>
                    </dl>

                </button>
            `;
        }).join('');
    };

    const showProductSkeletons = (label = 'Loading products...') => {
        if (!salesProductsList) return;

        salesProductsList.scrollTop = 0;
        salesProductsList.classList.add('is-switching');
        salesProductsList.setAttribute('aria-busy', 'true');
        salesProductsList.innerHTML = `${Array.from({ length: 10 }, () => `
            <div class="pos-product-skeleton" aria-hidden="true">
                <div class="pos-skeleton-heading">
                    <span class="pos-skeleton-line pos-skeleton-title"></span>
                    <span class="pos-skeleton-icon"></span>
                </div>
                <span class="pos-skeleton-line pos-skeleton-category"></span>
                <div class="pos-skeleton-details">
                    <span></span><span></span>
                    <span></span><span></span>
                    <span></span><span></span>
                </div>
            </div>
        `).join('')}<span class="pos-skeleton-status" role="status">${escapeHtml(label)}</span>`;
    };

    const clearProductSkeletons = () => {
        if (!salesProductsList) return;
        salesProductsList.classList.remove('is-switching');
        salesProductsList.removeAttribute('aria-busy');
    };

    const addToCart = (productId) => {
        const product = products.find((item) => String(item.id) === String(productId));
        if (!product) return;

        const stock = Number(product.stock || 0);
        const existing = cart.find((item) => String(item.id) === String(product.id));
        const isWholesale = saleMode === 'wholesale';
        const unitsPerPurchase = Number(product.units_per_purchase || 1) || 1;

        if (stock <= 0) {
            setSaleFeedback('This product is out of stock.', 'error');
            return;
        }

        if (isWholesale && (Number(product.wholesale_price || 0) <= 0 || stock < unitsPerPurchase)) {
            setSaleFeedback('This product is not available for wholesale sale.', 'error');
            return;
        }

        if (existing) {
            const factor = isWholesale ? unitsPerPurchase : 1;
            if ((Number(existing.quantity) + 1) * factor > stock) {
                setSaleFeedback('Not enough stock available.', 'error');
                return;
            }

            existing.quantity = Number(existing.quantity) + 1;
        } else {
            cart.push({
                id: product.id,
                product_code: product.product_code,
                name: product.name,
                price: isWholesale ? Number(product.wholesale_price || 0) : Number(product.price || 0),
                retail_price: Number(product.price || 0),
                wholesale_price: Number(product.wholesale_price || 0),
                stock,
                selling_unit: product.selling_unit || '',
                purchase_unit: product.purchase_unit || product.selling_unit || '',
                units_per_purchase: unitsPerPurchase,
                sale_mode: saleMode,
                quantity: 1,
            });
        }

        setSaleFeedback();
        renderCart();
    };

    const updateCartQuantity = (productId, newQuantity, shouldRender = true) => {
        const item = cart.find((cartItem) => String(cartItem.id) === String(productId));
        if (!item) return;

        if (String(newQuantity).trim() === '') {
            return;
        }

        const isWholesale = saleMode === 'wholesale';
        const isDecimalAllowed = !isWholesale && allowsDecimalQuantity(item.selling_unit);
        const minQuantity = isDecimalAllowed ? 0.01 : 1;
        const conversionFactor = isWholesale ? (Number(item.units_per_purchase || 1) || 1) : 1;
        const rawAvailable = Number(item.stock || 0) / conversionFactor;
        const availableStock = isDecimalAllowed ? rawAvailable : Math.floor(rawAvailable);
        let qty = Number(newQuantity || minQuantity);

        if (!isDecimalAllowed) {
            qty = Math.floor(qty);
        }

        if (!Number.isFinite(qty) || qty < minQuantity) {
            qty = minQuantity;
        }

        if (qty > availableStock) {
            item.quantity = availableStock;
            setSaleFeedback('Quantity adjusted to available stock.', 'error');
        } else {
            item.quantity = qty;
            setSaleFeedback();
        }

        if (shouldRender) {
            renderCart();
        }
    };

    const setSaleMode = async (nextMode) => {
        const normalizedMode = nextMode === 'wholesale' ? 'wholesale' : 'retail';
        if (normalizedMode === saleMode || saleModeSwitching) return;

        saleModeSwitching = true;
        const clearedCart = cart.length > 0;
        saleMode = normalizedMode;

        saleTypeButtons.forEach((button) => {
            const isActive = button.dataset.saleType === saleMode;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            button.disabled = true;
        });

        if (salesProductsList) {
            showProductSkeletons(`Loading ${saleMode === 'wholesale' ? 'Wholesale' : 'Retail'} products...`);
        }

        await new Promise((resolve) => window.setTimeout(resolve, 420));

        cart = [];
        if (cashReceivedInput) cashReceivedInput.value = '';
        resetDiscount();
        setSaleFeedback(clearedCart ? `Cart cleared. ${saleMode === 'wholesale' ? 'Wholesale' : 'Retail'} mode is now active.` : '');
        renderSalesProducts();
        renderCart();

        clearProductSkeletons();
        saleTypeButtons.forEach((button) => {
            button.disabled = false;
        });
        saleModeSwitching = false;
    };

    const filteredCashierProducts = () => {
        const query = (productSearchInput?.value ?? '').trim().toLowerCase();
        const category = productCategoryFilter?.value ?? '';

        return products.filter((item) => {
            const matchesQuery = !query
                || item.product_code.toLowerCase().includes(query)
                || item.name.toLowerCase().includes(query)
                || item.category.toLowerCase().includes(query);
            const matchesCategory = !category || item.category === category;
            return matchesQuery && matchesCategory;
        });
    };

    const renderProducts = (items, { preservePage = false } = {}) => {
        if (!productsTableBody) return;
        if (!preservePage) cashierProductsPage = 1;

        if (!items.length) {
            productsTableBody.innerHTML = '<tr><td colspan="5" class="cashier-table-empty">No products found.</td></tr>';
            return;
        }

        const visibleCount = Math.min(items.length, cashierProductsPage * cashierProductsPageSize);
        const visibleItems = items.slice(0, visibleCount);
        const hasMore = visibleCount < items.length;

        productsTableBody.innerHTML = visibleItems.map((item) => {
            const stock = Number(item.stock);
            const status = stockStatus(item);
            const statusLabel = status.label || 'Available';

            return `
                <tr>
                    <td>${truncateText(item.product_code)}</td>
                    <td>${truncateText(item.name)}</td>
                    <td>${quantity(stock)} ${escapeHtml(item.selling_unit || '')}</td>
                    <td><span class="cashier-stock-badge ${status.className}">${escapeHtml(statusLabel)}</span></td>
                    <td>${money(item.price)}</td>
                </tr>
            `;
        }).join('') + (hasMore ? `
            <tr class="cashier-products-lazy-row">
                <td colspan="5"><span class="cashier-products-lazy-spinner" aria-hidden="true"></span><span>Scroll to load more</span></td>
            </tr>
        ` : '');

        const query = (productSearchInput?.value ?? '').trim();
        const category = productCategoryFilter?.value ?? '';
        if (productsStatus) {
            productsStatus.textContent = query || category
                ? `${visibleCount} of ${items.length} result(s) shown.`
                : `${visibleCount} of ${products.length} item(s) shown.`;
        }

        window.requestAnimationFrame(maybeLoadCashierProductsFromPageScroll);
    };

    const populateCategoryFilter = (items) => {
        if (!productCategoryFilter) return;

        const selectedValue = productCategoryFilter.value;
        const categories = [...new Set(items.map((item) => item.category).filter(Boolean))].sort((a, b) => a.localeCompare(b));

        productCategoryFilter.innerHTML = '<option value="">All Category</option>'
            + categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('');

        if (categories.includes(selectedValue)) {
            productCategoryFilter.value = selectedValue;
        }
    };

    const updateProductStats = (items) => {
        if (productCount) productCount.textContent = String(items.length);
        if (lowStockCount) {
            lowStockCount.textContent = String(items.filter(isLowStock).length);
        }
        if (outStockCount) {
            outStockCount.textContent = String(items.filter((item) => Number(item.stock || 0) <= 0).length);
        }
    };

    const filterProducts = () => {
        const filtered = filteredCashierProducts();

        renderProducts(filtered);
        updateProductStats(products);
    };

    const maybeLoadCashierProductsFromPageScroll = () => {
        if (!document.body.classList.contains('products-page-active') || !productsTableBody) return;
        const loaderRow = productsTableBody.querySelector('.cashier-products-lazy-row');
        if (!loaderRow || loaderRow.getBoundingClientRect().top > window.innerHeight + 120) return;

        cashierProductsPage += 1;
        renderProducts(filteredCashierProducts(), { preservePage: true });
    };

    const syncCartStock = () => {
        cart = cart.map((cartItem) => {
            const product = products.find((item) => String(item.id) === String(cartItem.id));
            if (!product) return cartItem;

            const unitsPerPurchase = Number(product.units_per_purchase || 1) || 1;
            const stock = Number(product.stock || 0);
            const maxQuantity = saleMode === 'wholesale'
                ? Math.floor(stock / unitsPerPurchase)
                : stock;
            return {
                ...cartItem,
                stock,
                retail_price: Number(product.price || 0),
                wholesale_price: Number(product.wholesale_price || 0),
                price: saleMode === 'wholesale' ? Number(product.wholesale_price || 0) : Number(product.price || 0),
                selling_unit: product.selling_unit || cartItem.selling_unit,
                purchase_unit: product.purchase_unit || cartItem.purchase_unit,
                units_per_purchase: unitsPerPurchase,
                sale_mode: saleMode,
                quantity: Math.min(Number(cartItem.quantity || 1), maxQuantity),
            };
        }).filter((cartItem) => Number(cartItem.stock) > 0
            && (saleMode !== 'wholesale'
                || (Number(cartItem.wholesale_price || 0) > 0
                    && Number(cartItem.stock) >= Number(cartItem.units_per_purchase || 1))));
    };

    const loadProducts = async () => {
        if (productsLoading) return;

        productsLoading = true;
        if (productsStatus) productsStatus.textContent = 'Loading products...';
        showProductSkeletons('Loading products...');

        try {
            const response = await fetch('api/items/list.php', { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load products.');
            }

            products = Array.isArray(result.items) ? result.items : [];
            syncCartStock();
            populateCategoryFilter(products);
            renderProducts(products);
            renderSalesProducts();
            renderCart();
            updateProductStats(products);
        } catch (error) {
            products = [];
            renderProducts([]);
            renderSalesProducts();
            renderCart();
            updateProductStats([]);

            if (productsStatus) productsStatus.textContent = error.message || 'Failed to load products.';
            setSaleFeedback(error.message || 'Failed to load products.', 'error');
        } finally {
            productsLoading = false;
            clearProductSkeletons();
        }
    };

    const setActiveSection = async (section) => {
        activeSection = section;

        cashierMenuItems.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === section);
        });

        Object.entries(panels).forEach(([key, panel]) => {
            if (panel) panel.classList.toggle('active', key === section);
        });

        document.body.classList.toggle('sales-page-active', section === 'sales');
        document.body.classList.toggle('products-page-active', section === 'products');
        document.body.classList.toggle('returns-page-active', section === 'returns');
        document.body.classList.toggle('transactions-page-active', section === 'transactions');

        if (headerLabel) headerLabel.innerHTML = '&nbsp;';
        if (headerTitle) headerTitle.textContent = sectionTitles[section] || 'Point of Sale';

        if (section === 'sales' || section === 'products') {
            await loadProducts();
        }

        if (section === 'transactions') {
            await loadTransactions();
        }
    };

    const formatReceiptDate = (dateValue) => {
        const date = new Date(String(dateValue || '').replace(' ', 'T'));

        if (Number.isNaN(date.getTime())) {
            return String(dateValue || '');
        }

        return date.toLocaleString('en-PH', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        });
    };



    const defaultReceiptSettings = {
        storeName: 'FORGECAST Hardware',
        storeContact: '',
        storeEmail: '',
        storeAddress: '',
        storeLogo: '',
        receiptPaperSize: '80mm',
        receiptFooter: 'Thank you for your purchase.',
        showStoreLogo: true,
        showCashierName: true,
        showReceiptDateTime: true,
        showStoreContact: true,
        showStoreAddress: true,
        maxDiscountPercent: 20,
    };

    let receiptSettingsCache = { ...defaultReceiptSettings };

    const getReceiptSettings = () => ({ ...defaultReceiptSettings, ...receiptSettingsCache });

    const loadReceiptSettings = async () => {
        try {
            const response = await fetch('api/settings/get.php', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load receipt settings.');
            }
            receiptSettingsCache = { ...defaultReceiptSettings, ...(result.settings || {}) };
            return getReceiptSettings();
        } catch (error) {
            console.error(error);
            return getReceiptSettings();
        }
    };

    const receiptSettingsReady = loadReceiptSettings();

    const receiptBrandMarkup = (title, settings) => {
        const logoMarkup = settings.showStoreLogo && settings.storeLogo
            ? `<img src="${escapeHtml(settings.storeLogo)}" alt="Store logo">`
            : '';
        const addressMarkup = settings.showStoreAddress && settings.storeAddress
            ? `<p>${escapeHtml(settings.storeAddress)}</p>`
            : '';
        const contactMarkup = settings.showStoreContact && settings.storeContact
            ? `<p>${escapeHtml(settings.storeContact)}</p>`
            : '';

        return `
            <div class="receipt-brand">
                ${logoMarkup}
                <h2>${escapeHtml(settings.storeName || 'Store')}</h2>
                <p>${escapeHtml(title)}</p>
                ${addressMarkup}
                ${contactMarkup}
            </div>
        `;
    };

    const renderReceipt = (sale) => {
        if (!receiptPreview) return;

        const items = Array.isArray(sale.items) ? sale.items : [];
        const settings = getReceiptSettings();
        receiptPreview.classList.remove('transaction-details-preview');
        receiptPreview.dataset.paperSize = settings.receiptPaperSize || '80mm';

        receiptPreview.innerHTML = `
            ${receiptBrandMarkup('Sales Receipt', settings)}

            <div class="receipt-meta">
                <div><span>Receipt No.</span><strong>${escapeHtml(sale.receipt_no || '')}</strong></div>
                ${settings.showReceiptDateTime ? `<div><span>Date</span><strong>${escapeHtml(formatReceiptDate(sale.sold_at))}</strong></div>` : ``}
                ${settings.showCashierName ? `<div><span>Cashier</span><strong>${escapeHtml(sale.cashier_name || 'Cashier')}</strong></div>` : ``}
            </div>

            <div class="receipt-items">
                ${items.map((item) => `
                    <div class="receipt-item">
                        <div>
                            <strong>${escapeHtml(item.product_name || '')}</strong>
                            <span>${escapeHtml(item.product_code || '')}</span>
                        </div>
                        <div class="receipt-item-numbers">
                            <span>${quantity(item.quantity)} ${escapeHtml(item.selling_unit || '')} x ${money(item.selling_price)}</span>
                            <strong>${money(item.subtotal)}</strong>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="receipt-totals">
                <div><span>Subtotal</span><strong>${money(sale.subtotal_amount ?? sale.total_amount)}</strong></div>
                ${Number(sale.discount_amount || 0) > 0 ? `<div><span>Discount</span><strong>- ${money(sale.discount_amount)}</strong></div>` : ''}
                <div><span>Total</span><strong>${money(sale.total_amount)}</strong></div>
                <div><span>Cash</span><strong>${money(sale.cash_received)}</strong></div>
                <div><span>Change</span><strong>${money(sale.change_amount)}</strong></div>
            </div>

            <p class="receipt-footer">${escapeHtml(settings.receiptFooter || 'Thank you for your purchase.')}</p>
        `;
    };

    const waitForReceiptImages = async () => {
        if (!receiptPreview) return;

        const images = Array.from(receiptPreview.querySelectorAll('img'));
        await Promise.all(images.map((image) => new Promise((resolve) => {
            if (image.complete) {
                resolve();
                return;
            }

            let settled = false;
            const finish = () => {
                if (settled) return;
                settled = true;
                resolve();
            };

            image.addEventListener('load', finish, { once: true });
            image.addEventListener('error', finish, { once: true });
            window.setTimeout(finish, 3000);
        })));

        await new Promise((resolve) => window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)));
    };

    const openReceipt = (sale) => {
        activeReceiptSale = sale;
        if (receiptActions) receiptActions.hidden = false;
        if (printReceiptBtn) printReceiptBtn.hidden = false;
        if (receiptModalTitle) receiptModalTitle.textContent = 'Sales Receipt';
        renderReceipt(sale);
        receiptModal?.classList.add('active');
        receiptModal?.setAttribute('aria-hidden', 'false');
    };

    const renderTransactionDetails = (sale) => {
        if (!receiptPreview) return;

        const items = Array.isArray(sale.items) ? sale.items : [];
        receiptPreview.classList.add('transaction-details-preview');
        receiptPreview.removeAttribute('data-paper-size');

        receiptPreview.innerHTML = `
            <div class="transaction-details-header">
                <div>
                    <h3>Transaction Details</h3>
                    <p>${escapeHtml(sale.receipt_no || '')}</p>
                </div>
                <span>${escapeHtml(formatReceiptDate(sale.sold_at))}</span>
            </div>
            <div class="transaction-breakdown-table-wrap">
                <table class="transaction-breakdown-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Qty</th>
                            <th>Price</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.length ? items.map((item) => `
                            <tr>
                                <td>
                                    <strong>${escapeHtml(item.product_name || '-')}</strong>
                                    <span>${escapeHtml(item.selling_unit || '')}</span>
                                </td>
                                <td>${quantity(item.quantity)}</td>
                                <td>${money(item.selling_price)}</td>
                                <td>${money(item.subtotal)}</td>
                            </tr>
                        `).join('') : '<tr><td colspan="4">No item breakdown found.</td></tr>'}
                    </tbody>
                </table>
            </div>

            <div class="transaction-details-totals">
                <div><span>Subtotal</span><strong>${money(sale.subtotal_amount ?? sale.total_amount)}</strong></div>
                ${Number(sale.discount_amount || 0) > 0 ? `<div><span>Discount</span><strong>- ${money(sale.discount_amount)}</strong></div>` : ''}
                ${sale.discount_reason ? `<div><span>Discount Reason</span><strong>${escapeHtml(sale.discount_reason)}</strong></div>` : ''}
                <div><span>Total</span><strong>${money(sale.total_amount)}</strong></div>
                <div><span>Cash Received</span><strong>${money(sale.cash_received)}</strong></div>
                <div><span>Change</span><strong>${money(sale.change_amount)}</strong></div>
            </div>
        `;
    };

    const openTransactionDetails = (sale) => {
        activeReceiptSale = sale;
        if (receiptActions) receiptActions.hidden = false;
        if (printReceiptBtn) printReceiptBtn.hidden = false;
        if (receiptModalTitle) receiptModalTitle.textContent = 'Transaction Details';
        renderTransactionDetails(sale);
        receiptModal?.classList.add('active');
        receiptModal?.setAttribute('aria-hidden', 'false');
    };

    const renderReturnDetails = (returnRecord) => {
        if (!receiptPreview) return;

        const items = Array.isArray(returnRecord.items) ? returnRecord.items : [];
        receiptPreview.classList.add('transaction-details-preview');
        receiptPreview.removeAttribute('data-paper-size');

        receiptPreview.innerHTML = `
            <div class="transaction-details-header return-details-header">
                <div>
                    <h3>Return Details</h3>
                    <p>${escapeHtml(returnRecord.return_no || '')}</p>
                </div>
                <div class="return-details-meta">
                    <strong>${escapeHtml(returnRecord.receipt_no || '')}</strong>
                    <span>${escapeHtml(formatReceiptDate(returnRecord.returned_at))}</span>
                    <span>Cashier: ${escapeHtml(returnRecord.cashier_name || 'Cashier')}</span>
                </div>
            </div>

            <div class="transaction-breakdown-table-wrap">
                <table class="transaction-breakdown-table return-details-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Qty</th>
                            <th>Reason</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.length ? items.map((item) => `
                            <tr>
                                <td>
                                    <strong>${escapeHtml(item.product_name || '-')}</strong>
                                    <span>${escapeHtml(item.product_code || '')}</span>
                                </td>
                                <td>${quantity(item.quantity)} ${escapeHtml(item.selling_unit || '')}</td>
                                <td>
                                    <strong>${escapeHtml(item.reason || '-')}</strong>
                                    <span class="return-stock-state ${item.return_to_stock ? 'returned' : 'not-returned'}">${item.return_to_stock ? 'Returned to stock' : 'Not returned to stock'}</span>
                                </td>
                                <td>${money(item.subtotal)}</td>
                            </tr>
                        `).join('') : '<tr><td colspan="4">No return item breakdown found.</td></tr>'}
                    </tbody>
                </table>
            </div>

            <div class="transaction-details-totals return-details-total">
                <div><span>Return Amount</span><strong>${money(returnRecord.total_return_amount)}</strong></div>
            </div>
        `;
    };

    const openReturnDetails = (returnRecord) => {
        activeReceiptSale = null;
        if (receiptActions) receiptActions.hidden = true;
        if (printReceiptBtn) printReceiptBtn.hidden = true;
        if (receiptModalTitle) receiptModalTitle.textContent = 'Return Details';
        renderReturnDetails(returnRecord);
        receiptModal?.classList.add('active');
        receiptModal?.setAttribute('aria-hidden', 'false');
    };

    const closeReceipt = () => {
        receiptModal?.classList.remove('active');
        receiptModal?.setAttribute('aria-hidden', 'true');
        receiptPreview?.classList.remove('transaction-details-preview');
        activeReceiptSale = null;
    };

    const renderTransactions = (items) => {
        if (!transactionsTableBody) return;

        if (transactionsTableHead) {
            transactionsTableHead.innerHTML = `
                <tr>
                    <th>Receipt No.</th>
                    <th>Date / Time</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Cash</th>
                    <th>Change</th>
                    <th>Actions</th>
                </tr>
            `;
        }

        if (!items.length) {
            transactionsTableBody.innerHTML = '<tr><td colspan="7" class="cashier-table-empty">No transactions found.</td></tr>';
            return;
        }

        const hasMore = cashierTransactionsPage < cashierTransactionsTotalPages;
        transactionsTableBody.innerHTML = items.map((transaction) => `
            <tr>
                <td>${truncateText(transaction.receipt_no)}</td>
                <td>${escapeHtml(formatReceiptDate(transaction.sold_at))}</td>
                <td>${Number(transaction.total_items || 0)}</td>
                <td>${money(transaction.total_amount)}</td>
                <td>${money(transaction.cash_received)}</td>
                <td>${money(transaction.change_amount)}</td>
                <td>
                    <button type="button" class="transaction-action-btn" data-view-receipt="${transaction.sale_id}" aria-label="View transaction details"><svg aria-hidden="true"><use href="#icon-receipt-text"></use></svg><span>View</span></button>
                </td>
            </tr>
        `).join('') + (hasMore ? `
            <tr class="cashier-transactions-lazy-row">
                <td colspan="7"><span class="cashier-products-lazy-spinner" aria-hidden="true"></span><span>Scroll to load more</span></td>
            </tr>
        ` : '');

        if (transactionsStatus) {
            const modeLabel = activeTransactionTab === 'wholesale' ? 'wholesale' : 'retail';
            transactionsStatus.textContent = `${items.length} of ${cashierTransactionsTotalRows} ${modeLabel} transaction(s) shown.`;
        }

        window.requestAnimationFrame(maybeLoadCashierTransactionsFromPageScroll);
    };

    const renderReturnTransactions = (items) => {
        if (!transactionsTableBody) return;

        if (transactionsTableHead) {
            transactionsTableHead.innerHTML = `
                <tr>
                    <th>Return No.</th>
                    <th>Receipt No.</th>
                    <th>Date / Time</th>
                    <th>Items Returned</th>
                    <th>Return Amount</th>
                    <th></th>
                </tr>
            `;
        }

        if (!items.length) {
            transactionsTableBody.innerHTML = '<tr><td colspan="6" class="cashier-table-empty">No returns found.</td></tr>';
            return;
        }

        const hasMore = cashierTransactionsPage < cashierTransactionsTotalPages;
        transactionsTableBody.innerHTML = items.map((returnRecord) => `
            <tr>
                <td>${truncateText(returnRecord.return_no)}</td>
                <td>${truncateText(returnRecord.receipt_no)}</td>
                <td>${escapeHtml(formatReceiptDate(returnRecord.returned_at))}</td>
                <td>${Number(returnRecord.total_items || 0)}</td>
                <td>${money(returnRecord.total_return_amount)}</td>
                <td>
                    <button type="button" class="transaction-action-btn" data-view-return="${returnRecord.return_id}"><svg aria-hidden="true"><use href="#icon-receipt-text"></use></svg><span>View</span></button>
                </td>
            </tr>
        `).join('') + (hasMore ? `
            <tr class="cashier-transactions-lazy-row">
                <td colspan="6"><span class="cashier-products-lazy-spinner" aria-hidden="true"></span><span>Scroll to load more</span></td>
            </tr>
        ` : '');

        if (transactionsStatus) {
            transactionsStatus.textContent = `${items.length} of ${cashierTransactionsTotalRows} return(s) shown.`;
        }

        window.requestAnimationFrame(maybeLoadCashierTransactionsFromPageScroll);
    };

    const maybeLoadCashierTransactionsFromPageScroll = () => {
        if (!document.body.classList.contains('transactions-page-active') || !transactionsTableBody) return;
        if (transactionsLoading) return;
        const loaderRow = transactionsTableBody.querySelector('.cashier-transactions-lazy-row');
        if (!loaderRow || loaderRow.getBoundingClientRect().top > window.innerHeight + 120) return;

        void loadTransactions({ append: true });
    };

    const loadTransactions = async ({ append = false } = {}) => {
        if (transactionsLoading) return;
        if (append && cashierTransactionsPage >= cashierTransactionsTotalPages) return;

        const requestedTab = activeTransactionTab;
        const targetPage = append ? cashierTransactionsPage + 1 : 1;
        transactionsLoading = true;
        if (!append && transactionsStatus) {
            transactionsStatus.textContent = activeTransactionTab === 'returns'
                ? 'Loading returns...'
                : activeTransactionTab === 'wholesale'
                    ? 'Loading wholesale transactions...'
                    : 'Loading retail transactions...';
        }

        const params = new URLSearchParams();
        params.set('page', String(targetPage));
        params.set('limit', String(cashierTransactionsPageSize));
        const search = transactionSearchInput?.value.trim() || '';
        const date = transactionDateFilter?.value || '';

        if (search) params.set('search', search);
        if (date) params.set('date', date);
        if (activeTransactionTab !== 'returns') {
            params.set('mode', activeTransactionTab === 'wholesale' ? 'wholesale' : 'retail');
        }

        try {
            const endpoint = activeTransactionTab === 'returns' ? 'api/returns/list.php' : 'api/sales/list.php';
            const response = await fetch(`${endpoint}?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load transactions.');
            }
            if (requestedTab !== activeTransactionTab) return;

            cashierTransactionsPage = Math.max(1, Number(result.pagination?.page || targetPage));
            cashierTransactionsTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            cashierTransactionsTotalRows = Math.max(0, Number(result.pagination?.total || 0));

            if (activeTransactionTab === 'returns') {
                const nextReturns = Array.isArray(result.returns) ? result.returns : [];
                returnTransactions = append ? [...returnTransactions, ...nextReturns] : nextReturns;
                renderReturnTransactions(returnTransactions);
                if (!returnTransactions.length && transactionsStatus) transactionsStatus.textContent = 'No returns found.';
            } else {
                const nextTransactions = Array.isArray(result.transactions) ? result.transactions : [];
                transactions = append ? [...transactions, ...nextTransactions] : nextTransactions;
                renderTransactions(transactions);
                if (!transactions.length && transactionsStatus) {
                    transactionsStatus.textContent = `No ${activeTransactionTab === 'wholesale' ? 'wholesale' : 'retail'} transactions found.`;
                }
            }
        } catch (error) {
            if (requestedTab !== activeTransactionTab) return;
            if (activeTransactionTab === 'returns' && !append) {
                returnTransactions = [];
                cashierTransactionsPage = 1;
                cashierTransactionsTotalPages = 1;
                cashierTransactionsTotalRows = 0;
                renderReturnTransactions([]);
            } else if (!append) {
                transactions = [];
                cashierTransactionsPage = 1;
                cashierTransactionsTotalPages = 1;
                cashierTransactionsTotalRows = 0;
                renderTransactions([]);
            }

            if (transactionsStatus) transactionsStatus.textContent = error.message || 'Failed to load transactions.';
        } finally {
            transactionsLoading = false;
            if (requestedTab !== activeTransactionTab) {
                window.setTimeout(() => void loadTransactions(), 0);
            } else {
                window.requestAnimationFrame(maybeLoadCashierTransactionsFromPageScroll);
            }
        }
    };

    const setTransactionTab = async (tab) => {
        activeTransactionTab = ['sales', 'wholesale', 'returns'].includes(tab) ? tab : 'sales';

        transactionTabs.forEach((button) => {
            button.classList.toggle('active', button.dataset.transactionTab === activeTransactionTab);
        });

        if (transactionSearchInput) {
            transactionSearchInput.placeholder = 'Search';
        }

        await loadTransactions();
    };

    const completeSale = async () => {
        if (!cart.length) {
            setSaleFeedback('Cart is empty.', 'error');
            return;
        }

        const discount = cartDiscountDetails();
        const total = Math.max(0, discount.subtotal - discount.amount);
        const cashReceived = Number(cashReceivedInput?.value || 0);

        if (discount.type !== 'none') {
            if (discount.value <= 0) {
                setSaleFeedback('Enter a discount value greater than zero.', 'error');
                return;
            }
            if (discount.type === 'percentage' && discount.value > discount.maxPercent) {
                setSaleFeedback(`Discount cannot exceed ${discount.maxPercent}%.`, 'error');
                return;
            }
            if (discount.type === 'fixed' && discount.value > discount.maxAmount) {
                setSaleFeedback(`Fixed discount cannot exceed ${money(discount.maxAmount)}.`, 'error');
                return;
            }
        }

        if (cashReceived < total) {
            setSaleFeedback('Cash received is not enough.', 'error');
            return;
        }

        if (completeSaleBtn) {
            completeSaleBtn.disabled = true;
            setIconButtonLabel(completeSaleBtn, 'Saving...');
        }

        setSaleFeedback();

        try {
            const response = await fetch('api/sales/create.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    cash_received: cashReceived,
                    discount_type: discount.type,
                    discount_value: discount.value,
                    discount_reason: discountReasonInput?.value.trim() || '',
                    items: cart.map((item) => ({
                        item_id: item.id,
                        quantity: item.quantity,
                        sale_mode: saleMode,
                    })),
                }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to complete sale.');
            }

            cart = [];
            if (cashReceivedInput) cashReceivedInput.value = '';
            resetDiscount();
            setSaleFeedback(`${result.message} Receipt: ${result.receipt_no}.`, 'success');
            openReceipt(result);
            await loadProducts();
        } catch (error) {
            setSaleFeedback(error.message || 'Failed to complete sale.', 'error');
        } finally {
            if (completeSaleBtn) {
                completeSaleBtn.disabled = !cart.length;
                setIconButtonLabel(completeSaleBtn, 'Complete Sale');
            }
            renderCart();
        }
    };

    cashierMenuItems.forEach((item) => {
        item.addEventListener('click', async (event) => {
            event.preventDefault();
            await setActiveSection(item.dataset.section);
        });
    });

    if (salesProductSearch) salesProductSearch.addEventListener('input', renderSalesProducts);
    saleTypeButtons.forEach((button) => {
        button.addEventListener('click', () => setSaleMode(button.dataset.saleType));
    });
    if (productSearchInput) productSearchInput.addEventListener('input', filterProducts);
    if (productCategoryFilter) productCategoryFilter.addEventListener('change', filterProducts);
    window.addEventListener('scroll', maybeLoadCashierProductsFromPageScroll, { passive: true });
    window.addEventListener('resize', maybeLoadCashierProductsFromPageScroll);
    window.addEventListener('scroll', maybeLoadCashierTransactionsFromPageScroll, { passive: true });
    window.addEventListener('resize', maybeLoadCashierTransactionsFromPageScroll);
    if (transactionDateFilter && !transactionDateFilter.value) transactionDateFilter.valueAsDate = new Date();
    if (transactionSearchInput) transactionSearchInput.addEventListener('input', loadTransactions);
    if (transactionDateFilter) transactionDateFilter.addEventListener('change', loadTransactions);
    transactionTabs.forEach((button) => {
        button.addEventListener('click', () => setTransactionTab(button.dataset.transactionTab));
    });
    if (cashReceivedInput) cashReceivedInput.addEventListener('input', updateCartTotals);
    if (togglePaymentDetailsBtn && cartPaymentDetails) {
        togglePaymentDetailsBtn.addEventListener('click', () => {
            const expanded = togglePaymentDetailsBtn.getAttribute('aria-expanded') === 'true';
            const nextExpanded = !expanded;
            togglePaymentDetailsBtn.setAttribute('aria-expanded', String(nextExpanded));
            togglePaymentDetailsBtn.classList.toggle('is-expanded', nextExpanded);
            cartPaymentDetails.classList.toggle('is-collapsed', !nextExpanded);
            cartPaymentDrawer?.classList.toggle('is-collapsed', !nextExpanded);
            cartPaymentDetails.inert = !nextExpanded;
            togglePaymentDetailsBtn.setAttribute('aria-label', nextExpanded ? 'Hide payment details' : 'Show payment details');
            togglePaymentDetailsBtn.title = nextExpanded ? 'Hide payment details' : 'Show payment details';
        });
    }
    if (discountTypeInput) discountTypeInput.addEventListener('change', updateDiscountControls);
    if (discountValueInput) discountValueInput.addEventListener('input', updateCartTotals);
    if (exactAmountBtn) {
        exactAmountBtn.addEventListener('click', () => {
            const discount = cartDiscountDetails();
            if (cashReceivedInput) cashReceivedInput.value = (discount.subtotal - discount.amount).toFixed(2);
            updateCartTotals();
        });
    }
    if (returnReceiptSearch) {
        returnReceiptSearch.addEventListener('input', queueReturnSuggestions);
        returnReceiptSearch.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            findReturnReceipt();
        });
    }
    if (returnReceiptSuggestions) {
        returnReceiptSuggestions.addEventListener('click', (event) => {
            const button = event.target.closest('[data-receipt-no]');
            if (!button || !returnReceiptSearch) return;

            returnReceiptSearch.value = button.dataset.receiptNo || '';
            hideReturnSuggestions();
            findReturnReceipt();
        });
    }
    document.addEventListener('click', (event) => {
        if (!returnReceiptSuggestions || !returnReceiptSearch) return;
        if (returnReceiptSuggestions.contains(event.target) || event.target === returnReceiptSearch) return;

        hideReturnSuggestions();
    });
    if (clearReturnBtn) clearReturnBtn.addEventListener('click', clearReturnForm);
    if (processReturnBtn) processReturnBtn.addEventListener('click', processReturn);
    if (returnItemsTableBody) {
        returnItemsTableBody.addEventListener('input', updateReturnTotal);
        returnItemsTableBody.addEventListener('change', updateReturnTotal);
    }
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            resetDiscount();
            setSaleFeedback();
            renderCart();
        });
    }
    if (completeSaleBtn) completeSaleBtn.addEventListener('click', completeSale);
    if (closeReceiptBtn) closeReceiptBtn.addEventListener('click', closeReceipt);
    if (printReceiptBtn) {
        printReceiptBtn.addEventListener('click', async () => {
            if (!activeReceiptSale) return;

            const saleToPrint = activeReceiptSale;
            const restoreTransactionDetails = receiptPreview?.classList.contains('transaction-details-preview');
            if (restoreTransactionDetails) {
                window.addEventListener('afterprint', () => {
                    if (activeReceiptSale !== saleToPrint) return;
                    renderTransactionDetails(saleToPrint);
                    if (receiptModalTitle) receiptModalTitle.textContent = 'Transaction Details';
                }, { once: true });
            }

            printReceiptBtn.disabled = true;
            await receiptSettingsReady;
            renderReceipt(saleToPrint);
            await waitForReceiptImages();
            printReceiptBtn.disabled = false;
            window.print();
        });
    }

    if (receiptModal) {
        receiptModal.addEventListener('click', (event) => {
            if (event.target === receiptModal) {
                closeReceipt();
            }
        });
    }

    window.addEventListener('focus', () => {
        if (activeSection === 'sales' || activeSection === 'products') {
            loadProducts();
        }

        if (activeSection === 'transactions') {
            loadTransactions();
        }
    });

    if (salesProductsList) {
        salesProductsList.addEventListener('click', (event) => {
            const button = event.target.closest('[data-add-product]');
            if (!button) return;
            addToCart(button.dataset.addProduct);
        });
    }

    if (cartItems) {
        cartItems.addEventListener('input', (event) => {
            const input = event.target.closest('[data-cart-qty]');
            if (!input) return;

            if (input.value.trim() === '') {
                return;
            }

            updateCartQuantity(input.dataset.cartQty, input.value, false);

            updateCartTotals();
        });

        cartItems.addEventListener('blur', (event) => {
            const input = event.target.closest('[data-cart-qty]');
            if (!input) return;

            updateCartQuantity(input.dataset.cartQty, input.value.trim() === '' ? '1' : input.value);
        }, true);

        cartItems.addEventListener('keydown', (event) => {
            const input = event.target.closest('[data-cart-qty]');
            if (!input || event.key !== 'Enter') return;

            event.preventDefault();
            input.blur();
        });

        cartItems.addEventListener('click', (event) => {
            const button = event.target.closest('[data-remove-cart]');
            if (!button) return;
            cart = cart.filter((item) => String(item.id) !== String(button.dataset.removeCart));
            renderCart();
        });
    }

    if (transactionsTableBody) {
        transactionsTableBody.addEventListener('click', (event) => {
            const receiptButton = event.target.closest('[data-view-receipt]');
            const returnButton = event.target.closest('[data-view-return]');

            if (receiptButton) {
                const transaction = transactions.find((item) => String(item.sale_id) === String(receiptButton.dataset.viewReceipt));
                if (transaction) {
                    openTransactionDetails(transaction);
                }

                return;
            }

            if (!returnButton) return;

            const returnRecord = returnTransactions.find((item) => String(item.return_id) === String(returnButton.dataset.viewReturn));
            if (returnRecord) {
                openReturnDetails(returnRecord);
            }
        });
    }

    if (cashierUserMenuBtn) {
        cashierUserMenuBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            closeCashierNotificationDropdown();
            toggleCashierUserDropdown();
        });
    }

    cashierUserDropdown?.addEventListener('keydown', (event) => {
        const items = Array.from(cashierUserDropdown.querySelectorAll('[role="menuitem"]:not(:disabled)'));
        if (!items.length) return;

        if (event.key === 'Escape') {
            event.preventDefault();
            closeCashierUserDropdown();
            cashierUserMenuBtn?.focus();
            return;
        }

        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const currentIndex = items.indexOf(document.activeElement);
        const nextIndex = event.key === 'Home' ? 0
            : event.key === 'End' ? items.length - 1
            : event.key === 'ArrowUp'
                ? (currentIndex <= 0 ? items.length - 1 : currentIndex - 1)
                : (currentIndex + 1) % items.length;
        items[nextIndex]?.focus();
    });

    cashierNotificationBtn?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleCashierNotificationDropdown();
    });

    cashierNotificationList?.addEventListener('click', async (event) => {
        const item = event.target.closest('[data-cashier-notification-id]');
        if (!item) return;
        const notification = cashierNotifications.find((row) => Number(row.id) === Number(item.dataset.cashierNotificationId));
        if (!notification) return;
        try {
            await markCashierNotificationRead(notification.id);
        } catch (error) {
            console.warn(error.message || 'Unable to update notification.');
        }
        navigateFromCashierNotification(notification);
    });

    cashierMarkAllNotificationsRead?.addEventListener('click', async () => {
        if (cashierNotificationUnreadCount <= 0) return;
        cashierMarkAllNotificationsRead.disabled = true;
        try {
            const response = await fetch('api/notifications/read_all.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}',
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to mark notifications as read.');
            cashierNotifications.forEach((notification) => {
                notification.is_read = true;
            });
            cashierNotificationUnreadCount = 0;
            renderCashierNotifications();
        } catch (error) {
            console.warn(error.message || 'Unable to mark notifications as read.');
            updateCashierNotificationBadge();
        }
    });

    cashierClearNotifications?.addEventListener('click', async () => {
        if (!cashierNotifications.length) return;
        cashierClearNotifications.disabled = true;
        try {
            const response = await fetch('api/notifications/clear.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}',
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to clear notifications.');
            cashierNotifications = [];
            cashierNotificationUnreadCount = 0;
            renderCashierNotifications();
        } catch (error) {
            console.warn(error.message || 'Unable to clear notifications.');
            updateCashierNotificationBadge();
        }
    });

    document.addEventListener('click', (event) => {
        if (cashierUserMenu && !cashierUserMenu.contains(event.target)) {
            closeCashierUserDropdown();
        }
        if (!event.target.closest('.cashier-notification-menu')) {
            closeCashierNotificationDropdown();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;

        const userMenuWasOpen = Boolean(cashierUserDropdown && !cashierUserDropdown.hidden);
        closeCashierUserDropdown();
        closeCashierNotificationDropdown();
        if (userMenuWasOpen) {
            cashierUserMenuBtn?.focus();
            return;
        }
        if (cashierSensitiveConfirmModal?.classList.contains('active')) {
            closeSensitiveConfirmModal();
            return;
        }
        if (cashierPasswordModal?.classList.contains('active')) {
            closeCashierPasswordModal();
            return;
        }
        if (cashierProfileModal?.classList.contains('active')) {
            closeCashierProfileModal();
            return;
        }
        if (receiptModal?.classList.contains('active')) closeReceipt();
    });


    if (openCashierProfileBtn) {
        openCashierProfileBtn.addEventListener('click', () => {
            closeCashierUserDropdown();
            openCashierProfileModal();
        });
    }

    if (toggleCashierThemeBtn) {
        toggleCashierThemeBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            const nextTheme = document.body.classList.contains('cashier-light-theme') ? 'dark' : 'light';
            applyCashierTheme(nextTheme);
        });
    }

    if (openCashierPasswordBtn) {
        openCashierPasswordBtn.addEventListener('click', () => {
            closeCashierUserDropdown();
            openCashierPasswordModal();
        });
    }

    if (cancelCashierPasswordBtn) {
        cancelCashierPasswordBtn.addEventListener('click', closeCashierPasswordModal);
    }

    if (cashierPasswordModal) {
        cashierPasswordModal.addEventListener('click', (event) => {
            if (event.target === cashierPasswordModal) {
                closeCashierPasswordModal();
            }
        });
    }

    if (cashierPasswordForm) {
        cashierPasswordForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const currentPassword = cashierCurrentPassword?.value || '';
            const password = cashierNewPassword?.value || '';
            const confirmPassword = cashierConfirmPassword?.value || '';

            if (cashierPasswordFeedback) {
                cashierPasswordFeedback.textContent = '';
                cashierPasswordFeedback.className = 'cashier-profile-feedback';
            }

            if (password !== confirmPassword) {
                if (cashierPasswordFeedback) {
                    cashierPasswordFeedback.textContent = 'Passwords do not match.';
                    cashierPasswordFeedback.className = 'cashier-profile-feedback error';
                }
                return;
            }

            if (!isStrongPassword(password)) {
                if (cashierPasswordFeedback) {
                    cashierPasswordFeedback.textContent = 'Use a password between 15 and 128 characters. A memorable passphrase is recommended.';
                    cashierPasswordFeedback.className = 'cashier-profile-feedback error';
                }
                return;
            }

            const originalLabel = saveCashierPasswordBtn?.innerHTML;
            if (saveCashierPasswordBtn) {
                saveCashierPasswordBtn.disabled = true;
                saveCashierPasswordBtn.textContent = 'Saving...';
            }

            try {
                const response = await fetch('api/auth/change_password.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ current_password: currentPassword, password, confirm_password: confirmPassword }),
                });
                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Failed to change password.');
                }

                closeCashierPasswordModal();
            } catch (error) {
                if (cashierPasswordFeedback) {
                    cashierPasswordFeedback.textContent = error.message || 'Failed to change password.';
                    cashierPasswordFeedback.className = 'cashier-profile-feedback error';
                }
            } finally {
                if (saveCashierPasswordBtn) {
                    saveCashierPasswordBtn.disabled = false;
                    saveCashierPasswordBtn.innerHTML = originalLabel;
                }
            }
        });
    }

    if (cancelCashierProfileBtn) {
        cancelCashierProfileBtn.addEventListener('click', closeCashierProfileModal);
    }

    if (cashierProfileModal) {
        cashierProfileModal.addEventListener('click', (event) => {
            if (event.target === cashierProfileModal) {
                closeCashierProfileModal();
            }
        });
    }

    changeCashierEmailBtn?.addEventListener('click', () => openSensitiveConfirmModal('email'));
    changeCashierContactBtn?.addEventListener('click', () => openSensitiveConfirmModal('contact'));
    cancelCashierSensitiveBtn?.addEventListener('click', closeSensitiveConfirmModal);
    confirmCashierSensitiveBtn?.addEventListener('click', confirmSensitiveProfileChange);
    cashierSensitivePasswordInput?.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            confirmSensitiveProfileChange();
        }
    });
    cashierSensitiveConfirmModal?.addEventListener('click', (event) => {
        if (event.target === cashierSensitiveConfirmModal) closeSensitiveConfirmModal();
    });

    if (cashierProfileForm) {
        cashierProfileForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (!cashierProfileNameInput || !saveCashierProfileBtn) return;

            const fullName = cashierProfileNameInput.value.trim();
            const email = cashierProfileEmailInput?.value.trim() || '';
            const contactNumber = cashierProfileContactInput?.value.trim() || '';
            const originalEmail = String(currentCashierUser?.email || '').trim();
            const originalContact = String(currentCashierUser?.contact_number || '').trim();
            const emailChanged = email !== originalEmail;
            const contactChanged = contactNumber !== originalContact;
            const currentPassword = emailChanged || contactChanged ? cashierProfileSensitivePassword : '';
            if (!/\p{L}/u.test(fullName) || !/^[\p{L}\p{M} .'-]+$/u.test(fullName)) {
                if (cashierProfileFeedback) {
                    cashierProfileFeedback.textContent = 'Name can only contain letters, spaces, apostrophes, periods, and hyphens.';
                    cashierProfileFeedback.className = 'cashier-profile-feedback error';
                }
                return;
            }

            if (!/^\d{11}$/.test(contactNumber)) {
                if (cashierProfileFeedback) {
                    cashierProfileFeedback.textContent = 'Contact number must contain exactly 11 digits.';
                    cashierProfileFeedback.className = 'cashier-profile-feedback error';
                }
                cashierProfileContactInput?.focus();
                return;
            }

            if ((emailChanged || contactChanged) && !currentPassword) {
                if (cashierProfileFeedback) {
                    cashierProfileFeedback.textContent = 'Password is required to change Gmail or contact.';
                    cashierProfileFeedback.className = 'cashier-profile-feedback error';
                }
                openSensitiveConfirmModal(emailChanged ? 'email' : 'contact', 'save');
                return;
            }

            const originalLabel = saveCashierProfileBtn.innerHTML;
            saveCashierProfileBtn.disabled = true;
            saveCashierProfileBtn.textContent = 'Saving...';

            try {
                const response = await fetch('api/users/profile.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        full_name: fullName,
                        email,
                        contact_number: contactNumber,
                        current_password: currentPassword,
                    }),
                });
                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Failed to update profile.');
                }

                updateCashierIdentity(result.profile || { full_name: fullName, email, contact_number: contactNumber });
                if (result.email_change_pending) {
                    lockCashierProfileSensitiveFields();
                    if (cashierProfileFeedback) {
                        cashierProfileFeedback.textContent = result.message || 'Confirmation link sent to the new Gmail.';
                        cashierProfileFeedback.className = 'cashier-profile-feedback success';
                    }
                } else {
                    closeCashierProfileModal();
                }
            } catch (error) {
                if (cashierProfileFeedback) {
                    cashierProfileFeedback.textContent = error.message || 'Failed to update profile.';
                    cashierProfileFeedback.className = 'cashier-profile-feedback error';
                }

                if ((emailChanged || contactChanged) && /password/i.test(error.message || '')) {
                    cashierProfileSensitivePassword = '';
                    openSensitiveConfirmModal(emailChanged ? 'email' : 'contact', 'save');
                }
            } finally {
                saveCashierProfileBtn.disabled = false;
                saveCashierProfileBtn.innerHTML = originalLabel;
            }
        });
    }

    updateCashierHeaderDate();
    setInterval(updateCashierHeaderDate, 30000);
    setInterval(() => {
        if (!document.hidden) void loadCashierNotifications();
    }, 30000);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) void loadCashierNotifications();
    });
    setActiveSection('sales');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            try {
                await fetch('api/auth/logout.php', { method: 'POST' });
            } finally {
                window.location.replace('login.html');
            }
        });
    }
});
}
