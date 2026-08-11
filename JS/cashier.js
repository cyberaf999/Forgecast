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
    const panels = {
        sales: document.getElementById('salesPanel'),
        products: document.getElementById('productsPanel'),
        returns: document.getElementById('returnsPanel'),
        transactions: document.getElementById('transactionsPanel'),
    };

    const salesProductSearch = document.getElementById('salesProductSearch');
    const salesProductsList = document.getElementById('salesProductsList');
    const cartItems = document.getElementById('cartItems');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const cartTotal = document.getElementById('cartTotal');
    const cartChange = document.getElementById('cartChange');
    const cashReceivedInput = document.getElementById('cashReceivedInput');
    const saleFeedback = document.getElementById('saleFeedback');
    const completeSaleBtn = document.getElementById('completeSaleBtn');
    const receiptModal = document.getElementById('receiptModal');
    const receiptPreview = document.getElementById('receiptPreview');
    const closeReceiptBtn = document.getElementById('closeReceiptBtn');
    const printReceiptBtn = document.getElementById('printReceiptBtn');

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
    let transactions = [];
    let returnTransactions = [];
    let currentReturnSale = null;
    let returnSuggestionTimer = null;
    let activeTransactionTab = 'sales';
    let cashierProfileSensitiveUnlocked = false;
    let cashierProfileSensitivePassword = '';
    let pendingSensitiveField = null;
    let pendingSensitiveAction = 'unlock';
    let activeSection = 'sales';
    let productsLoading = false;
    let transactionsLoading = false;
    let currentCashierUser = null;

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
        sales: 'Sales',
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

    const isStrongPassword = (password) => password.length >= 8
        && /[a-z]/.test(password)
        && /[A-Z]/.test(password)
        && /[0-9]/.test(password)
        && /[^A-Za-z0-9]/.test(password);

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

    const cartTotalAmount = () => cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);

    const updateCartTotals = () => {
        const total = cartTotalAmount();
        const cash = Number(cashReceivedInput?.value || 0);
        const change = Math.max(0, cash - total);

        if (cartTotal) cartTotal.textContent = money(total);
        if (cartChange) cartChange.textContent = money(change);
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
                const subtotal = Number(item.price) * Number(item.quantity);

                return `
                    <div class="cart-item">
                        <div class="cart-item-top">
                            <div>
                                <p class="cart-item-name">${escapeHtml(item.name)}</p>
                                <span class="cart-item-meta">${escapeHtml(item.product_code)} | ${money(item.price)} / ${escapeHtml(item.selling_unit || 'unit')}</span>
                            </div>
                            <button type="button" class="cart-remove-btn" data-remove-cart="${item.id}">Remove</button>
                        </div>
                        <div class="cart-item-bottom">
                            <div class="cart-item-controls">
                                <span class="cart-item-meta">Qty</span>
                                <input type="number" class="cart-qty-input" data-cart-qty="${item.id}" min="${allowsDecimalQuantity(item.selling_unit) ? '0.01' : '1'}" step="${quantityStep(item.selling_unit)}" max="${Number(item.stock || 0)}" value="${item.quantity}">
                            </div>
                            <strong class="cart-item-subtotal">${money(subtotal)}</strong>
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
                || item.category.toLowerCase().includes(query);
        });

        if (!filtered.length) {
            salesProductsList.innerHTML = '<div class="cashier-table-empty">No products found.</div>';
            return;
        }

        salesProductsList.innerHTML = filtered.map((item) => {
            const stock = Number(item.stock || 0);
            const disabled = stock <= 0 ? 'disabled' : '';

            return `
                <button type="button" class="sales-product-item" data-add-product="${item.id}" ${disabled}>
                    <div>
                        <p class="sales-product-name">${escapeHtml(item.name)}</p>
                        <p class="sales-product-meta">${escapeHtml(item.product_code)} | Stock: ${quantity(stock)} ${escapeHtml(item.selling_unit || '')}</p>
                    </div>
                    <strong class="sales-product-price">${money(item.price)}</strong>
                </button>
            `;
        }).join('');
    };

    const addToCart = (productId) => {
        const product = products.find((item) => String(item.id) === String(productId));
        if (!product) return;

        const stock = Number(product.stock || 0);
        const existing = cart.find((item) => String(item.id) === String(product.id));

        if (stock <= 0) {
            setSaleFeedback('This product is out of stock.', 'error');
            return;
        }

        if (existing) {
            if (Number(existing.quantity) + 1 > stock) {
                setSaleFeedback('Not enough stock available.', 'error');
                return;
            }

            existing.quantity = Number(existing.quantity) + 1;
        } else {
            cart.push({
                id: product.id,
                product_code: product.product_code,
                name: product.name,
                price: Number(product.price || 0),
                stock,
                selling_unit: product.selling_unit || '',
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

        const isDecimalAllowed = allowsDecimalQuantity(item.selling_unit);
        const minQuantity = isDecimalAllowed ? 0.01 : 1;
        const availableStock = isDecimalAllowed ? Number(item.stock || 0) : Math.floor(Number(item.stock || 0));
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

    const renderProducts = (items) => {
        if (!productsTableBody) return;

        if (!items.length) {
            productsTableBody.innerHTML = '<tr><td colspan="5" class="cashier-table-empty">No products found.</td></tr>';
            return;
        }

        productsTableBody.innerHTML = items.map((item) => {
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
        }).join('');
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
        const query = (productSearchInput?.value ?? '').trim().toLowerCase();
        const category = productCategoryFilter?.value ?? '';

        const filtered = products.filter((item) => {
            const matchesQuery = !query
                || item.product_code.toLowerCase().includes(query)
                || item.name.toLowerCase().includes(query)
                || item.category.toLowerCase().includes(query);

            const matchesCategory = !category || item.category === category;

            return matchesQuery && matchesCategory;
        });

        renderProducts(filtered);
        updateProductStats(products);

        if (productsStatus) {
            productsStatus.textContent = query || category
                ? `${filtered.length} result(s) found.`
                : `${products.length} item(s) loaded.`;
        }
    };

    const syncCartStock = () => {
        cart = cart.map((cartItem) => {
            const product = products.find((item) => String(item.id) === String(cartItem.id));
            return product
                ? { ...cartItem, stock: Number(product.stock || 0), price: Number(product.price || 0), selling_unit: product.selling_unit || cartItem.selling_unit }
                : cartItem;
        }).filter((cartItem) => Number(cartItem.stock) > 0);
    };

    const loadProducts = async () => {
        if (productsLoading) return;

        productsLoading = true;
        if (productsStatus) productsStatus.textContent = 'Loading products...';
        if (salesProductsList) salesProductsList.innerHTML = '<div class="cashier-table-empty">Loading products...</div>';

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

            if (productsStatus) productsStatus.textContent = `${products.length} item(s) loaded.`;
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
        if (headerTitle) headerTitle.textContent = sectionTitles[section] || 'Sales';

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
    };

    const getReceiptSettings = () => {
        try {
            return { ...defaultReceiptSettings, ...JSON.parse(localStorage.getItem('forgecastAdminSettings') || '{}') };
        } catch (error) {
            return { ...defaultReceiptSettings };
        }
    };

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
                <div><span>Total</span><strong>${money(sale.total_amount)}</strong></div>
                <div><span>Cash</span><strong>${money(sale.cash_received)}</strong></div>
                <div><span>Change</span><strong>${money(sale.change_amount)}</strong></div>
            </div>

            <p class="receipt-footer">${escapeHtml(settings.receiptFooter || 'Thank you for your purchase.')}</p>
        `;
    };

    const openReceipt = (sale) => {
        if (printReceiptBtn) printReceiptBtn.hidden = false;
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
                <div><span>Total</span><strong>${money(sale.total_amount)}</strong></div>
                <div><span>Cash Received</span><strong>${money(sale.cash_received)}</strong></div>
                <div><span>Change</span><strong>${money(sale.change_amount)}</strong></div>
            </div>
        `;
    };

    const openTransactionDetails = (sale) => {
        if (printReceiptBtn) printReceiptBtn.hidden = true;
        renderTransactionDetails(sale);
        receiptModal?.classList.add('active');
        receiptModal?.setAttribute('aria-hidden', 'false');
    };

    const renderReturnDetails = (returnRecord) => {
        if (!receiptPreview) return;

        const items = Array.isArray(returnRecord.items) ? returnRecord.items : [];
        const settings = getReceiptSettings();
        receiptPreview.classList.remove('transaction-details-preview');
        receiptPreview.dataset.paperSize = settings.receiptPaperSize || '80mm';

        receiptPreview.innerHTML = `
            ${receiptBrandMarkup('Return Details', settings)}

            <div class="receipt-meta">
                <div><span>Return No.</span><strong>${escapeHtml(returnRecord.return_no || '')}</strong></div>
                <div><span>Receipt No.</span><strong>${escapeHtml(returnRecord.receipt_no || '')}</strong></div>
                ${settings.showReceiptDateTime ? `<div><span>Date</span><strong>${escapeHtml(formatReceiptDate(returnRecord.returned_at))}</strong></div>` : ``}
                ${settings.showCashierName ? `<div><span>Cashier</span><strong>${escapeHtml(returnRecord.cashier_name || 'Cashier')}</strong></div>` : ``}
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
                        <span>Reason: ${escapeHtml(item.reason || '-')} | Stock: ${item.return_to_stock ? 'Returned' : 'Not returned'}</span>
                    </div>
                `).join('')}
            </div>

            <div class="receipt-totals">
                <div><span>Return Amount</span><strong>${money(returnRecord.total_return_amount)}</strong></div>
            </div>
        `;
    };

    const openReturnDetails = (returnRecord) => {
        if (printReceiptBtn) printReceiptBtn.hidden = true;
        renderReturnDetails(returnRecord);
        receiptModal?.classList.add('active');
        receiptModal?.setAttribute('aria-hidden', 'false');
    };

    const closeReceipt = () => {
        receiptModal?.classList.remove('active');
        receiptModal?.setAttribute('aria-hidden', 'true');
        receiptPreview?.classList.remove('transaction-details-preview');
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
                    <th></th>
                </tr>
            `;
        }

        if (!items.length) {
            transactionsTableBody.innerHTML = '<tr><td colspan="7" class="cashier-table-empty">No transactions found.</td></tr>';
            return;
        }

        transactionsTableBody.innerHTML = items.map((transaction) => `
            <tr>
                <td>${truncateText(transaction.receipt_no)}</td>
                <td>${escapeHtml(formatReceiptDate(transaction.sold_at))}</td>
                <td>${Number(transaction.total_items || 0)}</td>
                <td>${money(transaction.total_amount)}</td>
                <td>${money(transaction.cash_received)}</td>
                <td>${money(transaction.change_amount)}</td>
                <td>
                    <button type="button" class="transaction-action-btn transaction-icon-btn" data-view-receipt="${transaction.sale_id}" aria-label="View transaction details"><svg aria-hidden="true"><use href="#icon-receipt-text"></use></svg></button>
                </td>
            </tr>
        `).join('');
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

        transactionsTableBody.innerHTML = items.map((returnRecord) => `
            <tr>
                <td>${truncateText(returnRecord.return_no)}</td>
                <td>${truncateText(returnRecord.receipt_no)}</td>
                <td>${escapeHtml(formatReceiptDate(returnRecord.returned_at))}</td>
                <td>${Number(returnRecord.total_items || 0)}</td>
                <td>${money(returnRecord.total_return_amount)}</td>
                <td>
                    <button type="button" class="transaction-action-btn" data-view-return="${returnRecord.return_id}">View</button>
                </td>
            </tr>
        `).join('');
    };

    const loadTransactions = async () => {
        if (transactionsLoading) return;

        transactionsLoading = true;
        if (transactionsStatus) transactionsStatus.textContent = activeTransactionTab === 'returns' ? 'Loading returns...' : 'Loading transactions...';

        const params = new URLSearchParams();
        const search = transactionSearchInput?.value.trim() || '';
        const date = transactionDateFilter?.value || '';

        if (search) params.set('search', search);
        if (date) params.set('date', date);

        try {
            const endpoint = activeTransactionTab === 'returns' ? 'api/returns/list.php' : 'api/sales/list.php';
            const response = await fetch(`${endpoint}?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load transactions.');
            }

            if (activeTransactionTab === 'returns') {
                returnTransactions = Array.isArray(result.returns) ? result.returns : [];
                renderReturnTransactions(returnTransactions);

                if (transactionsStatus) {
                    transactionsStatus.textContent = returnTransactions.length
                        ? `${returnTransactions.length} return(s) found.`
                        : 'No returns found.';
                }
            } else {
                transactions = Array.isArray(result.transactions) ? result.transactions : [];
                renderTransactions(transactions);

                if (transactionsStatus) {
                    transactionsStatus.textContent = transactions.length
                        ? `${transactions.length} transaction(s) found.`
                        : 'No transactions found.';
                }
            }
        } catch (error) {
            if (activeTransactionTab === 'returns') {
                returnTransactions = [];
                renderReturnTransactions([]);
            } else {
                transactions = [];
                renderTransactions([]);
            }

            if (transactionsStatus) transactionsStatus.textContent = error.message || 'Failed to load transactions.';
        } finally {
            transactionsLoading = false;
        }
    };

    const setTransactionTab = async (tab) => {
        activeTransactionTab = tab === 'returns' ? 'returns' : 'sales';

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

        const total = cartTotalAmount();
        const cashReceived = Number(cashReceivedInput?.value || 0);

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
                    items: cart.map((item) => ({
                        item_id: item.id,
                        quantity: item.quantity,
                    })),
                }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to complete sale.');
            }

            cart = [];
            if (cashReceivedInput) cashReceivedInput.value = '';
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
    if (productSearchInput) productSearchInput.addEventListener('input', filterProducts);
    if (productCategoryFilter) productCategoryFilter.addEventListener('change', filterProducts);
    if (transactionDateFilter && !transactionDateFilter.value) transactionDateFilter.valueAsDate = new Date();
    if (transactionSearchInput) transactionSearchInput.addEventListener('input', loadTransactions);
    if (transactionDateFilter) transactionDateFilter.addEventListener('change', loadTransactions);
    transactionTabs.forEach((button) => {
        button.addEventListener('click', () => setTransactionTab(button.dataset.transactionTab));
    });
    if (cashReceivedInput) cashReceivedInput.addEventListener('input', renderCart);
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
            setSaleFeedback();
            renderCart();
        });
    }
    if (completeSaleBtn) completeSaleBtn.addEventListener('click', completeSale);
    if (closeReceiptBtn) closeReceiptBtn.addEventListener('click', closeReceipt);
    if (printReceiptBtn) printReceiptBtn.addEventListener('click', () => window.print());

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

            const item = cart.find((cartItem) => String(cartItem.id) === String(input.dataset.cartQty));
            const cartItemElement = input.closest('.cart-item');
            const subtotal = cartItemElement?.querySelector('.cart-item-subtotal');

            if (item && subtotal) {
                subtotal.textContent = money(Number(item.price) * Number(item.quantity));
            }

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

    document.addEventListener('click', (event) => {
        if (cashierUserMenu && !cashierUserMenu.contains(event.target)) {
            closeCashierUserDropdown();
        }
        if (!event.target.closest('.cashier-notification-menu')) {
            closeCashierNotificationDropdown();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeCashierNotificationDropdown();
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
                    cashierPasswordFeedback.textContent = 'Password must be strong.';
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
            if (!fullName) {
                if (cashierProfileFeedback) {
                    cashierProfileFeedback.textContent = 'Name is required.';
                    cashierProfileFeedback.className = 'cashier-profile-feedback error';
                }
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


