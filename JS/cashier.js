if (!window.ForgecastApp.isFileRedirecting()) {
document.addEventListener('DOMContentLoaded', () => {
    const {
        escapeHtml,
        setIconButtonLabel,
        truncateText,
        isStrongPassword,
        formatNotificationTime,
        installDiscardGuard,
    } = window.ForgecastUtils;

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
    const salesCategoryFilter = document.getElementById('salesCategoryFilter');
    const salesProductsList = document.getElementById('salesProductsList');
    const showUnavailableProducts = document.getElementById('showUnavailableProducts');
    const salesCatalogStatus = document.getElementById('salesCatalogStatus');
    const saleTypeButtons = document.querySelectorAll('[data-sale-type]');
    const cartItems = document.getElementById('cartItems');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const cartItemCount = document.getElementById('cartItemCount');
    const togglePaymentDetailsBtn = document.getElementById('togglePaymentDetailsBtn');
    const cartPaymentDetails = document.getElementById('cartPaymentDetails');
    const cancelDiscountBtn = document.getElementById('cancelDiscountBtn');
    const applyDiscountBtn = document.getElementById('applyDiscountBtn');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const discountTypeInput = document.getElementById('discountTypeInput');
    const discountValueInput = document.getElementById('discountValueInput');
    const discountValueLabel = document.getElementById('discountValueLabel');
    const discountReasonLabel = document.getElementById('discountReasonLabel');
    const discountReasonInput = document.getElementById('discountReasonInput');
    const cartDiscountRow = document.getElementById('cartDiscountRow');
    const cartDiscount = document.getElementById('cartDiscount');
    const cartTotal = document.getElementById('cartTotal');
    const cartChangeLabel = document.getElementById('cartChangeLabel');
    const cartChange = document.getElementById('cartChange');
    const cashReceivedInput = document.getElementById('cashReceivedInput');
    const cartPaymentMethods = document.getElementById('cartPaymentMethods');
    const cartReferenceField = document.getElementById('cartReferenceField');
    const paymentReferenceInput = document.getElementById('paymentReferenceInput');
    const exactAmountBtn = document.getElementById('exactAmountBtn');
    const saleFeedback = document.getElementById('saleFeedback');
    const completeSaleBtn = document.getElementById('completeSaleBtn');
    const completeSaleReason = document.getElementById('completeSaleReason');
    const posMobileBar = document.getElementById('posMobileBar');
    const posMobileCount = document.getElementById('posMobileCount');
    const posMobileTotal = document.getElementById('posMobileTotal');
    const posMobileReviewBtn = document.getElementById('posMobileReviewBtn');
    const customerPicker = document.getElementById('customerPicker');
    const customerPickerBtn = document.getElementById('customerPickerBtn');
    const customerPickerName = document.getElementById('customerPickerName');
    const customerPickerPanel = document.getElementById('customerPickerPanel');
    const customerSearchInput = document.getElementById('customerSearchInput');
    const customerSearchResults = document.getElementById('customerSearchResults');
    const customerSearchStatus = document.getElementById('customerSearchStatus');
    const customerWalkInBtn = document.getElementById('customerWalkInBtn');
    let lastAddedCartId = null;
    const receiptModal = document.getElementById('receiptModal');
    const receiptModalTitle = document.getElementById('receiptModalTitle');
    const receiptModalSubtitle = document.getElementById('receiptModalSubtitle');
    const receiptPreview = document.getElementById('receiptPreview');
    const closeReceiptBtn = document.getElementById('closeReceiptBtn');
    const printReceiptBtn = document.getElementById('printReceiptBtn');
    const receiptActions = printReceiptBtn?.closest('.receipt-actions');
    const saleSuccessModal = document.getElementById('saleSuccessModal');
    const saleSuccessReceipt = document.getElementById('saleSuccessReceipt');
    const saleSuccessTotal = document.getElementById('saleSuccessTotal');
    const saleSuccessMethod = document.getElementById('saleSuccessMethod');
    const saleSuccessTendered = document.getElementById('saleSuccessTendered');
    const saleSuccessChange = document.getElementById('saleSuccessChange');
    const printSaleReceiptBtn = document.getElementById('printSaleReceiptBtn');
    const startNewSaleBtn = document.getElementById('startNewSaleBtn');

    const productsTableBody = document.getElementById('productsTableBody');
    const productsTableWrap = productsTableBody?.closest('.cashier-table-wrap');
    const productsStatus = document.getElementById('productsStatus');
    const productSearchInput = document.getElementById('productSearchInput');
    const productCategoryFilter = document.getElementById('productCategoryFilter');
    const productCount = document.getElementById('productCount');
    const lowStockCount = document.getElementById('lowStockCount');
    const outStockCount = document.getElementById('outStockCount');
    const productStockFilterButtons = document.querySelectorAll('[data-product-stock-filter]');
    const transactionTabs = document.querySelectorAll('[data-transaction-tab]');
    const transactionSearchInput = document.getElementById('transactionSearchInput');
    const transactionDateFilter = document.getElementById('transactionDateFilter');
    const clearTransactionFilters = document.getElementById('clearTransactionFilters');
    const transactionsStatus = document.getElementById('transactionsStatus');
    const transactionsTableHead = document.getElementById('transactionsTableHead');
    const transactionsTableBody = document.getElementById('transactionsTableBody');
    const transactionsTable = transactionsTableBody?.closest('table');
    const transactionsTableWrap = transactionsTableBody?.closest('.transactions-table-wrap');
    const returnReceiptSearch = document.getElementById('returnReceiptSearch');
    const findReturnReceiptBtn = document.getElementById('findReturnReceiptBtn');
    const returnReceiptSuggestions = document.getElementById('returnReceiptSuggestions');
    const returnFeedback = document.getElementById('returnFeedback');
    const returnEmptyState = document.getElementById('returnEmptyState');
    const returnReceiptSummary = document.getElementById('returnReceiptSummary');
    const returnReceiptNo = document.getElementById('returnReceiptNo');
    const returnReceiptDate = document.getElementById('returnReceiptDate');
    const returnReceiptCashier = document.getElementById('returnReceiptCashier');
    const returnReceiptCustomer = document.getElementById('returnReceiptCustomer');
    const returnReceiptTotal = document.getElementById('returnReceiptTotal');
    const returnTotalAmount = document.getElementById('returnTotalAmount');
    const returnItemsWrap = document.getElementById('returnItemsWrap');
    const returnItemsTableBody = document.getElementById('returnItemsTableBody');
    const returnActions = document.getElementById('returnActions');
    const clearReturnBtn = document.getElementById('clearReturnBtn');
    const processReturnBtn = document.getElementById('processReturnBtn');
    const closeCashierProfileBtn = document.getElementById('closeCashierProfileBtn');
    const closeCashierSensitiveBtn = document.getElementById('closeCashierSensitiveBtn');
    const closeCashierPasswordBtn = document.getElementById('closeCashierPasswordBtn');
    const cashierActionConfirmModal = document.getElementById('cashierActionConfirmModal');
    const cashierActionConfirmDialog = cashierActionConfirmModal?.querySelector('.cashier-action-confirm-dialog');
    const cashierActionConfirmIconUse = document.getElementById('cashierActionConfirmIconUse');
    const cashierActionConfirmTitle = document.getElementById('cashierActionConfirmTitle');
    const cashierActionConfirmCopy = document.getElementById('cashierActionConfirmCopy');
    const cashierActionConfirmSummary = document.getElementById('cashierActionConfirmSummary');
    const closeCashierActionConfirmBtn = document.getElementById('closeCashierActionConfirmBtn');
    const cancelCashierActionConfirmBtn = document.getElementById('cancelCashierActionConfirmBtn');
    const confirmCashierActionBtn = document.getElementById('confirmCashierActionBtn');
    const cashierToast = document.getElementById('cashierToast');
    const cashierToastMessage = document.getElementById('cashierToastMessage');
    const closeCashierToastBtn = document.getElementById('closeCashierToastBtn');

    let products = [];
    let cart = [];
    let saleMode = 'retail';
    let appliedDiscount = { type: 'none', value: 0, reason: '' };
    let transactions = [];
    let returnTransactions = [];
    let currentReturnSale = null;
    let activeReceiptSale = null;
    let completedSale = null;
    // the customer this sale is for; null sells as walk-in
    let saleCustomer = null;
    let customerSearchResultsList = [];
    let customerActiveIndex = -1;
    let customerSearchTimer = null;
    let customerSearchRequestId = 0;
    let returnSuggestionTimer = null;
    let activeTransactionTab = 'sales';
    let cashierProfileSensitiveUnlocked = false;
    let cashierProfileSensitivePassword = '';
    let pendingSensitiveField = null;
    let pendingSensitiveAction = 'unlock';
    let activeSection = 'sales';
    let activeProductStockFilter = 'all';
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
    let productsRequestId = 0;
    let transactionsRequestId = 0;
    let transactionFilterTimer = null;
    let notificationRequestId = 0;
    let returnLookupRequestId = 0;
    let actionConfirmationResolver = null;
    let toastTimer = null;
    const modalOpeners = new WeakMap();

    const pluralize = (count, singular, plural = `${singular}s`) => (
        `${Number(count || 0).toLocaleString('en-PH')} ${Number(count) === 1 ? singular : plural}`
    );

    const rememberModalOpener = (modal) => {
        if (modal && document.activeElement instanceof HTMLElement) {
            const activeElement = document.activeElement;
            modalOpeners.set(modal, activeElement.closest('.cashier-user-dropdown') ? cashierUserMenuBtn : activeElement);
        }
    };

    const restoreModalOpener = (modal) => {
        const opener = modal ? modalOpeners.get(modal) : null;
        if (opener?.isConnected) window.requestAnimationFrame(() => opener.focus());
    };

    const showCashierToast = (message, type = 'success') => {
        if (!cashierToast || !cashierToastMessage || !message) return;
        window.clearTimeout(toastTimer);
        cashierToastMessage.textContent = message;
        cashierToast.className = `cashier-toast ${type}`;
        cashierToast.hidden = false;
        window.requestAnimationFrame(() => cashierToast.classList.add('visible'));
        toastTimer = window.setTimeout(() => {
            cashierToast.classList.remove('visible');
            window.setTimeout(() => { cashierToast.hidden = true; }, 180);
        }, 4200);
    };

    const hideCashierToast = () => {
        if (!cashierToast) return;
        window.clearTimeout(toastTimer);
        cashierToast.classList.remove('visible');
        cashierToast.hidden = true;
    };

    const finishActionConfirmation = (confirmed) => {
        if (!cashierActionConfirmModal?.classList.contains('active')) return;
        cashierActionConfirmModal.classList.remove('active');
        cashierActionConfirmModal.setAttribute('aria-hidden', 'true');
        const resolve = actionConfirmationResolver;
        actionConfirmationResolver = null;
        restoreModalOpener(cashierActionConfirmModal);
        resolve?.(confirmed);
    };

    const requestActionConfirmation = ({ title, copy, confirmLabel = 'Continue', summary = '', tone = 'primary', icon = '' }) => {
        if (!cashierActionConfirmModal) return Promise.resolve(true);
        if (actionConfirmationResolver) finishActionConfirmation(false);
        rememberModalOpener(cashierActionConfirmModal);
        if (cashierActionConfirmTitle) cashierActionConfirmTitle.textContent = title || 'Continue?';
        if (cashierActionConfirmCopy) cashierActionConfirmCopy.textContent = copy || '';
        if (cashierActionConfirmSummary) {
            cashierActionConfirmSummary.hidden = !summary;
            cashierActionConfirmSummary.innerHTML = summary;
        }
        setIconButtonLabel(confirmCashierActionBtn, confirmLabel);
        confirmCashierActionBtn?.classList.toggle('danger', tone === 'danger');
        // As on the manager confirmation, the tone colours the badge; a
        // destructive action defaults to the trash icon.
        if (cashierActionConfirmDialog) cashierActionConfirmDialog.dataset.tone = tone === 'danger' ? 'danger' : 'primary';
        cashierActionConfirmIconUse?.setAttribute('href', icon || (tone === 'danger' ? '#icon-trash' : '#icon-alert-triangle'));
        cashierActionConfirmModal.classList.add('active');
        cashierActionConfirmModal.setAttribute('aria-hidden', 'false');
        window.requestAnimationFrame(() => confirmCashierActionBtn?.focus());
        return new Promise((resolve) => { actionConfirmationResolver = resolve; });
    };

    // Same question as the manager side, asked through the counter's own dialog.
    // Its palette has no amber, so the emphatic tone carries it; the triangle is
    // kept because nothing here is being deleted from the shop.
    const confirmDiscardChanges = () => requestActionConfirmation({
        title: 'Discard changes?',
        copy: 'You have unsaved changes. Closing this window will discard them.',
        confirmLabel: 'Discard',
        tone: 'danger',
        icon: '#icon-alert-triangle',
    });

    installDiscardGuard({ overlaySelector: '.cashier-profile-overlay', ask: confirmDiscardChanges });

    const statusRetryMarkup = (message, target) => (
        `<span>${escapeHtml(message)}</span><button type="button" class="cashier-inline-retry" data-retry="${escapeHtml(target)}">Retry</button>`
    );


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

    applyCashierTheme(localStorage.getItem('forgecastCashierTheme') || 'light');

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
        if (normalized === 'manager') return 'Manager';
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
                ? `Waiting for confirmation from ${currentCashierUser.pending_email}. Your current email remains active.`
                : 'Name can be edited anytime. A new email becomes active only after confirmation.';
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
        rememberModalOpener(cashierSensitiveConfirmModal);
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
        restoreModalOpener(cashierSensitiveConfirmModal);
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
        rememberModalOpener(cashierProfileModal);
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
        restoreModalOpener(cashierProfileModal);
    };

    const openCashierPasswordModal = () => {
        rememberModalOpener(cashierPasswordModal);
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
        restoreModalOpener(cashierPasswordModal);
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
        if (!cashierNotificationList) return;
        const requestId = ++notificationRequestId;
        cashierNotificationsLoading = true;
        if (!cashierNotifications.length) {
            cashierNotificationList.innerHTML = '<div class="cashier-notification-empty">Loading notifications...</div>';
        }
        try {
            const response = await fetch('api/notifications/list.php?limit=20', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load notifications.');
            if (requestId !== notificationRequestId) return;
            cashierNotifications = Array.isArray(result.notifications) ? result.notifications : [];
            cashierNotificationUnreadCount = Math.max(0, Number(result.unread_count || 0));
            renderCashierNotifications();
        } catch (error) {
            if (requestId !== notificationRequestId) return;
            if (!cashierNotifications.length) {
                cashierNotificationList.innerHTML = `<div class="cashier-notification-empty cashier-load-error">${statusRetryMarkup(error.message || 'Unable to load notifications.', 'notifications')}</div>`;
            }
        } finally {
            if (requestId === notificationRequestId) cashierNotificationsLoading = false;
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

    const money = (value) => `₱ ${Number(value || 0).toLocaleString('en-PH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

    const roundMoney = (value) => Math.round((Number(value || 0) + Number.EPSILON) * 100) / 100;

    const quantity = (value) => Number(value || 0).toLocaleString('en-PH', {
        minimumFractionDigits: Number.isInteger(Number(value || 0)) ? 0 : 2,
        maximumFractionDigits: 2,
    });

    const formatQuantityWithUnit = (value, unit) => {
        const amount = Number(value || 0);
        const rawUnit = String(unit || '').trim();
        if (!rawUnit) return quantity(amount);
        const normalized = rawUnit.toLowerCase();
        const pluralUnits = {
            piece: 'Pieces', meter: 'Meters', foot: 'Feet', yard: 'Yards',
            kilogram: 'Kilograms', gram: 'Grams', liter: 'Liters', gallon: 'Gallons',
            box: 'Boxes', pack: 'Packs', unit: 'Units',
        };
        const displayUnit = amount === 1 ? rawUnit : (pluralUnits[normalized] || rawUnit);
        return `${quantity(amount)} ${escapeHtml(displayUnit)}`;
    };

    const allowsDecimalQuantity = (unit) => {
        return ['meter', 'ft', 'foot', 'yard', 'kg', 'kilogram', 'gram', 'liter', 'gallon'].includes(String(unit || '').toLowerCase());
    };

    /**
     * Quarters for anything measured out - metres of wire, kilos of nails, litres of
     * paint - to match the counter on the stock forms. A unit that is counted rather
     * than measured keeps its step of one: a quarter of a piece, a set or a sack is
     * not a thing that can be sold, and a stepper that offered it would be inviting
     * a mistake the stock would then have to carry.
     */
    const quantityStep = (unit) => allowsDecimalQuantity(unit) ? '0.25' : '1';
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
            return { className: 'out', label: 'Out of stock' };
        }

        if (isLowStock(item)) {
            return { className: 'low', label: 'Low stock' };
        }

        return { className: 'ok', label: '' };
    };

    const cartSubtotalAmount = () => roundMoney(
        cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0)
    );

    const calculateDiscountDetails = (source = appliedDiscount) => {
        const subtotal = cartSubtotalAmount();
        const type = ['percentage', 'fixed'].includes(source?.type) ? source.type : 'none';
        const rawValue = Number(source?.value || 0);
        const value = Number.isFinite(rawValue) ? roundMoney(Math.max(0, rawValue)) : 0;
        const maxPercent = Math.max(0, Math.min(100, Number(getReceiptSettings().maxDiscountPercent ?? 20)));
        const maxAmount = roundMoney(subtotal * (maxPercent / 100));
        let amount = 0;

        if (type === 'percentage') amount = roundMoney(subtotal * (Math.min(value, maxPercent) / 100));
        if (type === 'fixed') amount = Math.min(value, maxAmount);

        return { subtotal, type, value, amount: roundMoney(Math.min(subtotal, Math.max(0, amount))), maxPercent, maxAmount };
    };

    const discountEditorIsOpen = () => Boolean(cartPaymentDetails && !cartPaymentDetails.hidden);

    const discountDraft = () => ({
        type: ['percentage', 'fixed'].includes(discountTypeInput?.value) ? discountTypeInput.value : 'percentage',
        value: Math.max(0, Number(discountValueInput?.value || 0)),
        reason: discountReasonInput?.value.trim() || '',
    });

    const cartDiscountDetails = ({ preview = false } = {}) => (
        calculateDiscountDetails(preview && discountEditorIsOpen() ? discountDraft() : appliedDiscount)
    );

    const syncDiscountEditor = () => {
        if (discountTypeInput) discountTypeInput.value = appliedDiscount.type === 'fixed' ? 'fixed' : 'percentage';
        if (discountValueInput) discountValueInput.value = appliedDiscount.type === 'none' ? '0' : String(appliedDiscount.value || 0);
        if (discountReasonInput) discountReasonInput.value = appliedDiscount.reason || '';
        updateDiscountControls();
    };

    const setDiscountEditorOpen = (open) => {
        if (!cartPaymentDetails || !togglePaymentDetailsBtn) return;
        cartPaymentDetails.hidden = !open;
        cartPaymentDetails.inert = !open;
        cartPaymentDetails.closest('.sales-cart-card')?.classList.toggle('discount-editor-open', open);
        togglePaymentDetailsBtn.setAttribute('aria-expanded', String(open));
        togglePaymentDetailsBtn.textContent = appliedDiscount.type === 'none' ? 'Add discount' : 'Edit discount';
        if (open) {
            syncDiscountEditor();
            window.requestAnimationFrame(() => discountTypeInput?.focus());
        }
        updateCartTotals();
    };

    const resetDiscount = () => {
        appliedDiscount = { type: 'none', value: 0, reason: '' };
        if (discountTypeInput) discountTypeInput.value = 'percentage';
        if (discountValueInput) discountValueInput.value = '0';
        if (discountReasonInput) discountReasonInput.value = '';
        if (cartPaymentDetails) {
            cartPaymentDetails.hidden = true;
            cartPaymentDetails.inert = true;
            cartPaymentDetails.closest('.sales-cart-card')?.classList.remove('discount-editor-open');
        }
        if (togglePaymentDetailsBtn) {
            togglePaymentDetailsBtn.setAttribute('aria-expanded', 'false');
            togglePaymentDetailsBtn.textContent = 'Add discount';
        }
    };

    const updateDiscountControls = () => {
        const type = discountTypeInput?.value || 'percentage';
        if (discountValueLabel) discountValueLabel.textContent = type === 'percentage' ? 'Percent' : 'Amount';
        if (discountReasonLabel) discountReasonLabel.textContent = 'Reason (optional)';
        updateCartTotals();
    };

    const applyDiscount = () => {
        const draft = discountDraft();
        const discount = calculateDiscountDetails(draft);

        if (!cart.length) {
            setSaleFeedback('Add a product before applying a discount.', 'error');
            return;
        }
        if (discount.value <= 0) {
            setSaleFeedback('Enter a discount value greater than zero.', 'error');
            discountValueInput?.focus();
            return;
        }
        if (discount.type === 'percentage' && discount.value > discount.maxPercent) {
            setSaleFeedback(`Discount cannot exceed ${discount.maxPercent}%.`, 'error');
            discountValueInput?.focus();
            return;
        }
        if (discount.type === 'fixed' && discount.value > discount.maxAmount) {
            setSaleFeedback(`Fixed discount cannot exceed ${money(discount.maxAmount)}.`, 'error');
            discountValueInput?.focus();
            return;
        }

        appliedDiscount = draft;
        setSaleFeedback('Discount applied.', 'success');
        setDiscountEditorOpen(false);
        cashReceivedInput?.focus();
    };

    // Only cash is tendered and gives change; the rest are paid to the peso and
    // may leave a reference behind. The store decides which ones appear here.
    const PAYMENT_ICONS = { cash: 'icon-banknote', gcash: 'icon-smartphone', card: 'icon-credit-card', bank_transfer: 'icon-banknote' };
    const PAYMENT_LABELS = { cash: 'Cash', gcash: 'GCash', card: 'Card', bank_transfer: 'Bank transfer' };
    let paymentMethod = 'cash';

    const enabledPaymentMethods = () => {
        const fromSettings = getReceiptSettings().paymentMethods;
        const list = Array.isArray(fromSettings) ? fromSettings.filter((method) => PAYMENT_LABELS[method]) : [];
        return list.includes('cash') ? list : ['cash', ...list];
    };

    const renderPaymentMethods = () => {
        if (!cartPaymentMethods) return;
        const methods = enabledPaymentMethods();
        if (!methods.includes(paymentMethod)) paymentMethod = methods[0] || 'cash';
        cartPaymentMethods.innerHTML = methods.map((method) => `
            <button type="button" class="cart-method-chip" role="radio" data-payment-method="${method}" aria-checked="${method === paymentMethod ? 'true' : 'false'}">
                <svg class="button-icon" aria-hidden="true"><use href="#${PAYMENT_ICONS[method] || 'icon-banknote'}"></use></svg>${escapeHtml(PAYMENT_LABELS[method])}
            </button>`).join('');
        const takesCash = paymentMethod === 'cash';
        cashReceivedInput?.closest('.cart-cash-field')?.toggleAttribute('hidden', !takesCash);
        cartChange?.closest('.cart-change-preview')?.toggleAttribute('hidden', !takesCash);
        if (cartReferenceField) cartReferenceField.hidden = takesCash;
    };

    const setPaymentMethod = (method) => {
        if (!enabledPaymentMethods().includes(method) || method === paymentMethod) return;
        paymentMethod = method;
        if (method === 'cash') {
            if (paymentReferenceInput) paymentReferenceInput.value = '';
        } else if (cashReceivedInput) {
            cashReceivedInput.value = '';
        }
        renderPaymentMethods();
        updateCartTotals();
        window.requestAnimationFrame(() => (method === 'cash' ? cashReceivedInput : paymentReferenceInput)?.focus());
    };

    const updateCartTotals = () => {
        if (!cart.length && appliedDiscount.type !== 'none') resetDiscount();
        const discount = cartDiscountDetails({ preview: true });
        const total = roundMoney(Math.max(0, discount.subtotal - discount.amount));
        const cashInputValue = String(cashReceivedInput?.value || '').trim();
        const cash = Number(cashInputValue || 0);
        const hasTenderedAmount = cashInputValue !== '';
        const hasValidTender = hasTenderedAmount && Number.isFinite(cash) && cash >= 0;
        const balanceDue = roundMoney(Math.max(0, total - (hasValidTender ? cash : 0)));
        const change = roundMoney(Math.max(0, (hasValidTender ? cash : 0) - total));
        const isInvalidTender = hasTenderedAmount && !hasValidTender;
        const isShort = Boolean(cart.length && hasValidTender && cash < total);

        if (cartSubtotal) cartSubtotal.textContent = money(discount.subtotal);
        if (cartDiscount) cartDiscount.textContent = `- ${money(discount.amount)}`;
        if (cartDiscountRow) cartDiscountRow.hidden = discount.amount <= 0;
        if (cartTotal) cartTotal.textContent = money(total);
        if (cartChangeLabel) cartChangeLabel.textContent = isShort ? 'Balance due' : 'Change';
        if (cartChange) cartChange.textContent = money(!cart.length ? 0 : (isShort ? balanceDue : change));
        cartChange?.closest('.cart-change-preview')?.classList.toggle('is-balance-due', isShort);
        cartChange?.closest('.cart-change-preview')?.classList.toggle('is-idle', !cart.length || !hasTenderedAmount);
        cashReceivedInput?.setAttribute('aria-invalid', String(isInvalidTender || isShort));
        if (completeSaleBtn) {
            const tenderIsReady = paymentMethod === 'cash'
                ? Boolean(cart.length && hasValidTender && cash >= total && !discountEditorIsOpen())
                : Boolean(cart.length && !discountEditorIsOpen());
            completeSaleBtn.disabled = !tenderIsReady || completeSaleBtn.dataset.loading === 'true';
            completeSaleBtn.title = !cart.length
                ? 'Add a product to begin the sale.'
                : discountEditorIsOpen()
                    ? 'Apply or cancel the discount before completing the sale.'
                : !tenderIsReady
                    ? 'Enter an amount tendered that covers the total.'
                    : `Complete and record this sale (${PAYMENT_LABELS[paymentMethod]}).`;
            if (completeSaleBtn.dataset.loading !== 'true') {
                const label = cart.length ? `Complete sale · ${escapeHtml(money(total))}` : 'Complete sale';
                completeSaleBtn.innerHTML = `<span>${label}</span><kbd class="pos-kbd" aria-hidden="true">Enter</kbd>`;
            }
            if (completeSaleReason) {
                // the reason is the button's own title, said in words beside it
                const blocked = completeSaleBtn.disabled && completeSaleBtn.dataset.loading !== 'true';
                completeSaleReason.textContent = blocked ? completeSaleBtn.title : '';
                completeSaleReason.hidden = !blocked;
            }
        }
        if (posMobileBar) {
            posMobileBar.hidden = !cart.length;
            if (posMobileCount) posMobileCount.textContent = `${pluralize(cart.length, 'item')} · ${saleMode === 'wholesale' ? 'Wholesale' : 'Retail'}`;
            if (posMobileTotal) posMobileTotal.textContent = money(total);
        }
    };

    const customerPickerIsOpen = () => Boolean(customerPickerPanel && !customerPickerPanel.hidden);

    const renderCustomerPicker = () => {
        // A named customer is a wholesale idea: that ledger is who the order is
        // for. A retail sale over the counter is a walk-in, so the picker is not
        // offered there and nothing can attach a name to it.
        if (customerPicker) customerPicker.hidden = saleMode !== 'wholesale';
        if (customerPickerName) customerPickerName.textContent = saleCustomer ? saleCustomer.name : 'Walk-in';
        if (customerPickerBtn) customerPickerBtn.title = saleCustomer ? `Customer: ${saleCustomer.name}` : 'Choose a customer for this sale';
        customerPicker?.classList.toggle('has-customer', Boolean(saleCustomer));
        if (customerWalkInBtn) customerWalkInBtn.hidden = !saleCustomer;
    };

    const setCustomerSearchStatus = (message) => {
        if (!customerSearchStatus) return;
        customerSearchStatus.textContent = message;
        customerSearchStatus.hidden = !message;
    };

    const renderCustomerResults = () => {
        if (!customerSearchResults) return;
        customerSearchResults.innerHTML = customerSearchResultsList.map((customer, index) => {
            const isChosen = saleCustomer && String(saleCustomer.id) === String(customer.id);
            return `
                <button type="button" class="customer-picker-option${index === customerActiveIndex ? ' is-active' : ''}" id="customerOption${index}" role="option" tabindex="-1" data-customer-index="${index}" aria-selected="${index === customerActiveIndex}">
                    <span class="customer-picker-option-copy">
                        <strong>${escapeHtml(customer.name)}</strong>
                        <small>${customer.contact_number ? escapeHtml(customer.contact_number) : 'No phone on file'}</small>
                    </span>
                    ${customer.customer_type === 'CONTRACTOR' ? '<em class="customer-picker-type">Contractor</em>' : ''}
                    ${isChosen ? '<svg class="customer-picker-check" aria-hidden="true"><use href="#icon-check"></use></svg>' : ''}
                </button>`;
        }).join('');
        const hasResults = customerSearchResultsList.length > 0;
        customerSearchResults.hidden = !hasResults;
        customerSearchInput?.setAttribute('aria-expanded', String(hasResults));
        if (customerActiveIndex >= 0) {
            customerSearchInput?.setAttribute('aria-activedescendant', `customerOption${customerActiveIndex}`);
            document.getElementById(`customerOption${customerActiveIndex}`)?.scrollIntoView({ block: 'nearest' });
        } else {
            customerSearchInput?.removeAttribute('aria-activedescendant');
        }
    };

    const closeCustomerPicker = ({ focusTrigger = false } = {}) => {
        if (!customerPickerPanel) return;
        window.clearTimeout(customerSearchTimer);
        customerSearchRequestId += 1;
        customerPickerPanel.hidden = true;
        customerPickerBtn?.setAttribute('aria-expanded', 'false');
        customerSearchInput?.setAttribute('aria-expanded', 'false');
        if (focusTrigger) customerPickerBtn?.focus();
    };

    const openCustomerPicker = () => {
        if (!customerPickerPanel) return;
        customerSearchResultsList = [];
        customerActiveIndex = -1;
        if (customerSearchInput) customerSearchInput.value = '';
        renderCustomerResults();
        setCustomerSearchStatus('Type at least 2 letters or digits of a name or phone.');
        renderCustomerPicker();
        customerPickerPanel.hidden = false;
        customerPickerBtn?.setAttribute('aria-expanded', 'true');
        window.requestAnimationFrame(() => customerSearchInput?.focus());
    };

    const setSaleCustomer = (customer, { refocus = true } = {}) => {
        saleCustomer = customer
            ? { id: customer.id, name: customer.name, contact_number: customer.contact_number || '', customer_type: customer.customer_type || 'REGULAR' }
            : null;
        renderCustomerPicker();
        closeCustomerPicker();
        if (refocus) focusSalesSearch();
    };

    const searchCustomers = async () => {
        const query = customerSearchInput?.value.trim() || '';
        const requestId = ++customerSearchRequestId;
        customerActiveIndex = -1;

        if (query.length < 2) {
            customerSearchResultsList = [];
            renderCustomerResults();
            setCustomerSearchStatus('Type at least 2 letters or digits of a name or phone.');
            return;
        }

        setCustomerSearchStatus('Searching customers...');
        try {
            const response = await fetch(`api/customers/search.php?q=${encodeURIComponent(query)}`, { cache: 'no-store' });
            const result = await response.json();
            if (requestId !== customerSearchRequestId) return;
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Could not search customers.');
            }
            customerSearchResultsList = Array.isArray(result.customers) ? result.customers : [];
            customerActiveIndex = customerSearchResultsList.length ? 0 : -1;
            renderCustomerResults();
            setCustomerSearchStatus(customerSearchResultsList.length
                ? ''
                : `No customer matches "${query}". New customers are added by the manager.`);
        } catch (error) {
            if (requestId !== customerSearchRequestId) return;
            customerSearchResultsList = [];
            renderCustomerResults();
            setCustomerSearchStatus('Could not search customers. Check the connection, then type again.');
        }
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
        returnLookupRequestId += 1;
        currentReturnSale = null;

        if (returnReceiptSearch) returnReceiptSearch.value = '';
        hideReturnSuggestions();
        if (returnReceiptSummary) returnReceiptSummary.hidden = true;
        if (returnItemsWrap) returnItemsWrap.hidden = true;
        if (returnActions) returnActions.hidden = true;
        if (returnEmptyState) returnEmptyState.hidden = false;
        if (returnItemsTableBody) {
            returnItemsTableBody.innerHTML = '<tr><td colspan="6" class="cashier-table-empty">Search a receipt first.</td></tr>';
        }
        if (returnReceiptNo) returnReceiptNo.textContent = '-';
        if (returnReceiptDate) returnReceiptDate.textContent = '-';
        if (returnReceiptCashier) returnReceiptCashier.textContent = '-';
        if (returnReceiptTotal) returnReceiptTotal.textContent = money(0);
        if (returnTotalAmount) returnTotalAmount.textContent = money(0);
        if (processReturnBtn) processReturnBtn.disabled = true;
        if (findReturnReceiptBtn) {
            findReturnReceiptBtn.disabled = false;
            findReturnReceiptBtn.removeAttribute('aria-busy');
            setIconButtonLabel(findReturnReceiptBtn, 'Find receipt');
        }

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
        returnReceiptSearch?.setAttribute('aria-expanded', 'false');
    };

    const renderReturnSuggestions = (receipts) => {
        if (!returnReceiptSuggestions) return;

        if (!receipts.length) {
            hideReturnSuggestions();
            return;
        }

        returnReceiptSuggestions.innerHTML = receipts.map((receipt) => `
            <button type="button" class="return-suggestion-item" data-receipt-no="${escapeHtml(receipt.receipt_no)}" role="option">
                <span>
                    <strong>${escapeHtml(receipt.receipt_no)}</strong>
                    <small>${escapeHtml(formatReceiptDate(receipt.sold_at))}</small>
                </span>
                <em>${money(receipt.total_amount)}</em>
            </button>
        `).join('');
        returnReceiptSuggestions.hidden = false;
        returnReceiptSearch?.setAttribute('aria-expanded', 'true');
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
        if (returnEmptyState) returnEmptyState.hidden = true;

        if (returnReceiptNo) returnReceiptNo.textContent = sale.receipt_no || '-';
        if (returnReceiptDate) returnReceiptDate.textContent = formatReceiptDate(sale.sold_at);
        if (returnReceiptCashier) returnReceiptCashier.textContent = sale.cashier_name || 'Cashier';
        if (returnReceiptCustomer) returnReceiptCustomer.textContent = sale.customer_name || 'Walk-in';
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
                        <strong class="cashier-product-name">${escapeHtml(item.product_name || '-')}</strong>
                        <small>${escapeHtml(item.product_code || '')}</small>
                    </td>
                    <td class="is-num">${formatQuantityWithUnit(item.quantity, item.selling_unit)}</td>
                    <td class="is-num">${formatQuantityWithUnit(item.returned_qty, item.selling_unit)}</td>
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
                        ${remainingQty > 0 ? `
                        <label class="return-stock-check">
                            <input type="checkbox" data-return-stock="${escapeHtml(item.sale_item_id)}" checked>
                            <span>Add to stock</span>
                        </label>
                        <span class="return-stock-note" data-return-note="${escapeHtml(item.sale_item_id)}" hidden></span>
                        ` : '<span class="return-stock-done">Nothing left to return</span>'}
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
        const requestId = ++returnLookupRequestId;
        if (findReturnReceiptBtn) {
            findReturnReceiptBtn.disabled = true;
            findReturnReceiptBtn.setAttribute('aria-busy', 'true');
            setIconButtonLabel(findReturnReceiptBtn, 'Searching...');
        }

        try {
            const response = await fetch(`api/returns/find_receipt.php?receipt_no=${encodeURIComponent(receiptNo)}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Receipt not found.');
            }
            if (requestId !== returnLookupRequestId) return;

            renderReturnReceipt(result.sale);
            if (!silent) setReturnFeedback('Receipt found. Select the items to return.', 'success');
        } catch (error) {
            if (requestId !== returnLookupRequestId) return;
            currentReturnSale = null;
            if (returnReceiptSummary) returnReceiptSummary.hidden = true;
            if (returnItemsWrap) returnItemsWrap.hidden = true;
            if (returnActions) returnActions.hidden = true;
            if (returnEmptyState) returnEmptyState.hidden = false;
            if (returnItemsTableBody) {
                returnItemsTableBody.innerHTML = '<tr><td colspan="6" class="cashier-table-empty">Search a receipt first.</td></tr>';
            }
            if (processReturnBtn) processReturnBtn.disabled = true;
            if (!silent) setReturnFeedback(error.message || 'Receipt not found.', 'error');
        } finally {
            if (requestId === returnLookupRequestId && findReturnReceiptBtn) {
                findReturnReceiptBtn.disabled = false;
                findReturnReceiptBtn.removeAttribute('aria-busy');
                setIconButtonLabel(findReturnReceiptBtn, 'Find receipt');
            }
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

        const returnAmount = payload.reduce((sum, item) => sum + (Number(item.quantity) * Number(item.selling_price)), 0);
        const restockLines = payload.filter((item) => item.return_to_stock).length;
        const confirmed = await requestActionConfirmation({
            title: 'Process this return?',
            copy: 'Review the refund and restock choices before recording this return.',
            confirmLabel: 'Process return',
            icon: '#icon-rotate-ccw',
            summary: `
                <div><span>Receipt</span><strong>${escapeHtml(currentReturnSale.receipt_no || '-')}</strong></div>
                <div><span>Selected items</span><strong>${pluralize(payload.length, 'product line')}</strong></div>
                <div><span>Set to restock</span><strong>${pluralize(restockLines, 'product line')}</strong></div>
                <div><span>Return amount</span><strong>${money(returnAmount)}</strong></div>
            `,
        });
        if (!confirmed) return;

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
            showCashierToast(`Return ${result.return_no} recorded successfully.`);
            await findReturnReceipt(true);
            if (result.updated_stock && typeof result.updated_stock === 'object') {
                patchProductStock(result.updated_stock);
            } else {
                await loadProducts();
            }
        } catch (error) {
            setReturnFeedback(error.message || 'Failed to process return.', 'error');
        } finally {
            if (processReturnBtn) {
                setIconButtonLabel(processReturnBtn, 'Process return');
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

        if (cartItemCount) cartItemCount.textContent = pluralize(cart.length, 'item');

        if (!cart.length) {
            cartItems.innerHTML = '<div class="cart-empty">Scan or tap a product to add it.</div>';
        } else {
            cartItems.innerHTML = cart.map((item) => {
                const isWholesale = saleMode === 'wholesale';
                const conversionFactor = Number(item.units_per_purchase || 1) || 1;
                const maxQuantity = isWholesale ? Math.floor(Number(item.stock || 0) / conversionFactor) : Number(item.stock || 0);
                const activeUnit = isWholesale ? (item.purchase_unit || 'unit') : (item.selling_unit || 'unit');
                const itemTotal = Number(item.price) * Number(item.quantity);
                const isNew = String(item.id) === String(lastAddedCartId);

                return `
                    <div class="cart-item${isNew ? ' is-new' : ''}">
                        <p class="cart-item-name">${escapeHtml(item.name)}</p>
                        <strong class="cart-item-subtotal">${money(itemTotal)}</strong>
                        <div class="cart-item-controls">
                            <div class="cart-quantity-stepper" role="group" aria-label="Quantity for ${escapeHtml(item.name)}">
                                <button type="button" data-cart-step="decrease" data-cart-id="${item.id}" aria-label="Decrease ${escapeHtml(item.name)} quantity">&minus;</button>
                                <input type="number" class="cart-qty-input" data-cart-qty="${item.id}" aria-label="${escapeHtml(item.name)} quantity" min="${isWholesale ? '1' : (allowsDecimalQuantity(item.selling_unit) ? '0.25' : '1')}" step="${isWholesale ? '1' : quantityStep(item.selling_unit)}" max="${maxQuantity}" value="${item.quantity}">
                                <button type="button" data-cart-step="increase" data-cart-id="${item.id}" aria-label="Increase ${escapeHtml(item.name)} quantity">+</button>
                            </div>
                            <span class="cart-item-price">${money(item.price)} / ${escapeHtml(activeUnit)}</span>
                            <button type="button" class="cart-remove-btn" data-remove-cart="${item.id}" aria-label="Remove ${escapeHtml(item.name)} from cart">
                                <svg aria-hidden="true"><use href="#icon-trash"></use></svg>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }
        lastAddedCartId = null;

        updateCartTotals();
    };

    const salesProductAvailability = (item) => {
        const stock = Number(item.stock || 0);
        const unitsPerPurchase = Number(item.units_per_purchase || 1) || 1;

        if (stock <= 0) return { available: false, reason: 'Out of stock' };
        if (saleMode === 'wholesale' && Number(item.wholesale_price || 0) <= 0) {
            return { available: false, reason: 'Wholesale price not set' };
        }
        if (saleMode === 'wholesale' && stock < unitsPerPurchase) {
            return { available: false, reason: 'Insufficient wholesale stock' };
        }
        if (saleMode === 'retail' && Number(item.price || 0) <= 0) {
            return { available: false, reason: 'Retail price not set' };
        }

        return { available: true, reason: '' };
    };

    const filteredSalesProducts = () => {
        const query = (salesProductSearch?.value || '').trim().toLowerCase();
        const category = salesCategoryFilter?.value || '';
        const includeUnavailable = Boolean(showUnavailableProducts?.checked);

        return products.filter((item) => {
            const matchesQuery = !query
                || String(item.product_code || '').toLowerCase().includes(query)
                || String(item.name || '').toLowerCase().includes(query)
                || String(item.category || '').toLowerCase().includes(query)
                || String(item.barcode || '').toLowerCase().includes(query);
            const matchesCategory = !category || item.category === category;
            return matchesQuery
                && matchesCategory
                && (includeUnavailable || salesProductAvailability(item).available);
        });
    };

    const focusSalesSearch = ({ select = false } = {}) => {
        if (activeSection !== 'sales' || !salesProductSearch) return;
        if (receiptModal?.classList.contains('active') || saleSuccessModal?.classList.contains('active')) return;
        window.requestAnimationFrame(() => {
            salesProductSearch.focus({ preventScroll: true });
            if (select && salesProductSearch.value) salesProductSearch.select();
        });
    };

    const renderSalesProducts = () => {
        if (!salesProductsList) return;

        const query = (salesProductSearch?.value || '').trim();
        const category = salesCategoryFilter?.value || '';
        const normalizedQuery = query.toLowerCase();
        const includeUnavailable = Boolean(showUnavailableProducts?.checked);
        const matchingProducts = products.filter((item) => {
            const matchesQuery = !normalizedQuery
                || String(item.product_code || '').toLowerCase().includes(normalizedQuery)
                || String(item.name || '').toLowerCase().includes(normalizedQuery)
                || String(item.category || '').toLowerCase().includes(normalizedQuery)
                || String(item.barcode || '').toLowerCase().includes(normalizedQuery);
            return matchesQuery && (!category || item.category === category);
        });
        const filtered = filteredSalesProducts();
        const unavailableCount = matchingProducts.filter((item) => !salesProductAvailability(item).available).length;
        const modeLabel = saleMode === 'wholesale' ? 'wholesale' : 'retail';

        if (salesCatalogStatus) {
            const hiddenCopy = !includeUnavailable && unavailableCount
                ? ` ${pluralize(unavailableCount, 'unavailable product')} hidden.`
                : '';
            salesCatalogStatus.textContent = `${pluralize(filtered.length, `${modeLabel} product`)} shown.${hiddenCopy}`;
        }
        salesProductsList.setAttribute('aria-label', `${saleMode === 'wholesale' ? 'Wholesale' : 'Retail'} product catalog`);

        if (!filtered.length) {
            const message = matchingProducts.length && !includeUnavailable
                ? `No sellable ${modeLabel} products match these filters. Turn on Show unavailable to review them.`
                : `No ${modeLabel} products match these filters.`;
            salesProductsList.innerHTML = `<div class="cashier-table-empty pos-catalog-empty">${escapeHtml(message)}</div>`;
            return;
        }

        salesProductsList.innerHTML = filtered.map((item) => {
            const stock = Number(item.stock || 0);
            const isWholesale = saleMode === 'wholesale';
            const availability = salesProductAvailability(item);
            const disabled = availability.available ? '' : 'disabled';
            const activePrice = isWholesale ? Number(item.wholesale_price || 0) : Number(item.price || 0);
            const activeUnit = isWholesale ? (item.purchase_unit || 'unit') : (item.selling_unit || 'unit');
            const stockState = stockStatus(item).className;
            const productLabel = availability.available
                ? `${item.name}. ${money(activePrice)} per ${activeUnit}. Add to cart.`
                : `${item.name}. ${availability.reason}.`;
            return `
                <button type="button" class="sales-product-item pos-product-card${availability.available ? '' : ' is-unavailable'}" data-add-product="${item.id}" ${disabled} title="${escapeHtml(productLabel)}" aria-label="${escapeHtml(productLabel)}">
                    <div class="pos-product-card-top">
                        <div class="pos-product-identity">
                            <p class="sales-product-name">${escapeHtml(item.name)}</p>
                            <span class="pos-product-code">${escapeHtml(item.product_code || 'No product code')}</span>
                            ${availability.available ? '' : `<span class="pos-product-unavailable">${escapeHtml(availability.reason)}</span>`}
                        </div>
                    </div>

                    <dl class="pos-product-details">
                        <div>
                            <dt>Price</dt>
                            <dd>${activePrice > 0 ? `${money(activePrice)} <small>/ ${escapeHtml(activeUnit)}</small>` : '<span class="cashier-muted-value">Not set</span>'}</dd>
                        </div>
                        <div>
                            <dt>Stock</dt>
                            <dd class="pos-available-stock ${stockState}"><span>${formatQuantityWithUnit(stock, item.selling_unit)}</span>${stockState === 'low' ? '<span class="pos-stock-badge">Low stock</span>' : ''}</dd>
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

    /**
     * refocusSearch belongs to the keyboard: a scanner, or a code typed and
     * entered, leaves the caret in the search box with the old code selected so
     * the next scan replaces it. A card clicked with the mouse must not do that -
     * the caret jumped out of the card and highlighted whatever was typed, which
     * reads as if the search box had been clicked, and the next keystroke would
     * have wiped the filter.
     */
    const addToCart = (productId, { refocusSearch = true } = {}) => {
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
        lastAddedCartId = product.id;
        renderCart();
        if (refocusSearch) focusSalesSearch({ select: true });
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

        if (cart.length) {
            const confirmed = await requestActionConfirmation({
                title: `Switch to ${normalizedMode === 'wholesale' ? 'Wholesale' : 'Retail'}?`,
                copy: `The current ${pluralize(cart.length, 'cart item')} will be cleared when the sale type changes.`,
                confirmLabel: 'Switch and Clear',
                icon: '#icon-shopping-cart',
            });
            if (!confirmed) return;
        }

        saleModeSwitching = true;
        const clearedCart = cart.length > 0;
        saleMode = normalizedMode;

        saleTypeButtons.forEach((button) => {
            const isActive = button.dataset.saleType === saleMode;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            button.disabled = true;
        });

        cart = [];
        if (cashReceivedInput) cashReceivedInput.value = '';
        resetDiscount();
        // switching to retail drops the customer with the cart, so the next sale
        // is not credited to whoever the wholesale order was for
        if (saleMode === 'retail' && saleCustomer) setSaleCustomer(null, { refocus: false });
        closeCustomerPicker();
        renderCustomerPicker();
        setSaleFeedback(clearedCart ? `Cart cleared. ${saleMode === 'wholesale' ? 'Wholesale' : 'Retail'} mode is now active.` : '');
        renderSalesProducts();
        renderCart();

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
                || String(item.product_code || '').toLowerCase().includes(query)
                || String(item.name || '').toLowerCase().includes(query)
                || String(item.category || '').toLowerCase().includes(query);
            const matchesCategory = !category || item.category === category;
            const matchesStock = activeProductStockFilter === 'out'
                ? Number(item.stock || 0) <= 0
                : activeProductStockFilter === 'low'
                    ? isLowStock(item)
                    : true;
            return matchesQuery && matchesCategory && matchesStock;
        });
    };

    const renderProducts = (items, { preservePage = false } = {}) => {
        if (!productsTableBody) return;
        if (!preservePage) cashierProductsPage = 1;

        if (!items.length) {
            const hasFilters = Boolean((productSearchInput?.value || '').trim() || productCategoryFilter?.value || activeProductStockFilter !== 'all');
            const emptyMessage = hasFilters ? 'No products match the selected filters.' : 'No products available.';
            productsTableBody.innerHTML = `<tr><td colspan="6" class="cashier-table-empty">${emptyMessage}</td></tr>`;
            if (productsStatus) productsStatus.textContent = emptyMessage;
            return;
        }

        const visibleCount = Math.min(items.length, cashierProductsPage * cashierProductsPageSize);
        const visibleItems = items.slice(0, visibleCount);
        const hasMore = visibleCount < items.length;

        productsTableBody.innerHTML = visibleItems.map((item) => {
            const stock = Number(item.stock);
            const status = stockStatus(item);
            const statusLabel = status.label || 'In stock';

            return `
                <tr>
                    <td><strong class="cashier-product-name">${escapeHtml(item.name || '-')}</strong><small class="cashier-product-code">${escapeHtml(item.product_code || '-')}</small></td>
                    <td>${truncateText(item.category || 'Uncategorized')}</td>
                    <td class="is-num">${formatQuantityWithUnit(stock, item.selling_unit)}</td>
                    <td><span class="cashier-stock-badge ${status.className}">${escapeHtml(statusLabel)}</span></td>
                    <td class="is-num">${Number(item.price || 0) > 0 ? `<span class="is-money">${money(item.price)}</span>` : '<span class="cashier-muted-value">Not set</span>'}</td>
                    <td class="is-num">${Number(item.wholesale_price || 0) > 0 ? `<span class="is-money">${money(item.wholesale_price)}</span> <small class="cashier-price-unit">/ ${escapeHtml(item.purchase_unit || 'unit')}</small>` : '<span class="cashier-muted-value">Not set</span>'}</td>
                </tr>
            `;
        }).join('') + (hasMore ? `
            <tr class="cashier-products-lazy-row">
                <td colspan="6"><span class="cashier-products-lazy-spinner" aria-hidden="true"></span><span>Scroll to load more</span></td>
            </tr>
        ` : '');

        const query = (productSearchInput?.value ?? '').trim();
        const category = productCategoryFilter?.value ?? '';
        if (productsStatus) {
            const filtered = query || category || activeProductStockFilter !== 'all';
            productsStatus.textContent = filtered
                ? `${pluralize(visibleCount, 'result')} shown out of ${items.length.toLocaleString('en-PH')}.`
                : `${pluralize(visibleCount, 'product')} shown out of ${products.length.toLocaleString('en-PH')}.`;
        }

        window.requestAnimationFrame(maybeLoadCashierProductsFromPageScroll);
    };

    const populateCategoryFilter = (items) => {
        const categories = [...new Set(items.map((item) => item.category).filter(Boolean))].sort((a, b) => a.localeCompare(b));
        [productCategoryFilter, salesCategoryFilter].forEach((filter) => {
            if (!filter) return;
            const selectedValue = filter.value;
            filter.innerHTML = '<option value="">All categories</option>'
                + categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('');
            if (categories.includes(selectedValue)) filter.value = selectedValue;
        });
    };

    const updateProductStats = (items) => {
        if (productCount) productCount.textContent = items.length.toLocaleString('en-PH');
        if (lowStockCount) {
            lowStockCount.textContent = items.filter(isLowStock).length.toLocaleString('en-PH');
        }
        if (outStockCount) {
            outStockCount.textContent = items.filter((item) => Number(item.stock || 0) <= 0).length.toLocaleString('en-PH');
        }
    };

    const setProductStockFilter = (filter) => {
        activeProductStockFilter = ['low', 'out'].includes(filter) ? filter : 'all';
        productStockFilterButtons.forEach((button) => {
            const active = button.dataset.productStockFilter === activeProductStockFilter;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        filterProducts();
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

    // Applies the `updated_stock` map returned by sales/create.php and
    // returns/create.php so the catalog reflects the sale or return
    // immediately, without re-downloading every product from the server.
    const patchProductStock = (updatedStock) => {
        if (!updatedStock || typeof updatedStock !== 'object') return false;

        let changed = false;
        Object.entries(updatedStock).forEach(([productId, stockValue]) => {
            const product = products.find((item) => String(item.id) === String(productId));
            if (!product) return;
            product.stock = Number(stockValue);
            changed = true;
        });

        if (!changed) return false;

        syncCartStock();
        filterProducts();
        renderSalesProducts();
        renderCart();
        updateProductStats(products);
        return true;
    };

    /**
     * Brings the cart back in line with the stock the catalogue now reports, and
     * returns what that cost: lines that no longer fit at all, and lines whose
     * quantity had to come down. A caller refreshing in the background says so,
     * because a line disappearing with nothing said is worse than a wrong total.
     */
    const syncCartStock = () => {
        const before = cart.map((cartItem) => ({
            id: cartItem.id, name: cartItem.name, quantity: Number(cartItem.quantity || 0),
        }));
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

        const removed = before.filter((item) => !cart.some((line) => String(line.id) === String(item.id)));
        const reduced = before.filter((item) => cart.some((line) => String(line.id) === String(item.id)
            && Number(line.quantity) < item.quantity));
        return { removed, reduced };
    };

    const loadProducts = async ({ quiet = false } = {}) => {
        const requestId = ++productsRequestId;
        productsLoading = true;
        // a refresh nobody asked for says nothing while it runs: skeletons over a
        // catalogue the cashier is selling from would blink every few seconds
        if (!quiet) {
            if (productsStatus) productsStatus.textContent = 'Loading products...';
            if (salesCatalogStatus) salesCatalogStatus.textContent = 'Loading sellable products...';
            showProductSkeletons('Loading products...');
        }

        try {
            const response = await fetch('api/products/list.php', { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load products.');
            }
            if (requestId !== productsRequestId) return;

            products = Array.isArray(result.items) ? result.items : [];
            // said whoever asked for the load: a line disappearing from the cart is
            // worth a word on a retry too, not only on a background refresh
            reportCartStockChanges(syncCartStock());
            populateCategoryFilter(products);
            renderProducts(products);
            renderSalesProducts();
            renderCart();
            updateProductStats(products);
        } catch (error) {
            if (requestId !== productsRequestId) return;
            const message = error.message || 'Failed to load products.';
            products = [];
            renderProducts([]);
            renderSalesProducts();
            if (salesProductsList) {
                salesProductsList.innerHTML = `<div class="cashier-table-empty cashier-load-error">${statusRetryMarkup(message, 'products')}</div>`;
            }
            renderCart();
            updateProductStats([]);

            if (productsStatus) productsStatus.innerHTML = statusRetryMarkup(message, 'products');
            if (salesCatalogStatus) salesCatalogStatus.textContent = '';
            showCashierToast(message, 'error');
        } finally {
            if (requestId === productsRequestId) {
                productsLoading = false;
                if (!quiet) clearProductSkeletons();
            }
        }
    };

    /**
     * Tells the cashier when a refresh took something out of their cart. Stock ran
     * out at another till, or an adjustment in the office moved it; either way the
     * line is gone and saying nothing would let them ring up a total that had
     * quietly changed under them.
     */
    const reportCartStockChanges = ({ removed = [], reduced = [] } = {}) => {
        if (removed.length === 0 && reduced.length === 0) return;

        const name = (item) => item.name || 'An item';
        if (removed.length === 1 && reduced.length === 0) {
            showCashierToast(`${name(removed[0])} is out of stock and was removed from the cart.`, 'error');
            return;
        }
        if (removed.length === 0 && reduced.length === 1) {
            showCashierToast(`Only part of the ${name(reduced[0])} quantity is left; the cart was adjusted.`, 'error');
            return;
        }
        showCashierToast(
            `Stock changed elsewhere: ${pluralize(removed.length + reduced.length, 'cart item')} adjusted. Check the cart.`,
            'error'
        );
    };

    const CASHIER_SECTION_SOURCES = {
        transactions: ['sales', 'returns'],
        returns: ['sales', 'returns'],
    };

    let lastCashierMarkers = null;
    let cashierWatchRunning = false;
    let transactionsAreStale = false;

    /**
     * The catalogue is refreshed wherever the cashier is, because the stock it
     * shows is what they are selling from. The transaction list is only refreshed
     * while it is the section on screen.
     */
    const canRefreshCashierNow = () => !document.hidden
        && !document.querySelector('.receipt-modal.active, .cashier-profile-overlay.active')
        && !saleSuccessModal?.classList.contains('active')
        && !completeSaleBtn?.dataset.loading;

    const watchForCashierChanges = async () => {
        if (cashierWatchRunning || document.hidden) return;
        cashierWatchRunning = true;

        try {
            const response = await fetch('api/dashboard/changes.php', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success || typeof result.markers !== 'object') return;

            const markers = result.markers;
            if (lastCashierMarkers === null) {
                lastCashierMarkers = markers;
                return;
            }

            const moved = Object.keys(markers).filter((area) => markers[area] !== lastCashierMarkers[area]);
            lastCashierMarkers = markers;

            if (moved.includes('sales') || moved.includes('returns')) transactionsAreStale = true;
            if (moved.includes('products') && canRefreshCashierNow()) {
                await loadProducts({ quiet: true });
            }
            refreshStaleTransactions();
        } catch (error) {
            // one unreachable tick is not worth a message; the next one tries again
        } finally {
            cashierWatchRunning = false;
        }
    };

    const refreshStaleTransactions = () => {
        if (!transactionsAreStale || activeSection !== 'transactions') return;
        if (!canRefreshCashierNow()) return;
        // a list paged past the first would lose the cashier's place
        if (cashierTransactionsPage > 1) return;
        transactionsAreStale = false;
        void loadTransactions();
    };

    const setActiveSection = async (section) => {
        activeSection = section;

        cashierMenuItems.forEach((link) => {
            const active = link.dataset.section === section;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        });

        Object.entries(panels).forEach(([key, panel]) => {
            if (!panel) return;
            const active = key === section;
            panel.classList.toggle('active', active);
            panel.hidden = !active;
        });

        document.body.classList.toggle('sales-page-active', section === 'sales');
        document.body.classList.toggle('products-page-active', section === 'products');
        document.body.classList.toggle('returns-page-active', section === 'returns');
        document.body.classList.toggle('transactions-page-active', section === 'transactions');

        if (headerTitle) headerTitle.textContent = sectionTitles[section] || 'Point of Sale';

        // the open page lives in the URL so a reload comes back to it; the POS is the default and needs no hash
        const sectionHash = section === 'sales' ? '' : `#${section}`;
        if (window.location.hash !== sectionHash) {
            window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${sectionHash}`);
        }

        if (section === 'sales' || section === 'products') {
            await loadProducts();
        }

        if (section === 'transactions') {
            await loadTransactions();
        }

        if (section === 'sales') focusSalesSearch();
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
        showCustomerName: true,
        showReceiptDateTime: true,
        showStoreContact: true,
        showStoreAddress: true,
        maxDiscountPercent: 20,
        paymentMethods: ['cash'],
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

    const receiptSettingsReady = loadReceiptSettings().then(() => renderPaymentMethods());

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
                ${settings.showCustomerName && sale.customer_name ? `<div><span>Customer</span><strong>${escapeHtml(sale.customer_name)}</strong></div>` : ``}
            </div>

            <div class="receipt-items">
                ${items.map((item) => `
                    <div class="receipt-item">
                        <div>
                            <strong>${escapeHtml(item.product_name || '')}</strong>
                            <span>${escapeHtml(item.product_code || '')}</span>
                        </div>
                        <div class="receipt-item-numbers">
                            <span>${formatQuantityWithUnit(item.quantity, item.selling_unit)} x ${money(item.selling_price)}</span>
                            <strong>${money(item.subtotal)}</strong>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="receipt-totals">
                <div><span>Subtotal</span><strong>${money(sale.subtotal_amount ?? sale.total_amount)}</strong></div>
                ${Number(sale.discount_amount || 0) > 0 ? `<div><span>Discount</span><strong>- ${money(sale.discount_amount)}</strong></div>` : ''}
                <div><span>Total</span><strong>${money(sale.total_amount)}</strong></div>
                ${(sale.payment_method || 'cash') === 'cash'
                    ? `<div><span>Cash</span><strong>${money(sale.cash_received)}</strong></div>
                <div><span>Change</span><strong>${money(sale.change_amount)}</strong></div>`
                    : `<div><span>Paid via</span><strong>${escapeHtml(sale.payment_method_label || PAYMENT_LABELS[sale.payment_method] || 'Cash')}</strong></div>${sale.payment_reference ? `
                <div><span>Reference</span><strong>${escapeHtml(sale.payment_reference)}</strong></div>` : ''}`}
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
        rememberModalOpener(receiptModal);
        activeReceiptSale = sale;
        if (receiptActions) receiptActions.hidden = false;
        if (printReceiptBtn) printReceiptBtn.hidden = false;
        if (receiptModalTitle) receiptModalTitle.textContent = 'Sales Receipt';
        if (receiptModalSubtitle) receiptModalSubtitle.textContent = 'Review the completed sale and print the customer receipt.';
        renderReceipt(sale);
        receiptModal?.classList.add('active');
        receiptModal?.setAttribute('aria-hidden', 'false');
        window.requestAnimationFrame(() => closeReceiptBtn?.focus());
    };

    // What the counter sees the moment a sale goes through: that it was recorded,
    // the change to hand over, and the only two things done next.
    const openSaleSuccess = (sale) => {
        completedSale = sale;
        const paidInCash = (sale.payment_method || 'cash') === 'cash';
        if (saleSuccessReceipt) saleSuccessReceipt.textContent = sale.receipt_no || '-';
        if (saleSuccessTotal) saleSuccessTotal.textContent = money(sale.total_amount);
        if (saleSuccessMethod) {
            const label = sale.payment_method_label || PAYMENT_LABELS[sale.payment_method] || 'Cash';
            saleSuccessMethod.textContent = sale.payment_reference ? `${label} · ${sale.payment_reference}` : label;
        }
        // A sale paid another way was paid to the peso: there is nothing tendered
        // to report and nothing to hand back.
        saleSuccessTendered?.closest('div')?.toggleAttribute('hidden', !paidInCash);
        saleSuccessChange?.closest('div')?.toggleAttribute('hidden', !paidInCash);
        if (saleSuccessTendered) saleSuccessTendered.textContent = money(sale.cash_received);
        if (saleSuccessChange) saleSuccessChange.textContent = money(sale.change_amount);
        rememberModalOpener(saleSuccessModal);
        saleSuccessModal?.classList.add('active');
        saleSuccessModal?.setAttribute('aria-hidden', 'false');
        window.requestAnimationFrame(() => startNewSaleBtn?.focus());
    };

    const startNewSale = () => {
        saleSuccessModal?.classList.remove('active');
        saleSuccessModal?.setAttribute('aria-hidden', 'true');
        completedSale = null;
        restoreModalOpener(saleSuccessModal);
        if (activeSection === 'sales') focusSalesSearch({ select: true });
    };

    const renderTransactionDetails = (sale) => {
        if (!receiptPreview) return;

        const items = Array.isArray(sale.items) ? sale.items : [];
        receiptPreview.classList.add('transaction-details-preview');
        receiptPreview.removeAttribute('data-paper-size');

        receiptPreview.innerHTML = `
            <div class="transaction-details-header">
                <div>
                    <h3>${escapeHtml(sale.receipt_no || '')}</h3>
                    <p>${sale.customer_name ? `Customer: ${escapeHtml(sale.customer_name)}` : 'Walk-in customer'}</p>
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
                <div><span>Paid via</span><strong>${escapeHtml(sale.payment_method_label || PAYMENT_LABELS[sale.payment_method] || 'Cash')}</strong></div>
                ${sale.payment_reference ? `<div><span>Reference</span><strong>${escapeHtml(sale.payment_reference)}</strong></div>` : ''}
                ${(sale.payment_method || 'cash') === 'cash' ? `<div><span>Cash Received</span><strong>${money(sale.cash_received)}</strong></div>
                <div><span>Change</span><strong>${money(sale.change_amount)}</strong></div>` : ''}
            </div>
        `;
    };

    const openTransactionDetails = (sale) => {
        rememberModalOpener(receiptModal);
        activeReceiptSale = sale;
        if (receiptActions) receiptActions.hidden = false;
        if (printReceiptBtn) printReceiptBtn.hidden = false;
        if (receiptModalTitle) receiptModalTitle.textContent = 'Transaction Details';
        if (receiptModalSubtitle) receiptModalSubtitle.textContent = 'Review the items, payment, discount, and change for this sale.';
        renderTransactionDetails(sale);
        receiptModal?.classList.add('active');
        receiptModal?.setAttribute('aria-hidden', 'false');
        window.requestAnimationFrame(() => closeReceiptBtn?.focus());
    };

    const renderReturnDetails = (returnRecord) => {
        if (!receiptPreview) return;

        const items = Array.isArray(returnRecord.items) ? returnRecord.items : [];
        receiptPreview.classList.add('transaction-details-preview');
        receiptPreview.removeAttribute('data-paper-size');

        receiptPreview.innerHTML = `
            <div class="transaction-details-header return-details-header">
                <div>
                    <h3>${escapeHtml(returnRecord.return_no || '')}</h3>
                </div>
                <div class="return-details-meta">
                    <strong>${escapeHtml(returnRecord.receipt_no || '')}</strong>
                    <span>${escapeHtml(formatReceiptDate(returnRecord.returned_at))}</span>
                    <span>Cashier: ${escapeHtml(returnRecord.cashier_name || 'Cashier')}</span>
                    <span>Refunded via: ${escapeHtml(returnRecord.refund_method_label || PAYMENT_LABELS[returnRecord.refund_method] || 'Cash')}</span>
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
                                <td>${formatQuantityWithUnit(item.quantity, item.selling_unit)}</td>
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
        rememberModalOpener(receiptModal);
        activeReceiptSale = null;
        if (receiptActions) receiptActions.hidden = true;
        if (printReceiptBtn) printReceiptBtn.hidden = true;
        if (receiptModalTitle) receiptModalTitle.textContent = 'Return Details';
        if (receiptModalSubtitle) receiptModalSubtitle.textContent = 'Review the returned items, reasons, and resulting refund.';
        renderReturnDetails(returnRecord);
        receiptModal?.classList.add('active');
        receiptModal?.setAttribute('aria-hidden', 'false');
        window.requestAnimationFrame(() => closeReceiptBtn?.focus());
    };


    const closeReceipt = () => {
        receiptModal?.classList.remove('active');
        receiptModal?.setAttribute('aria-hidden', 'true');
        receiptPreview?.classList.remove('transaction-details-preview');
        activeReceiptSale = null;
        restoreModalOpener(receiptModal);
        if (activeSection === 'sales') focusSalesSearch({ select: true });
    };

    const renderTransactions = (items) => {
        if (!transactionsTableBody) return;
        transactionsTable?.classList.remove('returns-mode');

        if (transactionsTableHead) {
            transactionsTableHead.innerHTML = `
                <tr>
                    <th>Receipt no.</th>
                    <th>Customer</th>
                    <th>Date / time</th>
                    <th class="is-num">Items</th>
                    <th class="is-num">Total</th>
                    <th class="is-num">Cash</th>
                    <th class="is-num">Change</th>
                    <th class="is-action">Action</th>
                </tr>
            `;
        }

        if (!items.length) {
            transactionsTableBody.innerHTML = '<tr><td colspan="8" class="cashier-table-empty">No transactions found.</td></tr>';
            return;
        }

        const hasMore = cashierTransactionsPage < cashierTransactionsTotalPages;
        transactionsTableBody.innerHTML = items.map((transaction) => `
            <tr>
                <td><strong class="cashier-product-name">${escapeHtml(transaction.receipt_no || '-')}</strong>${transaction.cashier_name ? `<small>${escapeHtml(transaction.cashier_name)}</small>` : ''}</td>
                <td>${transaction.customer_name ? truncateText(transaction.customer_name) : '<span class="cashier-muted-value">Walk-in</span>'}</td>
                <td>${escapeHtml(formatReceiptDate(transaction.sold_at))}</td>
                <td class="is-num">${Number(transaction.total_items || 0)}</td>
                <td class="is-num"><span class="is-money">${money(transaction.total_amount)}</span></td>
                <td class="is-num">${(transaction.payment_method || 'cash') === 'cash'
                    ? money(transaction.cash_received)
                    : escapeHtml(transaction.payment_method_label || PAYMENT_LABELS[transaction.payment_method] || 'Cash')}</td>
                <td class="is-num">${(transaction.payment_method || 'cash') === 'cash' ? money(transaction.change_amount) : '<span class="cashier-muted-value">&mdash;</span>'}</td>
                <td class="is-action">
                    <button type="button" class="transaction-action-btn" data-view-receipt="${transaction.sale_id}" aria-label="Transaction details"><svg aria-hidden="true"><use href="#icon-eye"></use></svg><span>Details</span></button>
                </td>
            </tr>
        `).join('') + (hasMore ? `
            <tr class="cashier-transactions-lazy-row">
                <td colspan="8"><span class="cashier-products-lazy-spinner" aria-hidden="true"></span><span>Scroll to load more</span></td>
            </tr>
        ` : '');

        if (transactionsStatus) {
            const modeLabel = activeTransactionTab === 'wholesale' ? 'wholesale' : 'retail';
            transactionsStatus.textContent = `${pluralize(items.length, `${modeLabel} transaction`)} shown out of ${cashierTransactionsTotalRows.toLocaleString('en-PH')}.`;
        }

        window.requestAnimationFrame(maybeLoadCashierTransactionsFromPageScroll);
    };

    const renderReturnTransactions = (items) => {
        if (!transactionsTableBody) return;
        transactionsTable?.classList.add('returns-mode');

        if (transactionsTableHead) {
            transactionsTableHead.innerHTML = `
                <tr>
                    <th>Return no.</th>
                    <th>Receipt no.</th>
                    <th>Date / time</th>
                    <th class="is-num">Items returned</th>
                    <th class="is-num">Return amount</th>
                    <th class="is-action">Action</th>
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
                <td><strong class="cashier-product-name">${escapeHtml(returnRecord.return_no || '-')}</strong>${returnRecord.cashier_name ? `<small>${escapeHtml(returnRecord.cashier_name)}</small>` : ''}</td>
                <td>${truncateText(returnRecord.receipt_no)}</td>
                <td>${escapeHtml(formatReceiptDate(returnRecord.returned_at))}</td>
                <td class="is-num">${Number(returnRecord.total_items || 0)}</td>
                <td class="is-num"><span class="is-money">${money(returnRecord.total_return_amount)}</span></td>
                <td class="is-action">
                    <button type="button" class="transaction-action-btn" data-view-return="${returnRecord.return_id}" aria-label="Return details"><svg aria-hidden="true"><use href="#icon-eye"></use></svg><span>Details</span></button>
                </td>
            </tr>
        `).join('') + (hasMore ? `
            <tr class="cashier-transactions-lazy-row">
                <td colspan="6"><span class="cashier-products-lazy-spinner" aria-hidden="true"></span><span>Scroll to load more</span></td>
            </tr>
        ` : '');

        if (transactionsStatus) {
            transactionsStatus.textContent = `${pluralize(items.length, 'return')} shown out of ${cashierTransactionsTotalRows.toLocaleString('en-PH')}.`;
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
        if (append && transactionsLoading) return;
        if (append && cashierTransactionsPage >= cashierTransactionsTotalPages) return;

        const requestId = ++transactionsRequestId;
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
            if (requestId !== transactionsRequestId || requestedTab !== activeTransactionTab) return;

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
            if (requestId !== transactionsRequestId || requestedTab !== activeTransactionTab) return;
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

            const message = error.message || 'Failed to load transactions.';
            if (transactionsStatus) transactionsStatus.innerHTML = statusRetryMarkup(message, 'transactions');
            showCashierToast(message, 'error');
        } finally {
            if (requestId === transactionsRequestId) {
                transactionsLoading = false;
                window.requestAnimationFrame(maybeLoadCashierTransactionsFromPageScroll);
            }
        }
    };

    const setTransactionTab = async (tab) => {
        activeTransactionTab = ['sales', 'wholesale', 'returns'].includes(tab) ? tab : 'sales';

        transactionTabs.forEach((button) => {
            const active = button.dataset.transactionTab === activeTransactionTab;
            button.classList.toggle('active', active);
            button.setAttribute('aria-selected', String(active));
            button.tabIndex = active ? 0 : -1;
        });

        if (transactionSearchInput) {
            transactionSearchInput.placeholder = activeTransactionTab === 'returns'
                ? 'Search return or original receipt number'
                : activeTransactionTab === 'wholesale'
                    ? 'Search wholesale receipt or customer'
                    : 'Search retail receipt or customer';
        }

        await loadTransactions();
    };

    const completeSale = async () => {
        if (!cart.length) {
            setSaleFeedback('Cart is empty.', 'error');
            return;
        }

        const discount = cartDiscountDetails();
        const total = roundMoney(Math.max(0, discount.subtotal - discount.amount));
        const cashReceived = Number(cashReceivedInput?.value || 0);

        if (!Number.isFinite(cashReceived) || cashReceived < 0) {
            setSaleFeedback('Please enter a valid cash amount.', 'error');
            cashReceivedInput?.focus();
            return;
        }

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

        if (paymentMethod === 'cash' && cashReceived < total) {
            setSaleFeedback('Cash received is not enough.', 'error');
            return;
        }

        if (completeSaleBtn) {
            completeSaleBtn.disabled = true;
            completeSaleBtn.dataset.loading = 'true';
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
                    discount_reason: appliedDiscount.reason,
                    customer_id: saleMode === 'wholesale' && saleCustomer ? saleCustomer.id : null,
                    payment_method: paymentMethod,
                    payment_reference: paymentMethod === 'cash' ? '' : (paymentReferenceInput?.value.trim() || ''),
                    items: cart.map((item) => ({
                        product_id: item.id,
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
            if (paymentReferenceInput) paymentReferenceInput.value = '';
            paymentMethod = enabledPaymentMethods()[0] || 'cash';
            renderPaymentMethods();
            resetDiscount();
            setSaleCustomer(null, { refocus: false });
            // the confirmation screen carries the receipt number; the cart panel
            // only clears itself for the next sale
            setSaleFeedback();
            // the confirmation screen says this in full; a toast on top of it
            // would announce the same sale twice
            openSaleSuccess(result);
            if (result.updated_stock && typeof result.updated_stock === 'object') {
                patchProductStock(result.updated_stock);
            } else {
                await loadProducts();
            }
        } catch (error) {
            setSaleFeedback(error.message || 'Failed to complete sale.', 'error');
        } finally {
            if (completeSaleBtn) {
                delete completeSaleBtn.dataset.loading;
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

    if (salesProductSearch) {
        salesProductSearch.addEventListener('input', renderSalesProducts);
        salesProductSearch.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && salesProductSearch.value) {
                event.preventDefault();
                salesProductSearch.value = '';
                renderSalesProducts();
                return;
            }
            if (event.key !== 'Enter' || event.isComposing) return;

            const query = salesProductSearch.value.trim().toLowerCase();
            if (!query) return;
            const visibleProducts = filteredSalesProducts().filter((item) => salesProductAvailability(item).available);
            const exactMatch = visibleProducts.find((item) =>
                String(item.barcode || '').trim().toLowerCase() === query
                || String(item.product_code || '').trim().toLowerCase() === query
            );
            const product = exactMatch || (visibleProducts.length === 1 ? visibleProducts[0] : null);
            if (!product) {
                setSaleFeedback(visibleProducts.length ? 'More than one product matches. Refine the search.' : 'No sellable product matches that code.', 'error');
                return;
            }

            event.preventDefault();
            addToCart(product.id);
        });
    }
    if (salesCategoryFilter) salesCategoryFilter.addEventListener('change', renderSalesProducts);
    showUnavailableProducts?.addEventListener('change', renderSalesProducts);
    saleTypeButtons.forEach((button) => {
        button.addEventListener('click', () => setSaleMode(button.dataset.saleType));
    });
    if (productSearchInput) productSearchInput.addEventListener('input', filterProducts);
    if (productCategoryFilter) productCategoryFilter.addEventListener('change', filterProducts);
    productStockFilterButtons.forEach((button) => {
        button.addEventListener('click', () => setProductStockFilter(button.dataset.productStockFilter));
    });
    window.addEventListener('scroll', maybeLoadCashierProductsFromPageScroll, { passive: true });
    productsTableWrap?.addEventListener('scroll', maybeLoadCashierProductsFromPageScroll, { passive: true });
    window.addEventListener('resize', maybeLoadCashierProductsFromPageScroll);
    window.addEventListener('scroll', maybeLoadCashierTransactionsFromPageScroll, { passive: true });
    transactionsTableWrap?.addEventListener('scroll', maybeLoadCashierTransactionsFromPageScroll, { passive: true });
    window.addEventListener('resize', maybeLoadCashierTransactionsFromPageScroll);
    if (transactionDateFilter && !transactionDateFilter.value) transactionDateFilter.valueAsDate = new Date();
    if (transactionSearchInput) transactionSearchInput.addEventListener('input', () => {
        window.clearTimeout(transactionFilterTimer);
        transactionFilterTimer = window.setTimeout(() => void loadTransactions(), 220);
    });
    if (transactionDateFilter) transactionDateFilter.addEventListener('change', loadTransactions);
    clearTransactionFilters?.addEventListener('click', () => {
        if (transactionSearchInput) transactionSearchInput.value = '';
        if (transactionDateFilter) transactionDateFilter.value = '';
        void loadTransactions();
    });
    transactionTabs.forEach((button) => {
        button.addEventListener('click', () => setTransactionTab(button.dataset.transactionTab));
        button.addEventListener('keydown', (event) => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            const tabs = Array.from(transactionTabs);
            const currentIndex = tabs.indexOf(button);
            const nextIndex = event.key === 'Home'
                ? 0
                : event.key === 'End'
                    ? tabs.length - 1
                    : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
            const nextTab = tabs[nextIndex];
            nextTab.focus();
            void setTransactionTab(nextTab.dataset.transactionTab);
        });
    });
    cartPaymentMethods?.addEventListener('click', (event) => {
        const chip = event.target.closest('[data-payment-method]');
        if (chip) setPaymentMethod(chip.dataset.paymentMethod);
    });
    if (cashReceivedInput) cashReceivedInput.addEventListener('input', updateCartTotals);
    cashReceivedInput?.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' || event.isComposing) return;
        event.preventDefault();
        if (completeSaleBtn && !completeSaleBtn.disabled) completeSaleBtn.click();
    });
    posMobileReviewBtn?.addEventListener('click', () => {
        document.querySelector('.sales-cart-card')?.scrollIntoView({ block: 'start' });
    });
    customerPickerBtn?.addEventListener('click', () => {
        if (customerPickerIsOpen()) closeCustomerPicker();
        else openCustomerPicker();
    });
    customerWalkInBtn?.addEventListener('click', () => setSaleCustomer(null));
    customerSearchInput?.addEventListener('input', () => {
        window.clearTimeout(customerSearchTimer);
        customerSearchTimer = window.setTimeout(() => void searchCustomers(), 220);
    });
    customerSearchInput?.addEventListener('keydown', (event) => {
        if (event.isComposing) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            closeCustomerPicker({ focusTrigger: true });
            return;
        }
        if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
            event.preventDefault();
            if (!customerSearchResultsList.length) return;
            const step = event.key === 'ArrowDown' ? 1 : -1;
            customerActiveIndex = (customerActiveIndex + step + customerSearchResultsList.length) % customerSearchResultsList.length;
            renderCustomerResults();
            return;
        }
        if (event.key === 'Enter') {
            // Enter never reaches Complete sale from here; it picks the highlighted customer
            event.preventDefault();
            const customer = customerSearchResultsList[customerActiveIndex];
            if (customer) setSaleCustomer(customer);
        }
    });
    customerSearchResults?.addEventListener('mousedown', (event) => {
        // keep focus in the search field so the panel does not close before the click lands
        if (event.target.closest('[data-customer-index]')) event.preventDefault();
    });
    customerSearchResults?.addEventListener('click', (event) => {
        const option = event.target.closest('[data-customer-index]');
        const customer = option ? customerSearchResultsList[Number(option.dataset.customerIndex)] : null;
        if (customer) setSaleCustomer(customer);
    });
    customerPicker?.addEventListener('focusout', (event) => {
        if (customerPickerIsOpen() && event.relatedTarget && !customerPicker.contains(event.relatedTarget)) closeCustomerPicker();
    });
    document.addEventListener('click', (event) => {
        if (customerPickerIsOpen() && !customerPicker?.contains(event.target)) closeCustomerPicker();
    });
    renderCustomerPicker();
    // F2 goes back to the scanner field and F4 to the amount tendered, so a
    // sale can be rung up without reaching for the mouse
    document.addEventListener('keydown', (event) => {
        if (!['F2', 'F4'].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
        if (activeSection !== 'sales' || document.querySelector('.receipt-modal.active, .cashier-profile-overlay.active')) return;
        event.preventDefault();
        if (event.key === 'F2') {
            focusSalesSearch({ select: true });
        } else {
            cashReceivedInput?.focus();
            cashReceivedInput?.select();
        }
    });
    togglePaymentDetailsBtn?.addEventListener('click', () => {
        if (!cart.length) {
            setSaleFeedback('Add a product before applying a discount.', 'error');
            return;
        }
        setSaleFeedback();
        setDiscountEditorOpen(!discountEditorIsOpen());
    });
    cancelDiscountBtn?.addEventListener('click', () => {
        setSaleFeedback();
        setDiscountEditorOpen(false);
        togglePaymentDetailsBtn?.focus();
    });
    applyDiscountBtn?.addEventListener('click', applyDiscount);
    if (discountTypeInput) discountTypeInput.addEventListener('change', updateDiscountControls);
    if (discountValueInput) discountValueInput.addEventListener('input', updateCartTotals);
    discountReasonInput?.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' || event.isComposing) return;
        event.preventDefault();
        applyDiscount();
    });
    if (exactAmountBtn) {
        exactAmountBtn.addEventListener('click', () => {
            const discount = cartDiscountDetails({ preview: true });
            if (cashReceivedInput) cashReceivedInput.value = roundMoney(discount.subtotal - discount.amount).toFixed(2);
            updateCartTotals();
        });
    }
    if (returnReceiptSearch) {
        returnReceiptSearch.addEventListener('input', queueReturnSuggestions);
        returnReceiptSearch.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowDown' && !returnReceiptSuggestions?.hidden) {
                const firstSuggestion = returnReceiptSuggestions.querySelector('button');
                if (firstSuggestion) {
                    event.preventDefault();
                    firstSuggestion.focus();
                }
                return;
            }
            if (event.key !== 'Enter') return;
            event.preventDefault();
            findReturnReceipt();
        });
    }
    findReturnReceiptBtn?.addEventListener('click', () => findReturnReceipt());
    if (returnReceiptSuggestions) {
        returnReceiptSuggestions.addEventListener('click', (event) => {
            const button = event.target.closest('[data-receipt-no]');
            if (!button || !returnReceiptSearch) return;

            returnReceiptSearch.value = button.dataset.receiptNo || '';
            hideReturnSuggestions();
            findReturnReceipt();
        });
        returnReceiptSuggestions.addEventListener('keydown', (event) => {
            if (!['ArrowDown', 'ArrowUp', 'Escape'].includes(event.key)) return;
            event.preventDefault();
            if (event.key === 'Escape') {
                hideReturnSuggestions();
                returnReceiptSearch?.focus();
                return;
            }

            const suggestions = Array.from(returnReceiptSuggestions.querySelectorAll('button'));
            if (!suggestions.length) return;
            const currentIndex = suggestions.indexOf(document.activeElement);
            const direction = event.key === 'ArrowDown' ? 1 : -1;
            const nextIndex = (currentIndex + direction + suggestions.length) % suggestions.length;
            suggestions[nextIndex]?.focus();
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
        // Damaged or defective stock does not go back on the shelf: the row
        // clears its own restock box and says why.
        returnItemsTableBody.addEventListener('change', (event) => {
            const select = event.target.closest('[data-return-reason]');
            if (!select) return;
            const row = select.closest('tr[data-return-row]');
            const stockCheck = row?.querySelector('[data-return-stock]');
            const note = row?.querySelector('[data-return-note]');
            if (!stockCheck || !note) return;
            const keepOut = /damag|defect/i.test(select.value);
            if (keepOut) stockCheck.checked = false;
            note.textContent = keepOut ? `${select.value} — kept out of stock` : '';
            note.hidden = !keepOut;
        });
        returnItemsTableBody.addEventListener('change', updateReturnTotal);
    }
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', async () => {
            if (!cart.length) return;
            const confirmed = await requestActionConfirmation({
                title: 'Remove all cart items?',
                copy: `${pluralize(cart.length, 'cart item')} will be removed from this sale.${saleCustomer ? ` The customer goes back to walk-in.` : ''}`,
                confirmLabel: 'Clear Cart',
                tone: 'danger',
            });
            if (!confirmed) return;
            cart = [];
            resetDiscount();
            setSaleCustomer(null, { refocus: false });
            setSaleFeedback();
            renderCart();
            focusSalesSearch({ select: true });
        });
    }
    if (completeSaleBtn) completeSaleBtn.addEventListener('click', completeSale);
    if (closeReceiptBtn) closeReceiptBtn.addEventListener('click', closeReceipt);
    startNewSaleBtn?.addEventListener('click', startNewSale);
    saleSuccessModal?.addEventListener('click', (event) => {
        if (event.target === saleSuccessModal) startNewSale();
    });
    // The print stylesheet lays out the receipt wherever it sits, so the sale can
    // be printed from the confirmation without opening the receipt first.
    printSaleReceiptBtn?.addEventListener('click', async () => {
        if (!completedSale) return;
        printSaleReceiptBtn.disabled = true;
        activeReceiptSale = completedSale;
        await receiptSettingsReady;
        renderReceipt(completedSale);
        await waitForReceiptImages();
        printSaleReceiptBtn.disabled = false;
        window.print();
    });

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
            if (event.target.closest('[data-retry="products"]')) {
                void loadProducts();
                return;
            }
            const button = event.target.closest('[data-add-product]');
            if (!button) return;
            // a click keeps the focus it landed on, the way a click does
            addToCart(button.dataset.addProduct, { refocusSearch: false });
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
            const stepButton = event.target.closest('[data-cart-step]');
            if (stepButton) {
                const item = cart.find((cartItem) => String(cartItem.id) === String(stepButton.dataset.cartId));
                if (!item) return;
                const isWholesale = saleMode === 'wholesale';
                const step = Number(isWholesale ? 1 : quantityStep(item.selling_unit));
                const direction = stepButton.dataset.cartStep === 'increase' ? 1 : -1;
                const nextQuantity = Number(item.quantity) + (direction * step);
                updateCartQuantity(item.id, allowsDecimalQuantity(item.selling_unit) ? Math.round(nextQuantity * 100) / 100 : nextQuantity);
                return;
            }

            const button = event.target.closest('[data-remove-cart]');
            if (!button) return;
            cart = cart.filter((item) => String(item.id) !== String(button.dataset.removeCart));
            if (!cart.length) resetDiscount();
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
        const retryButton = event.target.closest('[data-retry="notifications"]');
        if (retryButton) {
            void loadCashierNotifications();
            return;
        }
        const item = event.target.closest('[data-cashier-notification-id]');
        if (!item) return;
        const notification = cashierNotifications.find((row) => Number(row.id) === Number(item.dataset.cashierNotificationId));
        if (!notification) return;
        try {
            await markCashierNotificationRead(notification.id);
        } catch (error) {
            showCashierToast(error.message || 'Unable to update notification.', 'error');
            return;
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
            showCashierToast('All notifications marked as read.');
        } catch (error) {
            showCashierToast(error.message || 'Unable to mark notifications as read.', 'error');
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
            showCashierToast('Notifications cleared.');
        } catch (error) {
            showCashierToast(error.message || 'Unable to clear notifications.', 'error');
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

    productsStatus?.addEventListener('click', (event) => {
        if (event.target.closest('[data-retry="products"]')) void loadProducts();
    });
    transactionsStatus?.addEventListener('click', (event) => {
        if (event.target.closest('[data-retry="transactions"]')) void loadTransactions();
    });

    closeCashierToastBtn?.addEventListener('click', hideCashierToast);
    closeCashierActionConfirmBtn?.addEventListener('click', () => finishActionConfirmation(false));
    cancelCashierActionConfirmBtn?.addEventListener('click', () => finishActionConfirmation(false));
    confirmCashierActionBtn?.addEventListener('click', () => finishActionConfirmation(true));
    cashierActionConfirmModal?.addEventListener('click', (event) => {
        if (event.target === cashierActionConfirmModal) finishActionConfirmation(false);
    });

    document.addEventListener('keydown', (event) => {
        const activeModal = [cashierActionConfirmModal, cashierSensitiveConfirmModal, cashierPasswordModal, cashierProfileModal, saleSuccessModal, receiptModal]
            .find((modal) => modal?.classList.contains('active'));

        if (event.key === 'Tab' && activeModal) {
            const focusable = Array.from(activeModal.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'))
                .filter((element) => !element.hidden && element.getClientRects().length > 0);
            if (focusable.length) {
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
            return;
        }

        if (event.key !== 'Escape') return;

        const userMenuWasOpen = Boolean(cashierUserDropdown && !cashierUserDropdown.hidden);
        closeCashierUserDropdown();
        closeCashierNotificationDropdown();
        if (userMenuWasOpen) {
            cashierUserMenuBtn?.focus();
            return;
        }
        if (cashierActionConfirmModal?.classList.contains('active')) {
            finishActionConfirmation(false);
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
        if (saleSuccessModal?.classList.contains('active')) {
            startNewSale();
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
    closeCashierPasswordBtn?.addEventListener('click', closeCashierPasswordModal);

    if (cashierPasswordModal) {
        cashierPasswordModal.addEventListener('click', (event) => {
            if (event.target === cashierPasswordModal) {
                closeCashierPasswordModal();
                showCashierToast('Password updated successfully.');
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
    closeCashierProfileBtn?.addEventListener('click', closeCashierProfileModal);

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
    closeCashierSensitiveBtn?.addEventListener('click', closeSensitiveConfirmModal);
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

            if (contactNumber && !/^\d{11}$/.test(contactNumber)) {
                if (cashierProfileFeedback) {
                    cashierProfileFeedback.textContent = 'Contact number, when given, must contain exactly 11 digits.';
                    cashierProfileFeedback.className = 'cashier-profile-feedback error';
                }
                cashierProfileContactInput?.focus();
                return;
            }

            if ((emailChanged || contactChanged) && !currentPassword) {
                if (cashierProfileFeedback) {
                    cashierProfileFeedback.textContent = 'Password is required to change your email or contact number.';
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
                        cashierProfileFeedback.textContent = result.message || 'Confirmation link sent to the new email.';
                        cashierProfileFeedback.className = 'cashier-profile-feedback success';
                    }
                    showCashierToast(result.message || 'Confirmation sent to the new email.');
                } else {
                    closeCashierProfileModal();
                    showCashierToast('Profile updated successfully.');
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

    // stock sold at another till, or received in the office, has to reach this
    // catalogue: the cashier is selling from the numbers on this screen
    void watchForCashierChanges();
    setInterval(() => {
        if (document.hidden) return;
        void watchForCashierChanges();
        refreshStaleTransactions();
    }, 10000);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) return;
        void loadCashierNotifications();
        void watchForCashierChanges();
    });
    let requestedSection = '';
    try {
        requestedSection = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    } catch (error) {
        requestedSection = '';
    }
    // panels switch before setActiveSection's first await, so the page
    // cashier-boot.js kept hidden can show straight after this call
    void setActiveSection(Object.hasOwn(panels, requestedSection) ? requestedSection : 'sales');
    delete document.documentElement.dataset.bootSection;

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
