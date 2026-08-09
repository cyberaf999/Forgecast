const redirectLocalFileToXampp = () => {
    if (window.location.protocol !== 'file:') {
        return false;
    }

    const page = window.location.pathname.split('/').pop() || 'login.html';
    window.location.href = `http://localhost/Forgecast/${page}`;
    return true;
};

if (!redirectLocalFileToXampp()) {
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const contentHeaderTitle = document.querySelector('.content-header-title');
    const contentHeaderLabel = document.querySelector('.content-header-label');
    const adminHeaderDate = document.getElementById('adminHeaderDate');
    const adminNotificationBtn = document.getElementById('adminNotificationBtn');
    const adminNotificationBadge = document.getElementById('adminNotificationBadge');
    const adminNotificationDropdown = document.getElementById('adminNotificationDropdown');
    const adminNotificationList = document.getElementById('adminNotificationList');
    const markAllNotificationsRead = document.getElementById('markAllNotificationsRead');
    const adminToast = document.getElementById('adminToast');
    const bulkRestockModal = document.getElementById('bulkRestockModal');
    const addItemModal = document.getElementById('addItemModal');
    const editItemModal = document.getElementById('editItemModal');
    const cashierAccountModal = document.getElementById('cashierAccountModal');
    const supplierModal = document.getElementById('supplierModal');
    const supplierDetailsModal = document.getElementById('supplierDetailsModal');
    const inventoryOptionModal = document.getElementById('inventoryOptionModal');
    const closeBulkRestockModal = document.getElementById('closeBulkRestockModal');
    const closeAddItemModal = document.getElementById('closeAddItemModal');
    const closeEditItemModal = document.getElementById('closeEditItemModal');
    const closeCashierAccountModal = document.getElementById('closeCashierAccountModal');
    const closeSupplierModal = document.getElementById('closeSupplierModal');
    const closeSupplierDetailsModal = document.getElementById('closeSupplierDetailsModal');
    const closeInventoryOptionModal = document.getElementById('closeInventoryOptionModal');
    const cancelAddItemBtn = document.getElementById('cancelAddItemBtn');
    const cancelCashierAccountBtn = document.getElementById('cancelCashierAccountBtn');
    const openCashierAccountModal = document.getElementById('openCashierAccountModal');
    const openSupplierModal = document.getElementById('openSupplierModal');
    const openCategoryOptionModalBtn = document.getElementById('openCategoryOptionModal');
    const openUnitOptionModalBtn = document.getElementById('openUnitOptionModal');
    const openAddProductModal = document.getElementById('openAddProductModal');
    const openEditProductModal = document.getElementById('openEditProductModal');
    const adminUserMenuBtn = document.getElementById('adminUserMenuBtn');
    const adminUserDropdown = document.getElementById('adminUserDropdown');
    const adminAvatarInitial = document.getElementById('adminAvatarInitial');
    const adminProfileName = document.getElementById('adminProfileName');
    const adminProfileRole = document.getElementById('adminProfileRole');
    const adminDropdownName = document.getElementById('adminDropdownName');
    const adminDropdownEmail = document.getElementById('adminDropdownEmail');
    const openAdminProfileBtn = document.getElementById('openAdminProfileBtn');
    const toggleAdminThemeBtn = document.getElementById('toggleAdminThemeBtn');
    const adminThemeLabel = document.getElementById('adminThemeLabel');
    const adminThemeIcon = document.getElementById('adminThemeIcon');
    const adminProfileModal = document.getElementById('adminProfileModal');
    const closeAdminProfileModal = document.getElementById('closeAdminProfileModal');
    const cancelAdminProfileBtn = document.getElementById('cancelAdminProfileBtn');
    const adminProfileForm = document.getElementById('adminProfileForm');
    const adminProfileAvatarPreview = document.getElementById('adminProfileAvatarPreview');
    const adminProfileNameInput = document.getElementById('adminProfileNameInput');
    const adminProfileUsernameInput = document.getElementById('adminProfileUsernameInput');
    const adminProfileFeedback = document.getElementById('adminProfileFeedback');
    const saveAdminProfileBtn = document.getElementById('saveAdminProfileBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const productCodeInput = document.getElementById('productCode');
    const itemCategoryInput = document.getElementById('itemCategory');
    const purchaseUnitInput = document.getElementById('purchaseUnit');
    const costPerPurchaseUnitInput = document.getElementById('costPerPurchaseUnit');
    const soldDifferentUnitInput = document.getElementById('soldDifferentUnit');
    const sellingUnitInput = document.getElementById('sellingUnit');
    const unitsPerPurchaseInput = document.getElementById('unitsPerPurchase');
    const differentUnitFields = document.querySelectorAll('.different-unit-field');
    const conversionHelper = document.getElementById('conversionHelper');
    const itemPriceInput = document.getElementById('itemPrice');
    const targetStockInput = document.getElementById('targetStock');
    const itemSupplierInput = document.getElementById('itemSupplier');
    const summaryTotalStock = document.getElementById('summaryTotalStock');
    const summaryTotalCost = document.getElementById('summaryTotalCost');
    const summaryCostPerUnit = document.getElementById('summaryCostPerUnit');
    const summaryProfitPerUnit = document.getElementById('summaryProfitPerUnit');
    const summaryFormula = document.getElementById('summaryFormula');
    const addItemForm = document.getElementById('addItemForm');
    const addItemFeedback = document.getElementById('addItemFeedback');
    const saveItemBtn = document.getElementById('saveItemBtn');
    const editItemForm = document.getElementById('editItemForm');
    const editItemIdInput = document.getElementById('editItemId');
    const editProductCodeInput = document.getElementById('editProductCode');
    const editItemNameInput = document.getElementById('editItemName');
    const editItemCategoryInput = document.getElementById('editItemCategory');
    const editItemSupplierInput = document.getElementById('editItemSupplier');
    const editItemBarcodeInput = document.getElementById('editItemBarcode');
    const editItemPriceInput = document.getElementById('editItemPrice');
    const editTargetStockInput = document.getElementById('editTargetStock');
    const editItemFeedback = document.getElementById('editItemFeedback');
    const cancelEditItemBtn = document.getElementById('cancelEditItemBtn');
    const saveEditItemBtn = document.getElementById('saveEditItemBtn');
    const cashierAccountForm = document.getElementById('cashierAccountForm');
    const cashierAccountModalTitle = document.getElementById('cashierAccountModalTitle');
    const cashierAccountModeInput = document.getElementById('cashierAccountMode');
    const cashierAccountIdInput = document.getElementById('cashierAccountId');
    const cashierFullNameInput = document.getElementById('cashierFullName');
    const cashierUsernameInput = document.getElementById('cashierUsername');
    const cashierRoleInput = document.getElementById('cashierRole');
    const cashierEmailInput = document.getElementById('cashierEmail');
    const cashierContactNumberInput = document.getElementById('cashierContactNumber');
    const cashierPasswordInput = document.getElementById('cashierPassword');
    const cashierConfirmPasswordInput = document.getElementById('cashierConfirmPassword');
    const cashierPasswordFields = document.querySelectorAll('.cashier-password-field');
    const cashierAccountFeedback = document.getElementById('cashierAccountFeedback');
    const saveCashierAccountBtn = document.getElementById('saveCashierAccountBtn');
    const tempPasswordModal = document.getElementById('tempPasswordModal');
    const generatedTempPassword = document.getElementById('generatedTempPassword');
    const copyTempPasswordBtn = document.getElementById('copyTempPasswordBtn');
    const closeTempPasswordBtn = document.getElementById('closeTempPasswordBtn');
    const dashboardPanel = document.getElementById('dashboardPanel');
    const dashboardTodaySales = document.getElementById('dashboardTodaySales');
    const dashboardGrossProfit = document.getElementById('dashboardGrossProfit');
    const dashboardTransactions = document.getElementById('dashboardTransactions');
    const dashboardItemsSold = document.getElementById('dashboardItemsSold');
    const dashboardSalesChart = document.getElementById('dashboardSalesChart');
    const dashboardChartTooltip = document.getElementById('dashboardChartTooltip');
    const dashboardStockAlertList = document.getElementById('dashboardStockAlertList');
    const accountsPanel = document.getElementById('accountsPanel');
    const suppliersPanel = document.getElementById('suppliersPanel');
    const inventoryCategoriesPanel = document.getElementById('inventoryCategoriesPanel');
    const inventoryUnitsPanel = document.getElementById('inventoryUnitsPanel');
    const settingsPanel = document.getElementById('settingsPanel');
    const movementHistoryPanel = document.getElementById('movementHistoryPanel');
    const stockRecordsTabPanel = document.getElementById('stockRecordsTabPanel');
    const stockTabButtons = document.querySelectorAll('[data-stock-tab]');
    const settingsTabs = document.querySelectorAll('[data-settings-tab]');
    const settingsTabPanels = document.querySelectorAll('[data-settings-panel]');
    const productsPanel = document.getElementById('productsPanel');
    const criticalStockPanel = document.getElementById('criticalStockPanel');
    const salesReportsPanel = document.getElementById('salesReportsPanel');
    const purchaseReportsPanel = document.getElementById('purchaseReportsPanel');
    const returnReportsPanel = document.getElementById('returnReportsPanel');
    const expensesPanel = document.getElementById('expensesPanel');
    const expenseSearch = document.getElementById('expenseSearch');
    const expenseCategoryFilter = document.getElementById('expenseCategoryFilter');
    const expenseMonthlyTotal = document.getElementById('expenseMonthlyTotal');
    const expenseEntryCount = document.getElementById('expenseEntryCount');
    const expenseStatus = document.getElementById('expenseStatus');
    const expenseTableBody = document.getElementById('expenseTableBody');
    const storeSettingsForm = document.getElementById('storeSettingsForm');
    const receiptSettingsForm = document.getElementById('receiptSettingsForm');
    const stockSettingsForm = document.getElementById('stockSettingsForm');
    const securitySettingsForm = document.getElementById('securitySettingsForm');
    const settingsEmailVerificationBadge = document.getElementById('settingsEmailVerificationBadge');
    const settingsSecurityEmail = document.getElementById('settingsSecurityEmail');
    const settingsSecurityPhone = document.getElementById('settingsSecurityPhone');
    const settingsPasswordChanged = document.getElementById('settingsPasswordChanged');
    const verifySettingsEmailBtn = document.getElementById('verifySettingsEmailBtn');
    const updateSettingsEmailBtn = document.getElementById('updateSettingsEmailBtn');
    const updateSettingsPhoneBtn = document.getElementById('updateSettingsPhoneBtn');
    const updateSettingsPasswordBtn = document.getElementById('updateSettingsPasswordBtn');
    const settingsEmailModal = document.getElementById('settingsEmailModal');
    const settingsPhoneModal = document.getElementById('settingsPhoneModal');
    const settingsVerifyEmailModal = document.getElementById('settingsVerifyEmailModal');
    const settingsPasswordModal = document.getElementById('settingsPasswordModal');
    const settingsSecurityConfirmModal = document.getElementById('settingsSecurityConfirmModal');
    const settingsSecurityConfirmForm = document.getElementById('settingsSecurityConfirmForm');
    const settingsEmailForm = document.getElementById('settingsEmailForm');
    const settingsPhoneForm = document.getElementById('settingsPhoneForm');
    const settingsVerifyEmailForm = document.getElementById('settingsVerifyEmailForm');
    const settingsPasswordForm = document.getElementById('settingsPasswordForm');
    let pendingSecurityAction = '';
    let verifiedSettingsPassword = '';
    const activityLogSearch = document.getElementById('activityLogSearch');
    const activityLogTypeFilter = document.getElementById('activityLogTypeFilter');
    const activityLogStartDate = document.getElementById('activityLogStartDate');
    const activityLogEndDate = document.getElementById('activityLogEndDate');
    const exportActivityLogBtn = document.getElementById('exportActivityLogBtn');
    const activityLogPrevBtn = document.getElementById('activityLogPrevBtn');
    const activityLogNextBtn = document.getElementById('activityLogNextBtn');
    const activityLogPageLabel = document.getElementById('activityLogPageLabel');
    const movementHistorySearch = document.getElementById('movementHistorySearch');
    const movementHistoryTypeFilter = document.getElementById('movementHistoryTypeFilter');
    const movementHistoryStartDate = document.getElementById('movementHistoryStartDate');
    const movementHistoryEndDate = document.getElementById('movementHistoryEndDate');
    const movementHistoryStatus = document.getElementById('movementHistoryStatus');
    const movementHistoryTableBody = document.getElementById('movementHistoryTableBody');
    const movementHistoryPrevBtn = document.getElementById('movementHistoryPrevBtn');
    const movementHistoryNextBtn = document.getElementById('movementHistoryNextBtn');
    const movementHistoryPageLabel = document.getElementById('movementHistoryPageLabel');
    const productsSearch = document.getElementById('productsSearch');
    const productsCategoryFilter = document.getElementById('productsCategoryFilter');
    const productsStatus = document.getElementById('productsStatus');
    const productsTableBody = document.getElementById('productsTableBody');
    const productsPagination = document.getElementById('productsPagination');
    const productsPrevPage = document.getElementById('productsPrevPage');
    const productsNextPage = document.getElementById('productsNextPage');
    const productsPageInfo = document.getElementById('productsPageInfo');
    const criticalSearch = document.getElementById('criticalSearch');
    const criticalCategoryFilter = document.getElementById('criticalCategoryFilter');
    const criticalStatusFilter = document.getElementById('criticalStatusFilter');
    const bulkRestockBtn = document.getElementById('bulkRestockBtn');
    const closePurchaseModal = document.getElementById('closePurchaseModal');
    const bulkRestockForm = document.getElementById('bulkRestockForm');
    const bulkPurchaseDateInput = document.getElementById('bulkPurchaseDate');
    const bulkInvoiceNoInput = document.getElementById('bulkInvoiceNo');
    const bulkSupplierInput = document.getElementById('bulkSupplier');
    const bulkNotesInput = document.getElementById('bulkNotes');
    const bulkRestockRows = document.getElementById('bulkRestockRows');
    const addBulkRestockRowBtn = document.getElementById('addBulkRestockRow');
    const bulkRestockFeedback = document.getElementById('bulkRestockFeedback');
    const saveBulkRestockBtn = document.getElementById('saveBulkRestockBtn');
    const criticalStatus = document.getElementById('criticalStatus');
    const criticalTableBody = document.getElementById('criticalTableBody');
    const criticalPagination = document.getElementById('criticalPagination');
    const criticalPrevPage = document.getElementById('criticalPrevPage');
    const criticalNextPage = document.getElementById('criticalNextPage');
    const criticalPageInfo = document.getElementById('criticalPageInfo');
    const criticalOutCount = document.getElementById('criticalOutCount');
    const normalStockCount = document.getElementById('normalStockCount');
    const lowStockCount = document.getElementById('lowStockCount');
    const salesReportRangeButtons = document.querySelectorAll('[data-sales-range]');
    const salesReportStartDate = document.getElementById('salesReportStartDate');
    const salesReportEndDate = document.getElementById('salesReportEndDate');
    const salesReportTotalSales = document.getElementById('salesReportTotalSales');
    const salesReportTransactions = document.getElementById('salesReportTransactions');
    const salesReportItemsSold = document.getElementById('salesReportItemsSold');
    const salesReportGrossProfit = document.getElementById('salesReportGrossProfit');
    const salesReportStatus = document.getElementById('salesReportStatus');
    const salesReportTableBody = document.getElementById('salesReportTableBody');
    const salesReportPagination = document.getElementById('salesReportPagination');
    const salesReportPrevPage = document.getElementById('salesReportPrevPage');
    const salesReportNextPage = document.getElementById('salesReportNextPage');
    const salesReportPageInfo = document.getElementById('salesReportPageInfo');
    const exportSalesReportBtn = document.getElementById('exportSalesReportBtn');
    const printSalesReportBtn = document.getElementById('printSalesReportBtn');
    const salesReportPrintArea = document.getElementById('salesReportPrintArea');
    const purchaseReportRangeButtons = document.querySelectorAll('[data-purchase-range]');
    const purchaseReportStartDate = document.getElementById('purchaseReportStartDate');
    const purchaseReportEndDate = document.getElementById('purchaseReportEndDate');
    const purchaseReportTotalCost = document.getElementById('purchaseReportTotalCost');
    const purchaseReportRecords = document.getElementById('purchaseReportRecords');
    const purchaseReportStockAdded = document.getElementById('purchaseReportStockAdded');
    const purchaseReportSuppliers = document.getElementById('purchaseReportSuppliers');
    const purchaseReportStatus = document.getElementById('purchaseReportStatus');
    const purchaseReportTableBody = document.getElementById('purchaseReportTableBody');
    const purchaseReportPagination = document.getElementById('purchaseReportPagination');
    const purchaseReportPrevPage = document.getElementById('purchaseReportPrevPage');
    const purchaseReportNextPage = document.getElementById('purchaseReportNextPage');
    const purchaseReportPageInfo = document.getElementById('purchaseReportPageInfo');
    const exportPurchaseReportBtn = document.getElementById('exportPurchaseReportBtn');
    const printPurchaseReportBtn = document.getElementById('printPurchaseReportBtn');
    const purchaseReportPrintArea = document.getElementById('purchaseReportPrintArea');
    const returnReportRangeButtons = document.querySelectorAll('[data-return-range]');
    const returnReportSearch = document.getElementById('returnReportSearch');
    const returnReportStartDate = document.getElementById('returnReportStartDate');
    const returnReportEndDate = document.getElementById('returnReportEndDate');
    const returnReportTotalAmount = document.getElementById('returnReportTotalAmount');
    const returnReportRecords = document.getElementById('returnReportRecords');
    const returnReportItemsReturned = document.getElementById('returnReportItemsReturned');
    const returnReportReturnedStock = document.getElementById('returnReportReturnedStock');
    const returnReportStatus = document.getElementById('returnReportStatus');
    const returnReportTableBody = document.getElementById('returnReportTableBody');
    const returnReportPagination = document.getElementById('returnReportPagination');
    const returnReportPrevPage = document.getElementById('returnReportPrevPage');
    const returnReportNextPage = document.getElementById('returnReportNextPage');
    const returnReportPageInfo = document.getElementById('returnReportPageInfo');
    const exportReturnReportBtn = document.getElementById('exportReturnReportBtn');
    const printReturnReportBtn = document.getElementById('printReturnReportBtn');
    const returnReportPrintArea = document.getElementById('returnReportPrintArea');
    const purchasePanel = document.getElementById('purchasePanel');
    const adminExpenseModal = document.getElementById('adminExpenseModal');
    const adminExpenseForm = document.getElementById('adminExpenseForm');
    const adminExpenseFeedback = document.getElementById('adminExpenseFeedback');
    const saveAdminExpenseBtn = document.getElementById('saveAdminExpenseBtn');
    const purchaseForm = document.getElementById('purchaseForm');
    const purchaseProductPicker = document.getElementById('purchaseProductPicker');
    const purchaseProductSearch = document.getElementById('purchaseProductSearch');
    const purchaseProductSelect = document.getElementById('purchaseProductSelect');
    const purchaseProductResults = document.getElementById('purchaseProductResults');
    const purchaseSupplierInput = document.getElementById('purchaseSupplier');
    const purchaseDateInput = document.getElementById('purchaseDate');
    const purchaseReferenceNoInput = document.getElementById('purchaseReferenceNo');
    const purchaseQuantityReceivedInput = document.getElementById('purchaseQuantityReceived');
    const purchaseCostReceivedInput = document.getElementById('purchaseCostReceived');
    const purchaseSellingPriceInput = document.getElementById('purchaseSellingPrice');
    const purchaseNotesInput = document.getElementById('purchaseNotes');
    const purchaseCurrentStock = document.getElementById('purchaseCurrentStock');
    const purchaseStockToAdd = document.getElementById('purchaseStockToAdd');
    const purchaseStockAfter = document.getElementById('purchaseStockAfter');
    const purchasePricePreview = document.getElementById('purchasePricePreview');
    const purchaseConversionText = document.getElementById('purchaseConversionText');
    const purchaseFeedback = document.getElementById('purchaseFeedback');
    const resetPurchaseBtn = document.getElementById('resetPurchaseBtn');
    const savePurchaseBtn = document.getElementById('savePurchaseBtn');
    const accountsStatus = document.getElementById('accountsStatus');
    const accountsTableBody = document.getElementById('accountsTableBody');
    const accountsTableWrap = document.getElementById('accountsTableWrap');
    const accountsSearch = document.getElementById('accountsSearch');
    const accountsStatusFilterBtn = document.getElementById('accountsStatusFilterBtn');
    const accountsStatusMenu = document.getElementById('accountsStatusMenu');
    const accountsStatusLabel = document.getElementById('accountsStatusLabel');
    const accountsViewOptions = document.querySelectorAll('[data-accounts-view]');
    const accountsPagination = document.getElementById('accountsPagination');
    const accountsPrevPage = document.getElementById('accountsPrevPage');
    const accountsNextPage = document.getElementById('accountsNextPage');
    const accountsPageInfo = document.getElementById('accountsPageInfo');
    const accountConfirmDialog = document.getElementById('accountConfirmDialog');
    const accountConfirmTitle = document.getElementById('accountConfirmTitle');
    const accountConfirmMessage = document.getElementById('accountConfirmMessage');
    const cancelAccountConfirmBtn = document.getElementById('cancelAccountConfirmBtn');
    const confirmAccountActionBtn = document.getElementById('confirmAccountActionBtn');
    const supplierForm = document.getElementById('supplierForm');
    const supplierModalTitle = document.getElementById('supplierModalTitle');
    const supplierIdInput = document.getElementById('supplierId');
    const supplierNameInput = document.getElementById('supplierName');
    const supplierContactPersonInput = document.getElementById('supplierContactPerson');
    const supplierContactNumberInput = document.getElementById('supplierContactNumber');
    const supplierEmailInput = document.getElementById('supplierEmail');
    const supplierAddressInput = document.getElementById('supplierAddress');
    const supplierNotesInput = document.getElementById('supplierNotes');
    const supplierFeedback = document.getElementById('supplierFeedback');
    const saveSupplierBtn = document.getElementById('saveSupplierBtn');
    const suppliersSearch = document.getElementById('suppliersSearch');
    const suppliersStatus = document.getElementById('suppliersStatus');
    const suppliersTableBody = document.getElementById('suppliersTableBody');
    const supplierNameOptions = document.getElementById('supplierNameOptions');
    const supplierDetailsTitle = document.getElementById('supplierDetailsTitle');
    const supplierDetailsProductCount = document.getElementById('supplierDetailsProductCount');
    const supplierDetailsProductsBody = document.getElementById('supplierDetailsProductsBody');
    const supplierDetailsProductsTable = supplierDetailsProductsBody?.closest('table');
    const supplierDetailsProductsHead = supplierDetailsProductsTable?.querySelector('thead');
    const categoryOptionsSearch = document.getElementById('categoryOptionsSearch');
    const unitOptionsSearch = document.getElementById('unitOptionsSearch');
    const inventoryOptionsTabs = document.querySelectorAll('[data-inventory-options-tab]');
    const categoryOptionsTableBody = document.getElementById('categoryOptionsTableBody');
    const unitOptionsTableBody = document.getElementById('unitOptionsTableBody');
    const inventoryOptionForm = document.getElementById('inventoryOptionForm');
    const inventoryOptionModalTitle = document.getElementById('inventoryOptionModalTitle');
    const inventoryOptionIdInput = document.getElementById('inventoryOptionId');
    const inventoryOptionTypeInput = document.getElementById('inventoryOptionType');
    const inventoryOptionNameInput = document.getElementById('inventoryOptionName');
    const inventoryOptionFeedback = document.getElementById('inventoryOptionFeedback');
    const passwordToggleButtons = document.querySelectorAll('[data-toggle-password]');
    let suppliersCache = [];
    let activeInventoryOptionsTab = 'category';
    let inventoryOptionsCache = { category: [], unit: [] };
    const inventoryOptionsPanels = {
        category: inventoryCategoriesPanel,
        unit: inventoryUnitsPanel,
    };
    const inventoryOptionsSearchInputs = {
        category: categoryOptionsSearch,
        unit: unitOptionsSearch,
    };
    const openInventoryOptionModalButtons = {
        category: openCategoryOptionModalBtn,
        unit: openUnitOptionModalBtn,
    };
    const inventoryOptionsTableBodies = {
        category: categoryOptionsTableBody,
        unit: unitOptionsTableBody,
    };
    let accountsCache = [];
    let productsCache = [];
    let purchaseItemsCache = [];
    let productsCurrentPage = 1;
    const productsPerPage = 10;
    let criticalCurrentPage = 1;
    const criticalPerPage = 10;
    let salesReportRows = [];
    let salesReportCurrentPage = 1;
    const salesReportPerPage = 10;
    let purchaseReportRows = [];
    let purchaseReportCurrentPage = 1;
    const purchaseReportPerPage = 10;
    let returnReportRows = [];
    let returnReportCurrentPage = 1;
    const returnReportPerPage = 10;
    let expenseRows = [];
    let expenseCurrentPage = 1;
    let expenseTotalPages = 1;
    let expenseSearchTimer = null;
    let accountsCurrentView = 'active';
    let accountsCurrentPage = 1;
    const accountsPerPage = 5;
    let addItemInitialValue = '';
    let editItemInitialValue = '';
    let cashierAccountInitialValue = '';
    let lastPurchaseProductId = '';
    let adminToastTimer = null;
    let bulkRestockRowId = 0;
    let bulkRestockRowsState = [];
    let supplierShortcutTarget = null;
    let currentAdminUser = null;
    let activityLogRows = [];
    let activityLogPage = 1;
    let activityLogTotalPages = 1;
    const activityLogLimit = 10;
    let movementHistoryRows = [];
    let movementHistoryPage = 1;
    let movementHistoryTotalPages = 1;
    const movementHistoryLimit = 10;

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

    const setPasswordToggleIcon = (button, isVisible) => {
        const icon = button.querySelector('.eye-icon');
        if (!icon) return;

        icon.innerHTML = isVisible ? passwordIcons.visible : passwordIcons.hidden;
        button.setAttribute('aria-label', isVisible ? 'Hide password' : 'Show password');
    };

    const syncPasswordToggleIcon = (input) => {
        if (!input) return;

        const button = document.querySelector(`[data-toggle-password="${input.id}"]`);
        if (!button) return;

        setPasswordToggleIcon(button, input.type === 'text');
    };

    const showAdminToast = (message, type = 'success') => {
        if (!adminToast) return;

        window.clearTimeout(adminToastTimer);
        adminToast.textContent = message;
        adminToast.className = `admin-toast ${type} active`;

        adminToastTimer = window.setTimeout(() => {
            adminToast.classList.remove('active');
        }, 2800);
    };

    const showTemporaryPasswordModal = (password) => {
        if (!tempPasswordModal || !generatedTempPassword || !password) return;

        generatedTempPassword.textContent = password;
        tempPasswordModal.classList.add('active');
        tempPasswordModal.setAttribute('aria-hidden', 'false');
    };

    const closeTemporaryPasswordModal = () => {
        if (!tempPasswordModal) return;

        tempPasswordModal.classList.remove('active');
        tempPasswordModal.setAttribute('aria-hidden', 'true');
    };

    const generateProductCode = () => {
        const randomPart = Math.floor(1000 + Math.random() * 9000);
        return `PRD-${randomPart}`;
    };

    const numberValue = (input) => {
        const value = Number(input?.value || 0);
        return Number.isFinite(value) ? value : 0;
    };

    const formatMoney = (value) => {
        return `\u20b1 ${Number(value || 0).toFixed(2)}`;
    };

    const formatQuantity = (value) => {
        return Number(value || 0).toLocaleString('en-PH', {
            minimumFractionDigits: Number.isInteger(Number(value || 0)) ? 0 : 2,
            maximumFractionDigits: 2,
        });
    };

    const tableFillerRows = (visibleCount, rowsPerPage, colspan) => {
        const missingRows = Math.max(0, rowsPerPage - visibleCount);

        return Array.from({ length: missingRows }, () => (
            `<tr class="table-filler-row"><td colspan="${colspan}">&nbsp;</td></tr>`
        )).join('');
    };

    const selectedPurchaseItem = () => {
        return purchaseItemsCache.find((item) => String(item.id) === String(purchaseProductSelect?.value || '')) || null;
    };

    const renderPurchaseProductOptions = (showAll = false) => {
        if (!purchaseProductResults) return;
        if (purchaseProductSearch?.readOnly) {
            purchaseProductResults.classList.remove('active');
            purchaseProductResults.innerHTML = '';
            return;
        }

        const searchValue = String(purchaseProductSearch?.value || '').trim().toLowerCase();
        const filteredItems = purchaseItemsCache.filter((item) => {
            const searchableText = [
                item.product_code,
                item.name,
                item.category,
                item.supplier,
            ].join(' ').toLowerCase();

            return !searchValue || searchableText.includes(searchValue);
        }).slice(0, showAll || searchValue ? 8 : 0);

        if (!filteredItems.length) {
            purchaseProductResults.innerHTML = searchValue
                ? '<button type="button" class="search-select-empty" disabled>No products found.</button>'
                : '';
        } else {
            purchaseProductResults.innerHTML = filteredItems.map((item) => {
                return `
                    <button type="button" class="search-select-option" data-purchase-product-id="${item.id}">
                        <strong>${escapeHtml(item.product_code)} - ${escapeHtml(item.name)}</strong>
                        <span>${escapeHtml(item.category || 'No category')} | Stock: ${formatQuantity(item.stock)} ${escapeHtml(item.selling_unit || '')}</span>
                    </button>
                `;
            }).join('');
        }

        purchaseProductResults.classList.toggle('active', filteredItems.length > 0 || Boolean(searchValue));
    };

    const selectPurchaseProduct = (product) => {
        if (!product || !purchaseProductSelect || !purchaseProductSearch) return;

        purchaseProductSelect.value = product.id;
        purchaseProductSearch.value = product.name || '';
        purchaseProductSearch.title = product.product_code
            ? `${product.product_code} - ${product.name || ''}`
            : product.name || '';
        if (purchaseProductResults) {
            purchaseProductResults.classList.remove('active');
            purchaseProductResults.innerHTML = '';
        }
        updatePurchasePreview();
    };

    const setPurchaseFeedback = (message = '', type = '') => {
        if (!purchaseFeedback) return;

        purchaseFeedback.textContent = message;
        purchaseFeedback.className = 'form-feedback';

        if (type) {
            purchaseFeedback.classList.add(type);
        }
    };

    const clearPurchaseProductState = () => {
        if (purchaseProductSelect) purchaseProductSelect.value = '';
        if (purchaseProductSearch) {
            purchaseProductSearch.value = '';
            purchaseProductSearch.title = '';
        }
        if (purchaseProductResults) {
            purchaseProductResults.classList.remove('active');
            purchaseProductResults.innerHTML = '';
        }

        lastPurchaseProductId = '';

        if (purchaseSupplierInput) purchaseSupplierInput.value = '';
        if (purchaseCostReceivedInput) purchaseCostReceivedInput.value = '';
        if (purchaseSellingPriceInput) purchaseSellingPriceInput.value = '';
    };

    const getPurchaseStockImpact = () => {
        const item = selectedPurchaseItem();
        const quantity = numberValue(purchaseQuantityReceivedInput);

        if (!item || quantity <= 0) {
            return null;
        }

        const unitsPerPurchase = Number(item.units_per_purchase || 1) || 1;
        const currentStock = Number(item.stock || 0) || 0;
        const targetStock = Number(item.target_stock || 0) || 0;
        const stockAdded = quantity * unitsPerPurchase;
        const totalStock = currentStock + stockAdded;

        if (targetStock <= 0 || totalStock <= targetStock) {
            return null;
        }

        const sellingUnit = item.selling_unit || 'unit';

        return {
            overBy: totalStock - targetStock,
            percentage: (totalStock / targetStock) * 100,
            sellingUnit,
            totalStock,
            signature: [item.id, quantity, unitsPerPurchase, currentStock, targetStock].join('|'),
        };
    };

    const resetPurchaseForm = () => {
        if (!purchaseForm) return;

        purchaseForm.reset();
        clearPurchaseProductState();
        if (purchaseDateInput) purchaseDateInput.valueAsDate = new Date();
        setPurchaseFeedback();
        renderPurchaseProductOptions();
        updatePurchasePreview();
    };

    const updatePurchasePreview = () => {
        const item = selectedPurchaseItem();
        const selectedProductId = String(purchaseProductSelect?.value || '');

        if (selectedProductId !== lastPurchaseProductId) {
            lastPurchaseProductId = selectedProductId;

            if (purchaseSupplierInput) {
                purchaseSupplierInput.value = item?.supplier || '';
            }

            if (purchaseCostReceivedInput) {
                purchaseCostReceivedInput.value = Number(item?.cost_per_purchase_unit || 0) > 0
                    ? Number(item.cost_per_purchase_unit).toFixed(2)
                    : '';
            }

            if (purchaseSellingPriceInput) {
                purchaseSellingPriceInput.value = Number(item?.price || 0) > 0
                    ? Number(item.price).toFixed(2)
                    : '';
            }
        }


        const quantity = numberValue(purchaseQuantityReceivedInput);
        const sellingPrice = numberValue(purchaseSellingPriceInput);
        const unitsPerPurchase = Number(item?.units_per_purchase || 1) || 1;
        const currentStock = Number(item?.stock || 0) || 0;
        const stockAdded = quantity * unitsPerPurchase;
        const newStock = currentStock + stockAdded;
        const sellingUnit = item?.selling_unit || 'unit';
        const purchaseUnit = item?.purchase_unit || sellingUnit;

        if (purchaseCurrentStock) {
            purchaseCurrentStock.textContent = item ? `${formatQuantity(currentStock)} ${sellingUnit}` : '-';
        }

        if (purchaseStockToAdd) {
            purchaseStockToAdd.textContent = item ? `${formatQuantity(stockAdded)} ${sellingUnit}` : '-';
        }

        if (purchaseStockAfter) {
            purchaseStockAfter.textContent = item ? `${formatQuantity(newStock)} ${sellingUnit}` : '-';
        }

        if (purchasePricePreview) {
            purchasePricePreview.textContent = item ? formatMoney(sellingPrice || item.price) : formatMoney(0);
        }

        if (purchaseConversionText) {
            purchaseConversionText.textContent = item
                ? `1 ${purchaseUnit} = ${formatQuantity(unitsPerPurchase)} ${sellingUnit}`
                : 'Select a product to preview conversion.';
        }

    };

    const loadPurchaseProducts = async () => {
        if (!purchaseProductSelect) return;

        try {
            const response = await fetch('api/items/list.php', { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load products.');
            }

            purchaseItemsCache = result.items || [];
            renderPurchaseProductOptions();
            updatePurchasePreview();
        } catch (error) {
            setPurchaseFeedback(error.message || 'Failed to load products.', 'error');
        }
    };


    const closeRestockModal = () => {
        if (!purchasePanel) return;

        purchasePanel.classList.remove('active', 'restock-modal-panel');
        document.body.classList.remove('restock-modal-open');
        setPurchaseFeedback();
    };

    const openRestockModal = async (product = null) => {
        if (!purchasePanel) return;

        resetPurchaseForm();
        purchasePanel.classList.add('active', 'restock-modal-panel');
        document.body.classList.add('restock-modal-open');
        if (purchaseProductSearch) {
            purchaseProductSearch.readOnly = true;
        }

        await loadPurchaseProducts();

        if (product) {
            const selectedProduct = purchaseItemsCache.find((item) => String(item.id) === String(product.id)) || product;
            selectPurchaseProduct(selectedProduct);
        }

        purchaseQuantityReceivedInput?.focus();
    };


    const setBulkRestockFeedback = (message = '', type = '') => {
        if (!bulkRestockFeedback) return;

        bulkRestockFeedback.textContent = message;
        bulkRestockFeedback.className = 'form-feedback';
        if (type) bulkRestockFeedback.classList.add(type);
    };

    const bulkProductOptions = (selectedId = '') => {
        return '<option value="">Select product</option>' + purchaseItemsCache.map((item) => {
            const selected = String(item.id) === String(selectedId) ? ' selected' : '';
            return `<option value="${item.id}"${selected}>${escapeHtml(item.product_code)} - ${escapeHtml(item.name)}</option>`;
        }).join('');
    };

    const selectedBulkProduct = (row) => {
        return purchaseItemsCache.find((item) => String(item.id) === String(row.item_id || '')) || null;
    };

    const addBulkRestockRow = (preset = {}) => {
        bulkRestockRowsState.push({
            row_id: ++bulkRestockRowId,
            item_id: preset.item_id || '',
            quantity_purchased: preset.quantity_purchased || '',
            cost_per_purchase_unit: preset.cost_per_purchase_unit || '',
            selling_price: preset.selling_price || '',
        });
        renderBulkRestockRows();
    };

    const updateBulkRestockRowFromProduct = (row) => {
        const product = selectedBulkProduct(row);
        if (!product) return;

        row.cost_per_purchase_unit = product.cost_per_purchase_unit || '';
        row.selling_price = product.price || '';
        if (bulkSupplierInput && !bulkSupplierInput.value.trim()) {
            bulkSupplierInput.value = product.supplier || '';
        }
    };

    const renderBulkRestockRows = () => {
        if (!bulkRestockRows) return;

        bulkRestockRows.innerHTML = bulkRestockRowsState.map((row) => {
            const product = selectedBulkProduct(row);
            const currentStock = product ? `${formatQuantity(product.stock)} ${escapeHtml(product.selling_unit || '')}` : '-';
            return `
                <tr data-bulk-row="${row.row_id}">
                    <td><select class="bulk-product-select" data-bulk-field="item_id">${bulkProductOptions(row.item_id)}</select></td>
                    <td><input type="number" min="0" step="0.01" data-bulk-field="quantity_purchased" value="${escapeHtml(String(row.quantity_purchased || ''))}" placeholder="0"></td>
                    <td><span class="money-input"><span>\u20b1</span><input type="number" min="0" step="0.01" data-bulk-field="cost_per_purchase_unit" value="${escapeHtml(String(row.cost_per_purchase_unit || ''))}" placeholder="0.00"></span></td>
                    <td><span class="money-input"><span>\u20b1</span><input type="number" min="0" step="0.01" data-bulk-field="selling_price" value="${escapeHtml(String(row.selling_price || ''))}" placeholder="0.00"></span></td>
                    <td class="bulk-current-stock">${currentStock}</td>
                    <td><button type="button" class="bulk-remove-row" data-remove-bulk-row="${row.row_id}" aria-label="Remove row">Remove</button></td>
                </tr>
            `;
        }).join('');
    };

    const openBulkRestockModal = async () => {
        if (!bulkRestockModal) return;

        setBulkRestockFeedback();
        await loadPurchaseProducts();
        bulkRestockRowId = 0;
        bulkRestockRowsState = [];
        if (bulkPurchaseDateInput) bulkPurchaseDateInput.value = new Date().toISOString().slice(0, 10);
        if (bulkInvoiceNoInput) bulkInvoiceNoInput.value = '';
        if (bulkSupplierInput) bulkSupplierInput.value = '';
        if (bulkNotesInput) bulkNotesInput.value = '';
        addBulkRestockRow();
        bulkRestockModal.classList.add('active');
    };

    const closeBulkRestockModalFn = () => {
        if (!bulkRestockModal) return;
        bulkRestockModal.classList.remove('active');
        setBulkRestockFeedback();
    };

    const updateItemSummary = () => {
        const isDifferentUnit = Boolean(soldDifferentUnitInput?.checked);
        const purchaseUnit = purchaseUnitInput?.value || 'Purchase Unit';
        const sellingUnit = isDifferentUnit ? (sellingUnitInput?.value || 'Selling Unit') : purchaseUnit;
        const unitsPerPurchase = isDifferentUnit ? numberValue(unitsPerPurchaseInput) : 1;
        const costPerPurchaseUnit = numberValue(costPerPurchaseUnitInput);
        const sellingPrice = numberValue(itemPriceInput);
        const costPerSellingUnit = unitsPerPurchase > 0 ? costPerPurchaseUnit / unitsPerPurchase : 0;
        const profitPerUnit = sellingPrice - costPerSellingUnit;

        differentUnitFields.forEach((field) => {
            field.classList.toggle('is-hidden', !isDifferentUnit);
        });

        if (!isDifferentUnit) {
            if (sellingUnitInput) sellingUnitInput.value = purchaseUnitInput?.value || '';
            if (unitsPerPurchaseInput) unitsPerPurchaseInput.value = '1';
        }

        if (conversionHelper) {
            conversionHelper.textContent = `1 ${purchaseUnit} = ${formatQuantity(unitsPerPurchase || 1)} ${sellingUnit}`;
        }

        if (summaryCostPerUnit) {
            summaryCostPerUnit.textContent = formatMoney(costPerSellingUnit);
        }

        if (summaryProfitPerUnit) {
            summaryProfitPerUnit.textContent = formatMoney(profitPerUnit);
        }

        if (summaryFormula) {
            summaryFormula.textContent = unitsPerPurchase > 0
                ? `1 ${purchaseUnit} = ${formatQuantity(unitsPerPurchase)} ${sellingUnit}`
                : 'Enter conversion details.';
        }
    };

    const getFormSignature = (form) => {
        if (!form) return '';

        const values = {};
        const formData = new FormData(form);

        Array.from(form.elements).forEach((field) => {
            if (!field.name || field.disabled) return;

            if (field.type === 'checkbox') {
                values[field.name] = field.checked ? (field.value || '1') : '';
                return;
            }

            values[field.name] = formData.get(field.name) || '';
        });

        return JSON.stringify(values);
    };

    const setAddItemInitialValue = () => {
        addItemInitialValue = getFormSignature(addItemForm);
    };

    const setEditItemInitialValue = () => {
        editItemInitialValue = getFormSignature(editItemForm);
    };

    const hasAddItemDraft = () => {
        return Boolean(addItemForm && addItemModal?.classList.contains('active') && getFormSignature(addItemForm) !== addItemInitialValue);
    };

    const hasEditItemDraft = () => {
        return Boolean(editItemForm && editItemModal?.classList.contains('active') && getFormSignature(editItemForm) !== editItemInitialValue);
    };

    const getCashierAccountSignature = () => {
        if (!cashierAccountForm) return '';

        const formData = new FormData(cashierAccountForm);
        return JSON.stringify({
            mode: formData.get('mode') || 'create',
            id: formData.get('id') || '',
            full_name: formData.get('full_name') || '',
            username: formData.get('username') || '',
            role: formData.get('role') || 'cashier',
            email: formData.get('email') || '',
            contact_number: formData.get('contact_number') || '',
        });
    };

    const setCashierAccountInitialValue = () => {
        cashierAccountInitialValue = getCashierAccountSignature();
    };

    const hasCashierAccountDraft = () => {
        if (!cashierAccountForm || !cashierAccountModal?.classList.contains('active')) {
            return false;
        }

        return getCashierAccountSignature() !== cashierAccountInitialValue;
    };

    const hasUnsavedModalDraft = () => {
        return hasAddItemDraft() || hasEditItemDraft() || hasCashierAccountDraft();
    };

    const confirmUnsavedModalClose = async () => {
        if (!hasUnsavedModalDraft()) {
            return true;
        }

        return showAccountConfirmDialog({
            title: 'Discard changes?',
            message: 'You have unsaved changes. Closing this window will discard them.',
            confirmText: 'Discard',
            variant: 'warning',
        });
    };

    const closeModals = async (forceClose = false) => {
        if (!forceClose && !(await confirmUnsavedModalClose())) {
            return false;
        }

        if (addItemModal) addItemModal.classList.remove('active');
        if (editItemModal) editItemModal.classList.remove('active');
        if (cashierAccountModal) cashierAccountModal.classList.remove('active');
        if (supplierModal) supplierModal.classList.remove('active');
        if (supplierDetailsModal) supplierDetailsModal.classList.remove('active');
        if (bulkRestockModal) bulkRestockModal.classList.remove('active');
        if (adminProfileModal) adminProfileModal.classList.remove('active');
        if (inventoryOptionModal) inventoryOptionModal.classList.remove('active');
        if (adminExpenseModal) adminExpenseModal.classList.remove('active');
        [settingsSecurityConfirmModal, settingsEmailModal, settingsPhoneModal, settingsVerifyEmailModal, settingsPasswordModal]
            .forEach((modal) => modal?.classList.remove('active'));
        pendingSecurityAction = '';
        verifiedSettingsPassword = '';

        return true;
    };

    const resetAddItemForm = () => {
        if (!addItemForm) return;

        addItemForm.reset();

        if (productCodeInput) {
            productCodeInput.value = generateProductCode();
        }

        if (addItemFeedback) {
            addItemFeedback.textContent = '';
            addItemFeedback.className = 'form-feedback';
        }

        if (soldDifferentUnitInput) soldDifferentUnitInput.checked = false;
        if (unitsPerPurchaseInput) unitsPerPurchaseInput.value = '1';
        refreshInventoryOptionDropdowns();

        updateItemSummary();
        setAddItemInitialValue();
    };

    const setEditItemFeedback = (message = '', type = '') => {
        if (!editItemFeedback) return;

        editItemFeedback.textContent = message;
        editItemFeedback.className = 'form-feedback';

        if (type) {
            editItemFeedback.classList.add(type);
        }
    };

    const openEditItemModal = (product) => {
        if (!editItemModal || !editItemForm || !product) return;

        refreshInventoryOptionDropdowns();
        editItemForm.reset();

        if (editItemIdInput) editItemIdInput.value = product.id;
        if (editProductCodeInput) editProductCodeInput.value = product.product_code || '';
        if (editItemNameInput) editItemNameInput.value = product.name || '';
        if (editItemCategoryInput) editItemCategoryInput.value = product.category || '';
        if (editItemSupplierInput) editItemSupplierInput.value = product.supplier || '';
        if (editItemBarcodeInput) editItemBarcodeInput.value = product.barcode || '';
        if (editItemPriceInput) editItemPriceInput.value = Number(product.price || 0) > 0 ? Number(product.price).toFixed(2) : '';
        if (editTargetStockInput) editTargetStockInput.value = Number(product.target_stock || 0) > 0 ? Number(product.target_stock).toFixed(2) : '';

        setEditItemFeedback();
        setEditItemInitialValue();
        editItemModal.classList.add('active');
    };

    const resetCashierAccountForm = () => {
        if (!cashierAccountForm) return;

        cashierAccountForm.reset();
        cashierAccountForm.dataset.mode = 'create';
        if (cashierAccountModal) {
            cashierAccountModal.classList.add('account-modal-create');
            cashierAccountModal.classList.remove('account-modal-edit');
        }

        if (cashierAccountModeInput) cashierAccountModeInput.value = 'create';
        if (cashierAccountIdInput) cashierAccountIdInput.value = '';
        if (cashierAccountModalTitle) cashierAccountModalTitle.textContent = 'Add User';
        setIconButtonLabel(saveCashierAccountBtn, 'Save');
        if (cashierUsernameInput) cashierUsernameInput.readOnly = false;
        if (cashierRoleInput) {
            cashierRoleInput.value = 'cashier';
            cashierRoleInput.disabled = false;
        }

        cashierPasswordFields.forEach((field) => field.classList.remove('is-hidden'));
        [cashierPasswordInput, cashierConfirmPasswordInput].forEach((input) => {
            if (!input) return;
            input.value = '';
            input.type = 'password';
            syncPasswordToggleIcon(input);
        });

        if (cashierAccountFeedback) {
            cashierAccountFeedback.textContent = '';
            cashierAccountFeedback.className = 'form-feedback';
        }

        setCashierAccountInitialValue();
    };

    const openEditAccountModal = (account) => {
        if (!cashierAccountForm || !account) return;

        resetCashierAccountForm();
        cashierAccountForm.dataset.mode = 'edit';
        if (cashierAccountModal) {
            cashierAccountModal.classList.add('account-modal-edit');
            cashierAccountModal.classList.remove('account-modal-create');
        }

        if (cashierAccountModeInput) cashierAccountModeInput.value = 'edit';
        if (cashierAccountIdInput) cashierAccountIdInput.value = account.id || '';
        if (cashierAccountModalTitle) cashierAccountModalTitle.textContent = 'Edit Account';
        setIconButtonLabel(saveCashierAccountBtn, 'Save');
        if (cashierFullNameInput) cashierFullNameInput.value = account.full_name || '';
        if (cashierUsernameInput) {
            cashierUsernameInput.value = account.username || '';
            cashierUsernameInput.readOnly = true;
        }
        if (cashierEmailInput) cashierEmailInput.value = account.email || '';
        if (cashierContactNumberInput) cashierContactNumberInput.value = account.contact_number || '';
        if (cashierRoleInput) {
            cashierRoleInput.value = account.role || 'cashier';
            cashierRoleInput.disabled = isOwnAccount(account);
        }

        cashierPasswordFields.forEach((field) => field.classList.add('is-hidden'));
        setCashierAccountInitialValue();

        if (cashierAccountModal) {
            cashierAccountModal.classList.add('active');
        }
    };

    const hideContentPanels = () => {
        if (dashboardPanel) {
            dashboardPanel.classList.remove('active');
        }

        if (accountsPanel) {
            accountsPanel.classList.remove('active');
        }

        if (productsPanel) {
            productsPanel.classList.remove('active');
        }

        if (criticalStockPanel) {
            criticalStockPanel.classList.remove('active');
        }

        if (purchasePanel) {
            purchasePanel.classList.remove('active');
        }

        if (salesReportsPanel) {
            salesReportsPanel.classList.remove('active');
        }

        if (purchaseReportsPanel) {
            purchaseReportsPanel.classList.remove('active');
        }

        if (suppliersPanel) {
            suppliersPanel.classList.remove('active');
        }

        if (returnReportsPanel) {
            returnReportsPanel.classList.remove('active');
        }

        if (expensesPanel) {
            expensesPanel.classList.remove('active');
        }

        if (settingsPanel) {
            settingsPanel.classList.remove('active');
        }

        Object.values(inventoryOptionsPanels).forEach((panel) => panel?.classList.remove('active'));

        if (movementHistoryPanel) {
            movementHistoryPanel.classList.remove('active');
        }
    };

    const formatDate = (dateValue) => {
        if (!dateValue) return '-';

        const date = new Date(dateValue.replace(' ', 'T'));

        if (Number.isNaN(date.getTime())) {
            return dateValue;
        }

        return date.toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
        });
    };

    const formatDateTime = (dateValue) => {
        if (!dateValue) return '-';

        const date = new Date(String(dateValue).replace(' ', 'T'));

        if (Number.isNaN(date.getTime())) {
            return dateValue;
        }

        return date.toLocaleString('en-PH', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const todayInputValue = () => {
        const date = new Date();

        return dateInputValue(date);
    };

    const dateInputValue = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    };

    const salesReportDateRange = (range) => {
        const now = new Date();
        const start = new Date(now);
        const end = new Date(now);

        if (range === 'week' || range === 'weekly') {
            const day = now.getDay() || 7;
            start.setDate(now.getDate() - day + 1);
            end.setDate(start.getDate() + 6);
        }

        if (range === 'month' || range === 'monthly') {
            start.setDate(1);
            end.setMonth(now.getMonth() + 1, 0);
        }

        if (range === 'year' || range === 'yearly') {
            start.setMonth(0, 1);
            end.setMonth(11, 31);
        }

        return {
            startDate: dateInputValue(start),
            endDate: dateInputValue(end),
        };
    };

    const escapeHtml = (value) => {
        return String(value ?? '').replace(/[&<>"']/g, (character) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;',
        }[character]));
    };


    const inventoryOptionLabel = (type) => type === 'unit' ? 'Unit' : 'Category';

    const fallbackInventoryOptionNames = {
        category: Array.from(document.querySelectorAll('#itemCategory option, #editItemCategory option'))
            .map((option) => option.textContent.trim())
            .filter((name) => name && !/^select category$/i.test(name)),
        unit: Array.from(document.querySelectorAll('#purchaseUnit option, #sellingUnit option'))
            .map((option) => option.textContent.trim())
            .filter((name) => name && !/^select/i.test(name)),
    };

    const sortUniqueNames = (names) => [...new Set((names || []).map((name) => String(name || '').trim()).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b));

    const getInventoryOptionNames = (type) => {
        const rows = inventoryOptionsCache[type] || [];
        const names = rows.map((row) => row.name);
        return names.length ? sortUniqueNames(names) : sortUniqueNames(fallbackInventoryOptionNames[type] || []);
    };

    const setSelectOptions = (select, names, placeholder) => {
        if (!select) return;
        const current = select.value;
        const normalized = sortUniqueNames(names);
        if (current && !normalized.includes(current)) normalized.push(current);
        const finalNames = sortUniqueNames(normalized);
        select.innerHTML = '';
        const emptyOption = document.createElement('option');
        emptyOption.value = '';
        emptyOption.textContent = placeholder;
        select.appendChild(emptyOption);
        finalNames.forEach((name) => {
            const option = document.createElement('option');
            option.value = name;
            option.textContent = name;
            select.appendChild(option);
        });
        select.value = current || '';
    };

    const refreshInventoryOptionDropdowns = () => {
        setSelectOptions(itemCategoryInput, getInventoryOptionNames('category'), 'Select category');
        setSelectOptions(editItemCategoryInput, getInventoryOptionNames('category'), 'Select category');
        setSelectOptions(purchaseUnitInput, getInventoryOptionNames('unit'), 'Select purchase unit');
        setSelectOptions(sellingUnitInput, getInventoryOptionNames('unit'), 'Select selling unit');
        if (typeof updateItemSummary === 'function') updateItemSummary();
    };

    const inventoryOptionPlural = (type) => type === 'unit' ? 'units' : 'categories';

    const setInventoryOptionFeedback = (message = '', type = '') => {
        if (!inventoryOptionFeedback) return;
        inventoryOptionFeedback.textContent = message;
        inventoryOptionFeedback.className = 'form-feedback';
        if (type) inventoryOptionFeedback.classList.add(type);
    };

    const getInventoryOptionPanel = (type = activeInventoryOptionsTab) => inventoryOptionsPanels[type] || null;
    const getInventoryOptionSearch = (type = activeInventoryOptionsTab) => inventoryOptionsSearchInputs[type] || null;
    const getInventoryOptionTableBody = (type = activeInventoryOptionsTab) => inventoryOptionsTableBodies[type] || null;

    const renderInventoryOptions = (type = activeInventoryOptionsTab) => {
        const tableBody = getInventoryOptionTableBody(type);
        if (!tableBody) return;
        const rows = inventoryOptionsCache[type] || [];
        const query = (getInventoryOptionSearch(type)?.value || '').trim().toLowerCase();
        const filtered = rows.filter((row) => row.name.toLowerCase().includes(query));
        inventoryOptionsTabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.inventoryOptionsTab === type));

        const label = inventoryOptionLabel(type);
        const addLabel = openInventoryOptionModalButtons[type]?.querySelector('span');
        if (addLabel) addLabel.textContent = `Add ${label}`;

        if (!filtered.length) {
            tableBody.innerHTML = `<tr><td colspan="3" class="products-table-empty">No ${escapeHtml(inventoryOptionPlural(type))} found.</td></tr>`;
            return;
        }

        tableBody.innerHTML = filtered.map((row) => `
            <tr data-inventory-option-id="${escapeHtml(row.id)}">
                <td>${escapeHtml(row.name)}</td>
                <td><button type="button" class="inventory-option-products-link" data-inventory-option-products="${escapeHtml(row.id)}">${Number(row.used_count || 0)}</button></td>
                <td class="inventory-options-actions-cell">
                    <div class="inventory-option-actions">
                        <button type="button" class="inventory-option-menu-btn" data-inventory-option-menu aria-label="Actions" title="Actions">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="5" cy="12" r="1.8"></circle>
                                <circle cx="12" cy="12" r="1.8"></circle>
                                <circle cx="19" cy="12" r="1.8"></circle>
                            </svg>
                        </button>
                        <div class="inventory-option-action-menu">
                            <button type="button" data-inventory-option-action="edit">Edit</button>
                            <button type="button" class="delete" data-inventory-option-action="delete">Delete</button>
                        </div>
                    </div>
                </td>
            </tr>
        `).join('');
    };

    const playContentPanelTransition = (panel) => {
        if (!panel) return;

        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            panel.classList.add('active');
            return;
        }

        panel.classList.remove('active');
        void panel.offsetWidth;
        requestAnimationFrame(() => panel.classList.add('active'));
    };

    const switchInventoryOptionsTab = (nextTab) => {
        if (!nextTab || nextTab === activeInventoryOptionsTab) return;

        activeInventoryOptionsTab = nextTab;
        const searchInput = getInventoryOptionSearch(nextTab);
        if (searchInput) searchInput.value = '';
        renderInventoryOptions(nextTab);
        playContentPanelTransition(getInventoryOptionPanel(nextTab));
    };

    const loadInventoryOptions = async ({ skipRender = false } = {}) => {
        try {
            const response = await fetch('api/inventory_options/list.php', { credentials: 'same-origin' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load inventory options.');
            }

            inventoryOptionsCache = {
                category: Array.isArray(result.categories) ? result.categories : [],
                unit: Array.isArray(result.units) ? result.units : [],
            };
        } catch (error) {
            inventoryOptionsCache = {
                category: sortUniqueNames(fallbackInventoryOptionNames.category).map((name, index) => ({ id: `fallback-category-${index}`, name, used_count: 0 })),
                unit: sortUniqueNames(fallbackInventoryOptionNames.unit).map((name, index) => ({ id: `fallback-unit-${index}`, name, used_count: 0 })),
            };
        }

        if (!skipRender) {
            renderInventoryOptions();
        }
        refreshInventoryOptionDropdowns();
    };

    const closeInventoryOptionEditor = () => {
        if (inventoryOptionModal) inventoryOptionModal.classList.remove('active');
    };

    const openInventoryOptionEditor = (option = null) => {
        if (!inventoryOptionModal || !inventoryOptionForm) return;
        const label = inventoryOptionLabel(activeInventoryOptionsTab);
        inventoryOptionForm.reset();
        if (inventoryOptionIdInput) inventoryOptionIdInput.value = option?.id || '';
        if (inventoryOptionTypeInput) inventoryOptionTypeInput.value = activeInventoryOptionsTab;
        if (inventoryOptionNameInput) {
            inventoryOptionNameInput.value = option?.name || '';
            inventoryOptionNameInput.placeholder = `Enter ${label.toLowerCase()} name`;
        }
        if (inventoryOptionModalTitle) inventoryOptionModalTitle.textContent = `${option ? 'Edit' : 'Add'} ${label}`;
        setInventoryOptionFeedback();
        inventoryOptionModal.classList.add('active');
        requestAnimationFrame(() => inventoryOptionNameInput?.focus());
    };

    const saveInventoryOption = async (event) => {
        event.preventDefault();
        const label = inventoryOptionLabel(activeInventoryOptionsTab);
        const payload = {
            id: inventoryOptionIdInput?.value || '',
            option_type: inventoryOptionTypeInput?.value || activeInventoryOptionsTab,
            name: inventoryOptionNameInput?.value?.trim() || '',
        };

        if (!payload.name) {
            setInventoryOptionFeedback(`${label} name is required.`, 'error');
            return;
        }

        try {
            const response = await fetch('api/inventory_options/save.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify(payload),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || `Failed to save ${label.toLowerCase()}.`);
            }

            closeInventoryOptionEditor();
            await loadInventoryOptions();
            showAdminToast(`${label} saved.`, 'success');
        } catch (error) {
            setInventoryOptionFeedback(error.message || `Failed to save ${label.toLowerCase()}.`, 'error');
        }
    };

    const deleteInventoryOption = async (option) => {
        if (!option) return;
        const label = inventoryOptionLabel(activeInventoryOptionsTab);

        if (Number(option.used_count || 0) > 0) {
            showAdminToast(`Cannot delete ${label.toLowerCase()} because it is used by products.`, 'error');
            return;
        }

        const confirmed = await showAccountConfirmDialog({
            title: `Delete ${label}?`,
            message: `Delete "${option.name}"?`,
            confirmText: 'Delete',
            variant: 'danger',
        });

        if (!confirmed) return;

        try {
            const response = await fetch('api/inventory_options/delete.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ id: option.id }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || `Failed to delete ${label.toLowerCase()}.`);
            }

            await loadInventoryOptions();
            showAdminToast(`${label} deleted.`, 'success');
        } catch (error) {
            showAdminToast(error.message || `Failed to delete ${label.toLowerCase()}.`, 'error');
        }
    };

    const iconButtonMarkup = (iconId, label) => (
        `<svg class="button-icon"><use href="#${iconId}"></use></svg><span>${escapeHtml(label)}</span>`
    );

    const setIconButtonLabel = (button, label, iconId = 'icon-check') => {
        if (!button) return;
        button.innerHTML = iconButtonMarkup(iconId, label);
    };

    const updateAdminHeaderDate = () => {
        if (!adminHeaderDate) return;

        adminHeaderDate.textContent = new Date().toLocaleString('en-PH', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const applyAdminTheme = (theme) => {
        const normalized = theme === 'light' ? 'light' : 'dark';
        document.body.classList.toggle('light-mode', normalized === 'light');
        localStorage.setItem('forgecastAdminTheme', normalized);

        if (adminThemeLabel) {
            adminThemeLabel.textContent = normalized === 'light' ? 'Light Mode' : 'Dark Mode';
        }

        adminThemeIcon?.setAttribute('href', normalized === 'light' ? '#icon-sun' : '#icon-moon');
        toggleAdminThemeBtn?.classList.toggle('active', normalized === 'light');
        toggleAdminThemeBtn?.setAttribute('aria-pressed', normalized === 'light' ? 'true' : 'false');
    };

    applyAdminTheme(localStorage.getItem('forgecastAdminTheme') || 'dark');

    const closeAdminUserDropdown = () => {
        if (!adminUserDropdown || !adminUserMenuBtn) return;

        adminUserDropdown.hidden = true;
        adminUserMenuBtn.setAttribute('aria-expanded', 'false');
        adminUserMenuBtn.closest('.admin-user-menu')?.classList.remove('is-open');
    };

    const toggleAdminUserDropdown = () => {
        if (!adminUserDropdown || !adminUserMenuBtn) return;

        const isOpen = !adminUserDropdown.hidden;
        adminUserDropdown.hidden = isOpen;
        adminUserMenuBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        adminUserMenuBtn.closest('.admin-user-menu')?.classList.toggle('is-open', !isOpen);
    };

    let adminNotifications = [];
    let adminNotificationUnreadCount = 0;
    let adminNotificationsLoading = false;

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

    const updateNotificationBadge = () => {
        if (!adminNotificationBadge) return;
        adminNotificationBadge.hidden = adminNotificationUnreadCount <= 0;
        adminNotificationBadge.textContent = adminNotificationUnreadCount > 99 ? '99+' : String(adminNotificationUnreadCount);
        adminNotificationBtn?.setAttribute('aria-label', adminNotificationUnreadCount > 0
            ? `Notifications, ${adminNotificationUnreadCount} unread`
            : 'Notifications');
        if (markAllNotificationsRead) markAllNotificationsRead.disabled = adminNotificationUnreadCount <= 0;
    };

    const renderAdminNotifications = () => {
        updateNotificationBadge();
        if (!adminNotificationList) return;

        if (!adminNotifications.length) {
            adminNotificationList.innerHTML = '<div class="admin-notification-empty">You have no notifications.</div>';
            return;
        }

        adminNotificationList.innerHTML = adminNotifications.map((notification) => `
            <button type="button" class="admin-notification-item${notification.is_read ? '' : ' unread'}" data-notification-id="${Number(notification.id)}">
                <span class="admin-notification-severity ${escapeHtml(notification.severity || 'info')}" aria-hidden="true"></span>
                <span class="admin-notification-copy">
                    <strong>${escapeHtml(notification.title || 'Notification')}</strong>
                    <span>${escapeHtml(notification.message || '')}</span>
                    <time datetime="${escapeHtml(notification.created_at || '')}">${escapeHtml(formatNotificationTime(notification.created_at))}</time>
                </span>
            </button>
        `).join('');
    };

    const loadAdminNotifications = async () => {
        if (adminNotificationsLoading || !adminNotificationList) return;
        adminNotificationsLoading = true;

        try {
            const response = await fetch('api/notifications/list.php?limit=20', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load notifications.');
            }

            adminNotifications = Array.isArray(result.notifications) ? result.notifications : [];
            adminNotificationUnreadCount = Math.max(0, Number(result.unread_count || 0));
            renderAdminNotifications();
        } catch (error) {
            if (!adminNotifications.length) {
                adminNotificationList.innerHTML = '<div class="admin-notification-empty">Unable to load notifications.</div>';
            }
        } finally {
            adminNotificationsLoading = false;
        }
    };

    const closeAdminNotificationDropdown = () => {
        if (!adminNotificationDropdown || !adminNotificationBtn) return;
        adminNotificationDropdown.hidden = true;
        adminNotificationBtn.setAttribute('aria-expanded', 'false');
    };

    const toggleAdminNotificationDropdown = () => {
        if (!adminNotificationDropdown || !adminNotificationBtn) return;
        const willOpen = adminNotificationDropdown.hidden;
        adminNotificationDropdown.hidden = !willOpen;
        adminNotificationBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (willOpen) {
            closeAdminUserDropdown();
            void loadAdminNotifications();
        }
    };

    const markNotificationRead = async (notificationId) => {
        const notification = adminNotifications.find((item) => Number(item.id) === Number(notificationId));
        if (!notification || notification.is_read) return;

        const response = await fetch('api/notifications/read.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: Number(notificationId) }),
        });
        const result = await response.json();
        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Unable to update notification.');
        }

        notification.is_read = true;
        adminNotificationUnreadCount = Math.max(0, adminNotificationUnreadCount - 1);
        renderAdminNotifications();
    };

    const navigateFromNotification = (notification) => {
        closeAdminNotificationDropdown();

        if (notification.destination === 'stock') {
            document.querySelector('.menu-item[data-section="critical-item"]')?.click();
            return;
        }

        if (notification.destination === 'activity-log' || notification.destination === 'sign-in-security') {
            document.querySelector('.menu-item[data-section="settings"]')?.click();
            window.setTimeout(() => {
                const tabName = notification.destination === 'activity-log' ? 'activity' : 'security';
                document.querySelector(`[data-settings-tab="${tabName}"]`)?.click();
            }, 120);
        }
    };

    const formatRoleLabel = (role = '') => {
        if (role === 'super_admin') return 'Owner';
        return role === 'admin' ? 'Administrator' : 'Cashier';
    };

    const getProfileInitials = (name = '', username = '') => {
        const source = String(name || username || 'Admin').trim();
        const parts = source.split(/\s+/).filter(Boolean);

        if (parts.length >= 2) {
            return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
        }

        return source.slice(0, 2).toUpperCase();
    };

    const updateAdminIdentity = (profile = {}) => {
        const name = profile.full_name || profile.username || 'Admin';
        const initials = getProfileInitials(name, profile.username);
        const role = formatRoleLabel(profile.role || 'admin');
        const email = profile.email || `${profile.username || 'admin'}@forgecast.local`;

        currentAdminUser = { ...currentAdminUser, ...profile };

        if (adminAvatarInitial) adminAvatarInitial.textContent = initials;
        if (adminProfileAvatarPreview) adminProfileAvatarPreview.textContent = initials;
        if (adminProfileName) adminProfileName.textContent = name;
        if (adminProfileRole) adminProfileRole.textContent = role;
        if (adminDropdownName) adminDropdownName.textContent = name;
        if (adminDropdownEmail) adminDropdownEmail.textContent = email;
        renderSignInSecurityProfile();
        if (accountsCache.length) renderAccounts();
    };

    const formatSecurityDate = (value) => {
        if (!value) return 'Date not available';
        const parsed = new Date(String(value).replace(' ', 'T'));
        if (Number.isNaN(parsed.getTime())) return 'Date not available';
        return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    function renderSignInSecurityProfile() {
        const profile = currentAdminUser || {};
        const email = String(profile.email || '').trim();
        const phone = String(profile.contact_number || '').trim();
        const verified = Boolean(profile.email_verified || profile.email_verified_at);

        if (settingsSecurityEmail) settingsSecurityEmail.textContent = email || 'No Gmail address';
        if (settingsSecurityPhone) settingsSecurityPhone.textContent = phone || 'No phone number';
        if (settingsPasswordChanged) settingsPasswordChanged.textContent = `Last changed ${formatSecurityDate(profile.password_changed_at)}`;
        if (updateSettingsPhoneBtn) updateSettingsPhoneBtn.textContent = phone ? 'Update' : 'Add';
        if (verifySettingsEmailBtn) verifySettingsEmailBtn.hidden = verified || !email;
        if (settingsEmailVerificationBadge) {
            settingsEmailVerificationBadge.textContent = verified ? 'Verified' : 'Verification needed';
            settingsEmailVerificationBadge.classList.toggle('is-verified', verified);
            settingsEmailVerificationBadge.classList.toggle('is-needed', !verified);
        }
    }

    const loadAdminProfile = async () => {
        try {
            const response = await fetch('api/users/profile.php', { cache: 'no-store' });
            const result = await response.json();

            if (response.ok && result.success && result.profile) {
                updateAdminIdentity(result.profile);
            }
        } catch (error) {
            if (currentAdminUser) updateAdminIdentity(currentAdminUser);
        }
    };

    const openAdminProfileModal = () => {
        if (!adminProfileModal) return;

        const profile = currentAdminUser || {};
        const name = profile.full_name || profile.username || 'Admin';

        if (adminProfileNameInput) adminProfileNameInput.value = name;
        if (adminProfileUsernameInput) adminProfileUsernameInput.value = profile.username || '';
        if (adminProfileFeedback) {
            adminProfileFeedback.textContent = '';
            adminProfileFeedback.className = 'form-feedback';
        }
        updateAdminIdentity(profile);
        closeAdminUserDropdown();
        adminProfileModal.classList.add('active');
    };

    const truncateText = (value, fallback = '-') => {
        const text = String(value || fallback);
        const safeText = escapeHtml(text);

        return `<span class="truncate-text" title="${safeText}">${safeText}</span>`;
    };

    const setSupplierFeedback = (message = '', type = '') => {
        if (!supplierFeedback) return;
        supplierFeedback.textContent = message;
        supplierFeedback.className = 'form-feedback';
        if (type) supplierFeedback.classList.add(type);
    };

    const populateSupplierNameOptions = () => {
        if (supplierNameOptions) {
            supplierNameOptions.innerHTML = suppliersCache
                .map((supplier) => `<option value="${escapeHtml(supplier.name)}"></option>`)
                .join('');
        }

        [itemSupplierInput, editItemSupplierInput].forEach((select) => {
            if (!select || select.tagName !== 'SELECT') return;
            const selectedValue = select.value;
            const addSupplierOption = select === itemSupplierInput
                ? '<option value="__add_supplier__">+ Add Supplier</option>'
                : '';
            select.innerHTML = '<option value="">Select supplier</option>' + suppliersCache
                .map((supplier) => `<option value="${escapeHtml(supplier.name)}">${escapeHtml(supplier.name)}</option>`)
                .join('') + addSupplierOption;

            if (selectedValue) {
                const hasOption = Array.from(select.options).some((option) => option.value === selectedValue);
                if (!hasOption) {
                    select.insertAdjacentHTML('beforeend', `<option value="${escapeHtml(selectedValue)}">${escapeHtml(selectedValue)}</option>`);
                }
                select.value = selectedValue;
            }
        });
    };

    const filteredSuppliers = () => {
        const searchValue = String(suppliersSearch?.value || '').trim().toLowerCase();
        return suppliersCache.filter((supplier) => {
            const searchableText = [supplier.name, supplier.contact_person, supplier.contact_number, supplier.email, supplier.products]
                .join(' ')
                .toLowerCase();
            return !searchValue || searchableText.includes(searchValue);
        });
    };

    const renderSuppliers = () => {
        if (!suppliersTableBody) return;
        const suppliers = filteredSuppliers();
        closeSupplierActionMenus();

        if (!suppliers.length) {
            suppliersTableBody.innerHTML = '<tr><td colspan="6" class="products-table-empty">No suppliers found.</td></tr>';
        } else {
            suppliersTableBody.innerHTML = suppliers.map((supplier) => `
                <tr data-supplier-row="${supplier.id}">
                    <td><button type="button" class="supplier-name-link" data-view-supplier="${supplier.id}" title="${escapeHtml(supplier.name || '-')}">${escapeHtml(supplier.name || '-')}</button></td>
                    <td>${truncateText(supplier.contact_person)}</td>
                    <td>${truncateText(supplier.contact_number)}</td>
                    <td>${truncateText(supplier.email)}</td>
                    <td><button type="button" class="supplier-products-cell" data-view-supplier="${supplier.id}" title="${escapeHtml(supplier.products || 'No linked products')}">${supplier.product_count || 0} product(s)</button></td>
                    <td class="products-actions-cell supplier-actions-cell">
                        <button type="button" class="supplier-menu-dots" data-supplier-menu="${supplier.id}" aria-label="Supplier actions" title="Supplier actions">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="5" cy="12" r="1.8"></circle>
                                <circle cx="12" cy="12" r="1.8"></circle>
                                <circle cx="19" cy="12" r="1.8"></circle>
                            </svg>
                        </button>
                        <div class="supplier-action-menu" data-supplier-menu-panel="${supplier.id}">
                            <button type="button" data-supplier-action="edit" data-supplier-id="${supplier.id}">Edit</button>
                            <button type="button" data-supplier-action="archive" data-supplier-id="${supplier.id}">Archive</button>
                            <button type="button" data-supplier-action="delete" data-supplier-id="${supplier.id}">Delete</button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        if (suppliersStatus) {
            suppliersStatus.textContent = suppliers.length ? `${suppliers.length} supplier(s) found.` : 'No suppliers found.';
        }
    };

    const loadSuppliers = async () => {
        try {
            const response = await fetch('api/suppliers/list.php', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load suppliers.');
            }
            suppliersCache = Array.isArray(result.suppliers) ? result.suppliers : [];
            populateSupplierNameOptions();
            renderSuppliers();
        } catch (error) {
            suppliersCache = [];
            populateSupplierNameOptions();
            renderSuppliers();
            if (suppliersStatus) suppliersStatus.textContent = error.message || 'Failed to load suppliers.';
        }
    };

    const resetSupplierForm = () => {
        supplierForm?.reset();
        if (supplierIdInput) supplierIdInput.value = '';
        if (supplierModalTitle) supplierModalTitle.textContent = 'Add Supplier';
        supplierModal?.classList.remove('supplier-shortcut-mode');
        setSupplierFeedback();
    };

    const openSupplierForm = (supplier = null, options = {}) => {
        if (!supplierModal || !supplierForm) return;
        const isShortcut = Boolean(options.shortcut);
        resetSupplierForm();
        supplierModal.classList.toggle('supplier-shortcut-mode', isShortcut);
        if (supplier) {
            if (supplierModalTitle) supplierModalTitle.textContent = 'Edit Supplier';
            if (supplierIdInput) supplierIdInput.value = supplier.id || '';
            if (supplierNameInput) supplierNameInput.value = supplier.name || '';
            if (supplierContactPersonInput) supplierContactPersonInput.value = supplier.contact_person || '';
            if (supplierContactNumberInput) supplierContactNumberInput.value = supplier.contact_number || '';
            if (supplierEmailInput) supplierEmailInput.value = supplier.email || '';
            if (supplierAddressInput) supplierAddressInput.value = supplier.address || '';
            if (supplierNotesInput) supplierNotesInput.value = supplier.notes || '';
        }
        supplierModal.classList.add('active');
    };

    const supplierLinkedProducts = (supplier) => {
        if (!supplier) return [];
        return productsCache.filter((product) => {
            const productSupplierId = product.supplier_id ? String(product.supplier_id) : '';
            return (productSupplierId && productSupplierId === String(supplier.id))
                || String(product.supplier || '').toLowerCase() === String(supplier.name || '').toLowerCase();
        });
    };

    const inventoryOptionLinkedProducts = (option, type) => {
        if (!option) return [];
        const optionName = String(option.name || '').toLowerCase();

        return productsCache.filter((product) => {
            if (type === 'category') {
                return String(product.category || '').toLowerCase() === optionName;
            }

            return String(product.purchase_unit || '').toLowerCase() === optionName
                || String(product.selling_unit || '').toLowerCase() === optionName;
        });
    };

    const openInventoryOptionProducts = async (option) => {
        if (!supplierDetailsModal || !option) return;
        if (!productsCache.length) {
            await loadProducts();
        }

        const linkedProducts = inventoryOptionLinkedProducts(option, activeInventoryOptionsTab);
        if (supplierDetailsTitle) supplierDetailsTitle.textContent = 'Products';
        if (supplierDetailsProductCount) supplierDetailsProductCount.textContent = `${linkedProducts.length} product(s)`;
        supplierDetailsProductsTable?.classList.add('single-column');
        if (supplierDetailsProductsHead) supplierDetailsProductsHead.innerHTML = '<tr><th>Products</th></tr>';

        if (supplierDetailsProductsBody) {
            supplierDetailsProductsBody.innerHTML = linkedProducts.length ? linkedProducts.map((product) => `
                <tr>
                    <td><strong class="product-name-cell" title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong></td>
                </tr>
            `).join('') : '<tr><td class="products-table-empty">No products found.</td></tr>';
        }

        supplierDetailsModal.classList.add('active');
    };

    const openSupplierDetails = async (supplier) => {
        if (!supplierDetailsModal || !supplier) return;
        if (!productsCache.length) {
            await loadProducts();
        }

        const linkedProducts = supplierLinkedProducts(supplier);
        if (supplierDetailsTitle) supplierDetailsTitle.textContent = 'Products';
        if (supplierDetailsProductCount) supplierDetailsProductCount.textContent = `${linkedProducts.length} product(s)`;
        supplierDetailsProductsTable?.classList.remove('single-column');
        if (supplierDetailsProductsHead) supplierDetailsProductsHead.innerHTML = '<tr><th>Products</th><th>Category</th></tr>';

        if (supplierDetailsProductsBody) {
            supplierDetailsProductsBody.innerHTML = linkedProducts.length ? linkedProducts.map((product) => `
                <tr>
                    <td><strong class="product-name-cell" title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong></td>
                    <td>${truncateText(product.category)}</td>
                </tr>
            `).join('') : '<tr><td colspan="2" class="products-table-empty">No linked products found.</td></tr>';
        }

        supplierDetailsModal.classList.add('active');
    };

    const productStockStatus = (product) => {
        const stock = Number(product.stock || 0);
        const targetStock = Number(product.target_stock || 0);

        if (stock <= 0) {
            return { key: 'out-of-stock', label: 'Out of Stock', percentage: targetStock > 0 ? 0 : null };
        }

        if (targetStock <= 0) {
            return { key: 'normal', label: 'Normal', percentage: null };
        }

        const percentage = (stock / targetStock) * 100;

        if (percentage <= 30) {
            return { key: 'low-stock', label: 'Low Stock', percentage };
        }

        return { key: 'normal', label: 'Normal', percentage };
    };

    const renderDashboardStockAlerts = () => {
        if (!dashboardStockAlertList) return;

        const stockAlerts = productsCache
            .map((product) => ({ product, status: productStockStatus(product) }))
            .filter((row) => row.status.key === 'low-stock' || row.status.key === 'out-of-stock')
            .sort((a, b) => {
                const rank = { 'out-of-stock': 0, 'low-stock': 1 };
                return rank[a.status.key] - rank[b.status.key]
                    || Number(a.product.stock || 0) - Number(b.product.stock || 0);
            })
            .slice(0, 6);

        if (!stockAlerts.length) {
            dashboardStockAlertList.innerHTML = '<div class="dashboard-empty-state">No stock alerts.</div>';
            return;
        }

        dashboardStockAlertList.innerHTML = stockAlerts.map(({ product, status }) => `
            <button type="button" class="dashboard-stock-alert-row" data-dashboard-action="stock">
                <div>
                    <strong title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong>
                    <small>${formatQuantity(product.stock)} ${escapeHtml(product.selling_unit || '')}</small>
                </div>
                <span class="stock-status-label ${status.key}">${status.label}</span>
            </button>
        `).join('');
    };

    const dashboardLastSevenDays = () => {
        return Array.from({ length: 7 }, (_, index) => {
            const date = new Date();
            date.setDate(date.getDate() - (6 - index));
            return dateInputValue(date);
        });
    };

    const shortChartDate = (dateValue) => {
        const date = new Date(`${dateValue}T00:00:00`);
        if (Number.isNaN(date.getTime())) return dateValue;
        return date.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' });
    };

    const fullChartDate = (dateValue) => {
        const date = new Date(`${dateValue}T00:00:00`);
        if (Number.isNaN(date.getTime())) return dateValue;
        return date.toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' });
    };

    const renderDashboardSalesChart = (dailyRows = []) => {
        if (!dashboardSalesChart) return;

        const width = 760;
        const height = 280;
        const padding = { top: 32, right: 58, bottom: 52, left: 72 };
        const innerWidth = width - padding.left - padding.right;
        const innerHeight = height - padding.top - padding.bottom;
        const maxValue = Math.max(1, ...dailyRows.map((row) => Math.max(Number(row.sales || 0), Number(row.income || 0))));
        const xStep = dailyRows.length > 1 ? innerWidth / (dailyRows.length - 1) : innerWidth;
        const pointX = (index) => padding.left + (index * xStep);
        const pointY = (value) => padding.top + innerHeight - ((Number(value || 0) / maxValue) * innerHeight);
        const salesPoints = dailyRows.map((row, index) => `${pointX(index)},${pointY(row.sales)}`).join(' ');
        const incomePoints = dailyRows.map((row, index) => `${pointX(index)},${pointY(row.income)}`).join(' ');
        const gridLines = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = padding.top + (innerHeight * ratio);
            const value = maxValue * (1 - ratio);
            return `
                <line class="dashboard-chart-grid" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line>
                <text class="dashboard-chart-axis" x="${padding.left - 12}" y="${y + 4}" text-anchor="end">${formatMoney(value).replace('.00', '')}</text>
            `;
        }).join('');
        const labels = dailyRows.map((row, index) => `
            <text class="dashboard-chart-axis" x="${pointX(index)}" y="${height - 14}" text-anchor="middle">${shortChartDate(row.date)}</text>
        `).join('');
        const hoverPoints = dailyRows.map((row, index) => {
            const x = pointX(index);
            const y = pointY(row.sales);
            return `
                <g class="dashboard-chart-hover-point" data-date="${escapeHtml(fullChartDate(row.date))}" data-sales="${escapeHtml(formatMoney(row.sales))}" data-income="${escapeHtml(formatMoney(row.income))}">
                    <line x1="${x}" y1="${padding.top}" x2="${x}" y2="${padding.top + innerHeight}" class="dashboard-chart-hover-line"></line>
                    <circle cx="${x}" cy="${y}" r="5"></circle>
                    <rect x="${x - 28}" y="${padding.top}" width="56" height="${innerHeight}" fill="transparent"></rect>
                </g>
            `;
        }).join('');

        dashboardSalesChart.innerHTML = `
            ${gridLines}
            ${labels}
            <polyline class="dashboard-chart-line dashboard-chart-line-income" pathLength="1" points="${incomePoints}"></polyline>
            <polyline class="dashboard-chart-line dashboard-chart-line-sales" pathLength="1" points="${salesPoints}"></polyline>
            ${hoverPoints}
            <g class="dashboard-chart-legend">
                <circle cx="612" cy="22" r="4" class="legend-sales"></circle><text x="622" y="26">Sales</text>
                <circle cx="682" cy="22" r="4" class="legend-income"></circle><text x="692" y="26">Income</text>
            </g>
        `;
    };

    const hideDashboardChartTooltip = () => {
        if (!dashboardChartTooltip) return;
        dashboardChartTooltip.hidden = true;
        dashboardChartTooltip.classList.remove('active');
    };

    const attachDashboardChartHover = () => {
        if (!dashboardSalesChart || !dashboardChartTooltip) return;
        const chartWrap = dashboardSalesChart.closest('.dashboard-chart-wrap');
        chartWrap?.addEventListener('pointerleave', hideDashboardChartTooltip);
        dashboardSalesChart.addEventListener('pointerleave', hideDashboardChartTooltip);
        const handleChartPointerMove = (event) => {
            if (!chartWrap || dashboardChartTooltip.hidden) return;
            const rect = chartWrap.getBoundingClientRect();
            const isOutside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
            if (isOutside) hideDashboardChartTooltip();
        };
        document.removeEventListener('pointermove', window.dashboardChartPointerMoveHandler);
        window.dashboardChartPointerMoveHandler = handleChartPointerMove;
        document.addEventListener('pointermove', window.dashboardChartPointerMoveHandler);
        dashboardSalesChart.querySelectorAll('.dashboard-chart-hover-point').forEach((point) => {
            point.addEventListener('mouseenter', () => {
                dashboardChartTooltip.hidden = false;
                dashboardChartTooltip.classList.add('active');
                dashboardChartTooltip.innerHTML = `
                    <strong>${point.dataset.date || '-'}</strong>
                    <span>Sales: ${point.dataset.sales || formatMoney(0)}</span>
                    <span>Income: ${point.dataset.income || formatMoney(0)}</span>
                `;
            });
            point.addEventListener('mousemove', (event) => {
                const wrapper = dashboardSalesChart.closest('.dashboard-chart-wrap');
                if (!wrapper) return;
                const rect = wrapper.getBoundingClientRect();
                dashboardChartTooltip.style.left = `${event.clientX - rect.left + 14}px`;
                dashboardChartTooltip.style.top = `${event.clientY - rect.top - 18}px`;
            });
            point.addEventListener('mouseleave', () => {
                hideDashboardChartTooltip();
            });
        });
    };

    const renderDashboardSalesTrend = (sales = []) => {
        const dates = dashboardLastSevenDays();
        const dailyRows = dates.map((date) => ({ date, sales: 0, income: 0 }));
        const dailyMap = new Map(dailyRows.map((row) => [row.date, row]));

        sales.forEach((sale) => {
            const date = String(sale.sold_at || '').slice(0, 10);
            const row = dailyMap.get(date);
            if (!row) return;
            row.sales += Number(sale.total_amount || 0);
            row.income += Number(sale.gross_profit || 0);
        });

        renderDashboardSalesChart(dailyRows);
        attachDashboardChartHover();
    };

    const loadDashboard = async () => {
        if (!dashboardPanel) return;

        renderDashboardStockAlerts();

        const today = todayInputValue();
        const lastSevenDays = dashboardLastSevenDays();

        try {
            const todayParams = new URLSearchParams({ start_date: today, end_date: today });
            const todayResponse = await fetch(`api/reports/sales.php?${todayParams.toString()}`, { cache: 'no-store' });
            const todayResult = await todayResponse.json();

            if (!todayResponse.ok || !todayResult.success) {
                throw new Error(todayResult.message || 'Failed to load dashboard sales.');
            }

            const summary = todayResult.summary || {};
            if (dashboardTodaySales) dashboardTodaySales.textContent = formatMoney(summary.total_sales);
            if (dashboardGrossProfit) dashboardGrossProfit.textContent = formatMoney(summary.gross_profit);
            if (dashboardTransactions) dashboardTransactions.textContent = String(summary.total_transactions || 0);
            if (dashboardItemsSold) dashboardItemsSold.textContent = formatQuantity(summary.items_sold);
        } catch (error) {
            if (dashboardTodaySales) dashboardTodaySales.textContent = formatMoney(0);
            if (dashboardGrossProfit) dashboardGrossProfit.textContent = formatMoney(0);
            if (dashboardTransactions) dashboardTransactions.textContent = '0';
            if (dashboardItemsSold) dashboardItemsSold.textContent = '0';
        }

        try {
            const trendParams = new URLSearchParams({ start_date: lastSevenDays[0], end_date: today });
            const trendResponse = await fetch(`api/reports/sales.php?${trendParams.toString()}`, { cache: 'no-store' });
            const trendResult = await trendResponse.json();

            if (!trendResponse.ok || !trendResult.success) {
                throw new Error(trendResult.message || 'Failed to load sales trend.');
            }

            renderDashboardSalesTrend(Array.isArray(trendResult.sales) ? trendResult.sales : []);
        } catch (error) {
            renderDashboardSalesTrend([]);
        }
    };

    const populateProductsCategoryFilter = () => {
        if (!productsCategoryFilter) return;

        const selectedValue = productsCategoryFilter.value;
        const categories = getInventoryOptionNames('category');

        productsCategoryFilter.innerHTML = '<option value="">All Categories</option>'
            + categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('');

        if (categories.includes(selectedValue)) {
            productsCategoryFilter.value = selectedValue;
        }
    };

    const filteredProducts = () => {
        const searchValue = String(productsSearch?.value || '').trim().toLowerCase();
        const categoryValue = productsCategoryFilter?.value || '';

        return productsCache.filter((product) => {
            const searchableText = [
                product.product_code,
                product.name,
                product.category,
                product.supplier,
                product.barcode,
                product.selling_unit,
            ].join(' ').toLowerCase();

            return (!searchValue || searchableText.includes(searchValue))
                && (!categoryValue || product.category === categoryValue);
        });
    };

    const closeProductActionMenus = () => {
        document.querySelectorAll('.product-action-menu.active').forEach((menu) => {
            menu.classList.remove('active');
            menu.classList.remove('opens-up');
        });
    };

    const positionProductActionMenu = (menu) => {
        if (!menu) return;

        menu.classList.remove('opens-up');
        const menuRect = menu.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

        if (menuRect.bottom > viewportHeight - 12) {
            menu.classList.add('opens-up');
        }
    };

    const closeSupplierActionMenus = () => {
        document.querySelectorAll('.supplier-action-menu.active').forEach((menu) => {
            menu.classList.remove('active');
            menu.classList.remove('opens-up');
            menu.style.top = '';
            menu.style.left = '';
            menu.style.right = '';
        });
    };

    const positionSupplierActionMenu = (menu, triggerButton = null) => {
        if (!menu || !triggerButton) return;
        menu.classList.remove('opens-up');
        menu.style.top = '';
        menu.style.left = '';
        menu.style.right = '';

        const buttonRect = triggerButton.getBoundingClientRect();
        const menuRect = menu.getBoundingClientRect();
        const viewportPadding = 12;
        const openUp = buttonRect.bottom + menuRect.height + viewportPadding > window.innerHeight;
        const top = openUp
            ? Math.max(viewportPadding, buttonRect.top - menuRect.height - 8)
            : Math.min(window.innerHeight - menuRect.height - viewportPadding, buttonRect.bottom + 8);
        const left = Math.min(
            window.innerWidth - menuRect.width - viewportPadding,
            Math.max(viewportPadding, buttonRect.right - menuRect.width)
        );

        menu.classList.toggle('opens-up', openUp);
        menu.style.top = `${top}px`;
        menu.style.left = `${left}px`;
        menu.style.right = 'auto';
    };

    const renderProducts = () => {
        if (!productsTableBody) return;

        const products = filteredProducts();
        const visibleProducts = products;
        closeProductActionMenus();

        if (!visibleProducts.length) {
            productsTableBody.innerHTML = '<tr><td colspan="6" class="products-table-empty">No products found.</td></tr>';
        } else {
            productsTableBody.innerHTML = visibleProducts.map((product) => {
                return `
                    <tr data-product-row="${product.id}">
                        <td>${truncateText(product.product_code)}</td>
                        <td>
                            <span class="product-item-copy">
                                <strong class="product-name-cell" title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong>
                            </span>
                        </td>
                        <td>${truncateText(product.category)}</td>
                        <td>${truncateText(product.supplier)}</td>
                        <td class="product-price-cell">${formatMoney(product.price)}</td>
                        <td class="products-actions-cell">
                            <button type="button" class="product-table-action product-menu-btn" data-product-menu="${product.id}" aria-label="Product actions" title="Product actions">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.8"></circle>
                                    <circle cx="12" cy="12" r="1.8"></circle>
                                    <circle cx="19" cy="12" r="1.8"></circle>
                                </svg>
                            </button>
                            <div class="product-action-menu" data-product-menu-panel="${product.id}">
                                <button type="button" data-product-action="edit" data-product-id="${product.id}">Edit</button>
                                <button type="button" data-product-action="archive" data-product-id="${product.id}">Archive</button>
                                <button type="button" data-product-action="delete" data-product-id="${product.id}">Delete</button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        if (productsStatus) {
            productsStatus.textContent = products.length
                ? `${products.length} item(s) loaded.`
                : 'No products found.';
            productsStatus.className = 'products-status';
        }

        if (productsPagination) {
            productsPagination.hidden = true;
        }

        if (productsPageInfo) {
            productsPageInfo.textContent = '1 of 1';
        }

        if (productsPrevPage) {
            productsPrevPage.disabled = true;
        }

        if (productsNextPage) {
            productsNextPage.disabled = true;
        }
    };

    const populateCriticalCategoryFilter = () => {
        if (!criticalCategoryFilter) return;

        const selectedValue = criticalCategoryFilter.value;
        const categories = [...new Set(productsCache.map((product) => product.category).filter(Boolean))]
            .sort((a, b) => a.localeCompare(b));

        criticalCategoryFilter.innerHTML = '<option value="">All Categories</option>'
            + categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('');

        if (categories.includes(selectedValue)) {
            criticalCategoryFilter.value = selectedValue;
        }
    };

    const criticalProducts = () => {
        const searchValue = String(criticalSearch?.value || '').trim().toLowerCase();
        const categoryValue = criticalCategoryFilter?.value || '';
        const statusValue = criticalStatusFilter?.value || '';

        return productsCache.filter((product) => {
            const status = productStockStatus(product);
            const searchableText = [
                product.product_code,
                product.name,
                product.category,
                product.supplier,
                product.barcode,
            ].join(' ').toLowerCase();

            return (!searchValue || searchableText.includes(searchValue))
                && (!categoryValue || product.category === categoryValue)
                && (!statusValue || status.key === statusValue);
        });
    };

    const renderCriticalStock = () => {
        if (!criticalTableBody) return;

        const filtered = criticalProducts();
        const countedProducts = productsCache.map((product) => ({ product, status: productStockStatus(product) }));

        if (normalStockCount) {
            normalStockCount.textContent = String(countedProducts.filter((row) => row.status.key === 'normal').length);
        }

        if (criticalOutCount) {
            criticalOutCount.textContent = String(countedProducts.filter((row) => row.status.key === 'out-of-stock').length);
        }

        if (lowStockCount) {
            lowStockCount.textContent = String(countedProducts.filter((row) => row.status.key === 'low-stock').length);
        }

        const visibleProducts = filtered;

        if (!filtered.length) {
            criticalTableBody.innerHTML = '<tr><td colspan="5" class="products-table-empty">No stock records found.</td></tr>';
        } else {
            criticalTableBody.innerHTML = visibleProducts.map((product) => {
                const status = productStockStatus(product);
                const stock = Number(product.stock || 0);

                return `
                    <tr>
                        <td>
                            <strong class="product-name-cell" title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong>
                        </td>
                        <td>${truncateText(product.category)}</td>
                        <td>${formatQuantity(stock)} ${escapeHtml(product.selling_unit || '')}</td>
                        <td><span class="stock-status-label ${status.key}">${status.label}</span></td>
                        <td>
                            <button type="button" class="stock-restock-btn" data-restock-product-id="${product.id}" aria-label="Restock ${escapeHtml(product.name || 'product')}" title="Restock">
                                <svg aria-hidden="true"><use href="#icon-package-plus"></use></svg>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        if (criticalPagination) {
            criticalPagination.hidden = true;
        }

        if (criticalPageInfo) {
            criticalPageInfo.textContent = '1 of 1';
        }

        if (criticalPrevPage) {
            criticalPrevPage.disabled = true;
        }

        if (criticalNextPage) {
            criticalNextPage.disabled = true;
        }
    };

    const renderSalesReport = () => {
        if (!salesReportTableBody) return;

        const visibleRows = salesReportRows;

        if (!visibleRows.length) {
            salesReportTableBody.innerHTML = '<tr><td colspan="6" class="products-table-empty">No sales found.</td></tr>';
        } else {
            salesReportTableBody.innerHTML = visibleRows.map((sale) => `
                <tr>
                    <td>${escapeHtml(formatDateTime(sale.sold_at))}</td>
                    <td>${truncateText(sale.receipt_no)}</td>
                    <td>${truncateText(sale.cashier_name, 'Cashier')}</td>
                    <td>${formatQuantity(sale.quantity_sold)} item(s)</td>
                    <td>${formatMoney(sale.total_amount)}</td>
                    <td>${formatMoney(sale.gross_profit)}</td>
                </tr>
            `).join('');
        }

        if (salesReportPagination) {
            salesReportPagination.hidden = true;
        }

        if (salesReportPageInfo) {
            salesReportPageInfo.textContent = '1 of 1';
        }

        if (salesReportPrevPage) {
            salesReportPrevPage.disabled = true;
        }

        if (salesReportNextPage) {
            salesReportNextPage.disabled = true;
        }
    };

    const renderSalesReportSummary = (summary = {}) => {
        if (salesReportTotalSales) {
            salesReportTotalSales.textContent = formatMoney(summary.total_sales);
            salesReportTotalSales.title = formatMoney(summary.total_sales);
        }
        if (salesReportTransactions) {
            salesReportTransactions.textContent = String(summary.total_transactions || 0);
            salesReportTransactions.title = String(summary.total_transactions || 0);
        }
        if (salesReportItemsSold) {
            salesReportItemsSold.textContent = formatQuantity(summary.items_sold);
            salesReportItemsSold.title = formatQuantity(summary.items_sold);
        }
        if (salesReportGrossProfit) {
            salesReportGrossProfit.textContent = formatMoney(summary.gross_profit);
            salesReportGrossProfit.title = formatMoney(summary.gross_profit);
        }
    };

    const setSalesReportRangeActive = (range) => {
        salesReportRangeButtons.forEach((button) => {
            button.classList.toggle('active', button.dataset.salesRange === range);
        });
    };

    const applySalesReportRange = (range = 'today', shouldLoad = true) => {
        if (range !== 'custom') {
            const dates = salesReportDateRange(range);
            if (salesReportStartDate) salesReportStartDate.value = dates.startDate;
            if (salesReportEndDate) salesReportEndDate.value = dates.endDate;
        }

        setSalesReportRangeActive(range);

        if (shouldLoad) {
            loadSalesReport();
        }
    };

    const loadSalesReport = async () => {
        if (!salesReportTableBody) return;

        if (!salesReportStartDate?.value || !salesReportEndDate?.value) {
            applySalesReportRange('today', false);
        }

        const today = todayInputValue();

        if (salesReportStatus) {
            salesReportStatus.textContent = 'Loading sales report...';
            salesReportStatus.className = 'products-status';
        }

        const params = new URLSearchParams({
            start_date: salesReportStartDate?.value || today,
            end_date: salesReportEndDate?.value || today,
        });

        try {
            const response = await fetch(`api/reports/sales.php?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load sales report.');
            }

            salesReportRows = Array.isArray(result.sales) ? result.sales : [];
            salesReportCurrentPage = 1;
            renderSalesReportSummary(result.summary || {});
            renderSalesReport();
            renderSalesReportPrintArea(result.summary || {});

            if (salesReportStatus) {
                salesReportStatus.textContent = salesReportRows.length
                    ? `${salesReportRows.length} sale transaction(s) found.`
                    : 'No sales found.';
            }
        } catch (error) {
            salesReportRows = [];
            renderSalesReportSummary();
            renderSalesReport();
            renderSalesReportPrintArea();

            if (salesReportStatus) {
                salesReportStatus.textContent = error.message || 'Failed to load sales report.';
                salesReportStatus.classList.add('error');
            }
        }
    };

    const renderSalesReportPrintArea = (summary = {}) => {
        if (!salesReportPrintArea) return;

        const startDate = salesReportStartDate?.value || todayInputValue();
        const endDate = salesReportEndDate?.value || startDate;

        salesReportPrintArea.innerHTML = `
            <div class="sales-report-print-header">
                <div class="sales-report-print-brand">
                    <img src="assets/images/forgecast-logo-circle.png" alt="FORGECAST logo">
                    <div>
                        <strong>FORGECAST</strong>
                        <span>Sales Report</span>
                    </div>
                </div>
                <div class="sales-report-print-meta">
                    <span>Period: ${escapeHtml(startDate)} to ${escapeHtml(endDate)}</span>
                    <span>Generated: ${escapeHtml(formatDateTime(new Date().toISOString()))}</span>
                </div>
            </div>

            <div class="sales-report-print-summary">
                <div><span>Total Sales</span><strong>${formatMoney(summary.total_sales)}</strong></div>
                <div><span>Transactions</span><strong>${summary.total_transactions || 0}</strong></div>
                <div><span>Items Sold</span><strong>${formatQuantity(summary.items_sold)}</strong></div>
                <div><span>Gross Profit</span><strong>${formatMoney(summary.gross_profit)}</strong></div>
            </div>

            <table class="sales-report-print-table">
                <thead>
                    <tr>
                        <th>Receipt No.</th>
                        <th>Date / Time</th>
                        <th>Cashier</th>
                        <th>Items</th>
                        <th>Total Sales</th>
                        <th>Cost</th>
                        <th>Profit</th>
                    </tr>
                </thead>
                <tbody>
                    ${salesReportRows.length ? salesReportRows.map((sale) => `
                        <tr>
                            <td>${escapeHtml(sale.receipt_no || '')}</td>
                            <td>${escapeHtml(formatDateTime(sale.sold_at))}</td>
                            <td>${escapeHtml(sale.cashier_name || 'Cashier')}</td>
                            <td>${formatQuantity(sale.quantity_sold)}</td>
                            <td>${formatMoney(sale.total_amount)}</td>
                            <td>${formatMoney(sale.total_cost)}</td>
                            <td>${formatMoney(sale.gross_profit)}</td>
                        </tr>
                    `).join('') : '<tr><td colspan="7">No sales found.</td></tr>'}
                </tbody>
            </table>
        `;
    };

    const csvCell = (value) => {
        const text = String(value ?? '').replace(/\r?\n|\r/g, ' ').trim();
        return `"${text.replace(/"/g, '""')}"`;
    };

    const exportSalesReportToExcel = () => {
        if (!salesReportRows.length) {
            showAdminToast('No sales report data to export.', 'error');
            return;
        }

        const startDate = salesReportStartDate?.value || todayInputValue();
        const endDate = salesReportEndDate?.value || startDate;
        const summary = {
            totalSales: salesReportTotalSales?.textContent || formatMoney(0),
            transactions: salesReportTransactions?.textContent || '0',
            itemsSold: salesReportItemsSold?.textContent || '0',
            grossProfit: salesReportGrossProfit?.textContent || formatMoney(0),
        };

        const lines = [
            ['FORGECAST Sales Report'],
            [`Period: ${startDate} to ${endDate}`],
            [],
            ['Total Sales', summary.totalSales],
            ['Transactions', summary.transactions],
            ['Items Sold', summary.itemsSold],
            ['Gross Profit', summary.grossProfit],
            [],
            ['Date', 'Receipt', 'Cashier', 'Items Sold', 'Total Sales', 'Cost', 'Profit'],
            ...salesReportRows.map((sale) => [
                formatDateTime(sale.sold_at),
                sale.receipt_no,
                sale.cashier_name || 'Cashier',
                formatQuantity(sale.quantity_sold),
                formatMoney(sale.total_amount),
                formatMoney(sale.total_cost),
                formatMoney(sale.gross_profit),
            ]),
        ];

        const csv = lines.map((row) => row.map(csvCell).join(',')).join('\r\n');
        const blob = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `FORGECAST_Sales_Report_${startDate}_to_${endDate}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    };

    const renderPurchaseReport = () => {
        if (!purchaseReportTableBody) return;

        const visibleRows = purchaseReportRows;

        if (!visibleRows.length) {
            purchaseReportTableBody.innerHTML = '<tr><td colspan="7" class="products-table-empty">No purchases found.</td></tr>';
        } else {
            purchaseReportTableBody.innerHTML = visibleRows.map((purchase) => `
                <tr>
                    <td>${escapeHtml(formatDate(purchase.purchase_date))}</td>
                    <td>
                        <strong class="product-name-cell" title="${escapeHtml(purchase.product_name || '-')}">${escapeHtml(purchase.product_name || '-')}</strong>
                        <span class="product-unit-cell" title="${escapeHtml(purchase.product_code || '-')}">${escapeHtml(purchase.product_code || '-')}</span>
                    </td>
                    <td>${truncateText(purchase.supplier)}</td>
                    <td>${formatQuantity(purchase.quantity_purchased)} ${escapeHtml(purchase.purchase_unit || '')}</td>
                    <td>${formatMoney(purchase.cost_per_purchase_unit)}</td>
                    <td>${formatMoney(purchase.selling_price)}</td>
                    <td>${truncateText(purchase.invoice_no)}</td>
                </tr>
            `).join('');
        }

        if (purchaseReportPagination) {
            purchaseReportPagination.hidden = true;
        }

        if (purchaseReportPageInfo) {
            purchaseReportPageInfo.textContent = '1 of 1';
        }

        if (purchaseReportPrevPage) {
            purchaseReportPrevPage.disabled = true;
        }

        if (purchaseReportNextPage) {
            purchaseReportNextPage.disabled = true;
        }
    };

    const renderPurchaseReportSummary = (summary = {}) => {
        if (purchaseReportTotalCost) {
            purchaseReportTotalCost.textContent = formatMoney(summary.total_purchase_cost);
            purchaseReportTotalCost.title = formatMoney(summary.total_purchase_cost);
        }
        if (purchaseReportRecords) {
            purchaseReportRecords.textContent = String(summary.purchase_records || 0);
            purchaseReportRecords.title = String(summary.purchase_records || 0);
        }
        if (purchaseReportStockAdded) {
            purchaseReportStockAdded.textContent = formatQuantity(summary.stock_added);
            purchaseReportStockAdded.title = formatQuantity(summary.stock_added);
        }
        if (purchaseReportSuppliers) {
            purchaseReportSuppliers.textContent = String(summary.suppliers || 0);
            purchaseReportSuppliers.title = String(summary.suppliers || 0);
        }
    };

    const setPurchaseReportRangeActive = (range) => {
        purchaseReportRangeButtons.forEach((button) => {
            button.classList.toggle('active', button.dataset.purchaseRange === range);
        });
    };

    const applyPurchaseReportRange = (range = 'today', shouldLoad = true) => {
        if (range !== 'custom') {
            const dates = salesReportDateRange(range);
            if (purchaseReportStartDate) purchaseReportStartDate.value = dates.startDate;
            if (purchaseReportEndDate) purchaseReportEndDate.value = dates.endDate;
        }

        setPurchaseReportRangeActive(range);

        if (shouldLoad) {
            loadPurchaseReport();
        }
    };

    const renderPurchaseReportPrintArea = (summary = {}) => {
        if (!purchaseReportPrintArea) return;

        const startDate = purchaseReportStartDate?.value || todayInputValue();
        const endDate = purchaseReportEndDate?.value || startDate;

        purchaseReportPrintArea.innerHTML = `
            <div class="sales-report-print-header">
                <div class="sales-report-print-brand">
                    <img src="assets/images/forgecast-logo-circle.png" alt="FORGECAST logo">
                    <div>
                        <strong>FORGECAST</strong>
                        <span>Purchase Report</span>
                    </div>
                </div>
                <div class="sales-report-print-meta">
                    <span>Period: ${escapeHtml(startDate)} to ${escapeHtml(endDate)}</span>
                    <span>Generated: ${escapeHtml(formatDateTime(new Date().toISOString()))}</span>
                </div>
            </div>

            <div class="sales-report-print-summary">
                <div><span>Total Purchase Cost</span><strong>${formatMoney(summary.total_purchase_cost)}</strong></div>
                <div><span>Purchase Records</span><strong>${summary.purchase_records || 0}</strong></div>
                <div><span>Stock Added</span><strong>${formatQuantity(summary.stock_added)}</strong></div>
                <div><span>Suppliers</span><strong>${summary.suppliers || 0}</strong></div>
            </div>

            <table class="sales-report-print-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Product</th>
                        <th>Supplier</th>
                        <th>Quantity</th>
                        <th>Purchase Cost</th>
                        <th>Selling Price</th>
                        <th>Invoice No.</th>
                    </tr>
                </thead>
                <tbody>
                    ${purchaseReportRows.length ? purchaseReportRows.map((purchase) => `
                        <tr>
                            <td>${escapeHtml(formatDate(purchase.purchase_date))}</td>
                            <td>${escapeHtml(purchase.product_name || '-')}</td>
                            <td>${escapeHtml(purchase.supplier || '-')}</td>
                            <td>${formatQuantity(purchase.quantity_purchased)} ${escapeHtml(purchase.purchase_unit || '')}</td>
                            <td>${formatMoney(purchase.cost_per_purchase_unit)}</td>
                            <td>${formatMoney(purchase.selling_price)}</td>
                            <td>${escapeHtml(purchase.invoice_no || '-')}</td>
                        </tr>
                    `).join('') : '<tr><td colspan="7">No purchases found.</td></tr>'}
                </tbody>
            </table>
        `;
    };

    const exportPurchaseReportToCsv = () => {
        if (!purchaseReportRows.length) {
            showAdminToast('No purchase report data to export.', 'error');
            return;
        }

        const startDate = purchaseReportStartDate?.value || todayInputValue();
        const endDate = purchaseReportEndDate?.value || startDate;
        const summary = {
            totalPurchaseCost: purchaseReportTotalCost?.textContent || formatMoney(0),
            purchaseRecords: purchaseReportRecords?.textContent || '0',
            stockAdded: purchaseReportStockAdded?.textContent || '0',
            suppliers: purchaseReportSuppliers?.textContent || '0',
        };

        const lines = [
            ['FORGECAST Purchase Report'],
            [`Period: ${startDate} to ${endDate}`],
            [],
            ['Total Purchase Cost', summary.totalPurchaseCost],
            ['Purchase Records', summary.purchaseRecords],
            ['Stock Added', summary.stockAdded],
            ['Suppliers', summary.suppliers],
            [],
            ['Date', 'Product', 'Product Code', 'Supplier', 'Quantity', 'Purchase Unit', 'Purchase Cost', 'Selling Price', 'Invoice No.'],
            ...purchaseReportRows.map((purchase) => [
                formatDate(purchase.purchase_date),
                purchase.product_name || '-',
                purchase.product_code || '-',
                purchase.supplier || '-',
                formatQuantity(purchase.quantity_purchased),
                purchase.purchase_unit || '',
                formatMoney(purchase.cost_per_purchase_unit),
                formatMoney(purchase.selling_price),
                purchase.invoice_no || '-',
            ]),
        ];

        const csv = lines.map((row) => row.map(csvCell).join(',')).join('\r\n');
        const blob = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `FORGECAST_Purchase_Report_${startDate}_to_${endDate}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    };

    const loadPurchaseReport = async () => {
        if (!purchaseReportTableBody) return;

        if (!purchaseReportStartDate?.value || !purchaseReportEndDate?.value) {
            applyPurchaseReportRange('today', false);
        }

        const today = todayInputValue();

        if (purchaseReportStatus) {
            purchaseReportStatus.textContent = 'Loading purchase report...';
            purchaseReportStatus.className = 'products-status';
        }

        const params = new URLSearchParams({
            start_date: purchaseReportStartDate?.value || today,
            end_date: purchaseReportEndDate?.value || today,
        });

        try {
            const response = await fetch(`api/reports/purchases.php?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load purchase report.');
            }

            purchaseReportRows = Array.isArray(result.purchases) ? result.purchases : [];
            purchaseReportCurrentPage = 1;
            renderPurchaseReportSummary(result.summary || {});
            renderPurchaseReport();
            renderPurchaseReportPrintArea(result.summary || {});

            if (purchaseReportStatus) {
                purchaseReportStatus.textContent = purchaseReportRows.length
                    ? `${purchaseReportRows.length} purchase record(s) found.`
                    : 'No purchases found.';
            }
        } catch (error) {
            purchaseReportRows = [];
            renderPurchaseReportSummary();
            renderPurchaseReport();
            renderPurchaseReportPrintArea();

            if (purchaseReportStatus) {
                purchaseReportStatus.textContent = error.message || 'Failed to load purchase report.';
                purchaseReportStatus.classList.add('error');
            }
        }
    };

    const renderReturnReport = () => {
        if (!returnReportTableBody) return;

        const visibleRows = returnReportRows;

        if (!visibleRows.length) {
            returnReportTableBody.innerHTML = '<tr><td colspan="9" class="products-table-empty">No returns found.</td></tr>';
        } else {
            returnReportTableBody.innerHTML = visibleRows.map((row) => `
                <tr>
                    <td>${truncateText(row.return_no)}</td>
                    <td>${truncateText(row.receipt_no)}</td>
                    <td>${escapeHtml(formatDateTime(row.returned_at))}</td>
                    <td>
                        <strong class="product-name-cell" title="${escapeHtml(row.product_name || '-')}">${escapeHtml(row.product_name || '-')}</strong>
                        <span class="product-unit-cell" title="${escapeHtml(row.product_code || '-')}">${escapeHtml(row.product_code || '-')}</span>
                    </td>
                    <td>${formatQuantity(row.quantity)} ${escapeHtml(row.selling_unit || '')}</td>
                    <td>${truncateText(row.reason)}</td>
                    <td><span class="return-stock-pill ${row.return_to_stock ? 'yes' : 'no'}">${row.return_to_stock ? 'Yes' : 'No'}</span></td>
                    <td>${formatMoney(row.subtotal)}</td>
                    <td>${truncateText(row.cashier_name, 'Cashier')}</td>
                </tr>
            `).join('');
        }

        if (returnReportPagination) {
            returnReportPagination.hidden = true;
        }

        if (returnReportPageInfo) {
            returnReportPageInfo.textContent = '1 of 1';
        }

        if (returnReportPrevPage) {
            returnReportPrevPage.disabled = true;
        }

        if (returnReportNextPage) {
            returnReportNextPage.disabled = true;
        }
    };

    const renderReturnReportSummary = (summary = {}) => {
        if (returnReportTotalAmount) {
            returnReportTotalAmount.textContent = formatMoney(summary.total_return_amount);
            returnReportTotalAmount.title = formatMoney(summary.total_return_amount);
        }
        if (returnReportRecords) {
            returnReportRecords.textContent = String(summary.return_records || 0);
            returnReportRecords.title = String(summary.return_records || 0);
        }
        if (returnReportItemsReturned) {
            returnReportItemsReturned.textContent = formatQuantity(summary.items_returned);
            returnReportItemsReturned.title = formatQuantity(summary.items_returned);
        }
        if (returnReportReturnedStock) {
            returnReportReturnedStock.textContent = formatQuantity(summary.returned_to_stock);
            returnReportReturnedStock.title = formatQuantity(summary.returned_to_stock);
        }
    };

    const setReturnReportRangeActive = (range) => {
        returnReportRangeButtons.forEach((button) => {
            button.classList.toggle('active', button.dataset.returnRange === range);
        });
    };

    const applyReturnReportRange = (range = 'today', shouldLoad = true) => {
        if (range !== 'custom') {
            const dates = salesReportDateRange(range);
            if (returnReportStartDate) returnReportStartDate.value = dates.startDate;
            if (returnReportEndDate) returnReportEndDate.value = dates.endDate;
        }

        setReturnReportRangeActive(range);

        if (shouldLoad) {
            loadReturnReport();
        }
    };

    const renderReturnReportPrintArea = (summary = {}) => {
        if (!returnReportPrintArea) return;

        const startDate = returnReportStartDate?.value || todayInputValue();
        const endDate = returnReportEndDate?.value || startDate;

        returnReportPrintArea.innerHTML = `
            <div class="sales-report-print-header">
                <div class="sales-report-print-brand">
                    <img src="assets/images/forgecast-logo-circle.png" alt="FORGECAST logo">
                    <div>
                        <strong>FORGECAST</strong>
                        <span>Return Report</span>
                    </div>
                </div>
                <div class="sales-report-print-meta">
                    <span>Period: ${escapeHtml(startDate)} to ${escapeHtml(endDate)}</span>
                    <span>Generated: ${escapeHtml(formatDateTime(new Date().toISOString()))}</span>
                </div>
            </div>

            <div class="sales-report-print-summary">
                <div><span>Total Return Amount</span><strong>${formatMoney(summary.total_return_amount)}</strong></div>
                <div><span>Return Records</span><strong>${summary.return_records || 0}</strong></div>
                <div><span>Items Returned</span><strong>${formatQuantity(summary.items_returned)}</strong></div>
                <div><span>Returned to Stock</span><strong>${formatQuantity(summary.returned_to_stock)}</strong></div>
            </div>

            <table class="sales-report-print-table">
                <thead>
                    <tr>
                        <th>Return No.</th>
                        <th>Receipt No.</th>
                        <th>Date / Time</th>
                        <th>Product</th>
                        <th>Qty</th>
                        <th>Reason</th>
                        <th>Stock</th>
                        <th>Amount</th>
                        <th>Cashier</th>
                    </tr>
                </thead>
                <tbody>
                    ${returnReportRows.length ? returnReportRows.map((row) => `
                        <tr>
                            <td>${escapeHtml(row.return_no || '')}</td>
                            <td>${escapeHtml(row.receipt_no || '')}</td>
                            <td>${escapeHtml(formatDateTime(row.returned_at))}</td>
                            <td>${escapeHtml(row.product_name || '-')}</td>
                            <td>${formatQuantity(row.quantity)} ${escapeHtml(row.selling_unit || '')}</td>
                            <td>${escapeHtml(row.reason || '-')}</td>
                            <td>${row.return_to_stock ? 'Yes' : 'No'}</td>
                            <td>${formatMoney(row.subtotal)}</td>
                            <td>${escapeHtml(row.cashier_name || 'Cashier')}</td>
                        </tr>
                    `).join('') : '<tr><td colspan="9">No returns found.</td></tr>'}
                </tbody>
            </table>
        `;
    };

    const exportReturnReportToCsv = () => {
        if (!returnReportRows.length) {
            showAdminToast('No return report data to export.', 'error');
            return;
        }

        const startDate = returnReportStartDate?.value || todayInputValue();
        const endDate = returnReportEndDate?.value || startDate;
        const summary = {
            totalReturnAmount: returnReportTotalAmount?.textContent || formatMoney(0),
            returnRecords: returnReportRecords?.textContent || '0',
            itemsReturned: returnReportItemsReturned?.textContent || '0',
            returnedStock: returnReportReturnedStock?.textContent || '0',
        };

        const lines = [
            ['FORGECAST Return Report'],
            [`Period: ${startDate} to ${endDate}`],
            [],
            ['Total Return Amount', summary.totalReturnAmount],
            ['Return Records', summary.returnRecords],
            ['Items Returned', summary.itemsReturned],
            ['Returned Stock', summary.returnedStock],
            [],
            ['Return No.', 'Receipt No.', 'Date', 'Product', 'Product Code', 'Quantity', 'Unit', 'Reason', 'Returned to Stock', 'Amount', 'Cashier'],
            ...returnReportRows.map((row) => [
                row.return_no || '',
                row.receipt_no || '',
                formatDateTime(row.returned_at),
                row.product_name || '-',
                row.product_code || '-',
                formatQuantity(row.quantity),
                row.selling_unit || '',
                row.reason || '-',
                row.return_to_stock ? 'Yes' : 'No',
                formatMoney(row.subtotal),
                row.cashier_name || 'Cashier',
            ]),
        ];

        const csv = lines.map((row) => row.map(csvCell).join(',')).join('\r\n');
        const blob = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `FORGECAST_Return_Report_${startDate}_to_${endDate}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    };

    const loadReturnReport = async () => {
        if (!returnReportTableBody) return;

        if (!returnReportStartDate?.value || !returnReportEndDate?.value) {
            applyReturnReportRange('today', false);
        }

        const today = todayInputValue();

        if (returnReportStatus) {
            returnReportStatus.textContent = 'Loading return report...';
            returnReportStatus.className = 'products-status';
        }

        const params = new URLSearchParams({
            start_date: returnReportStartDate?.value || today,
            end_date: returnReportEndDate?.value || today,
        });

        const search = returnReportSearch?.value.trim() || '';
        if (search) params.set('search', search);

        try {
            const response = await fetch(`api/reports/returns.php?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load return report.');
            }

            returnReportRows = Array.isArray(result.returns) ? result.returns : [];
            returnReportCurrentPage = 1;
            renderReturnReportSummary(result.summary || {});
            renderReturnReport();
            renderReturnReportPrintArea(result.summary || {});

            if (returnReportStatus) {
                returnReportStatus.textContent = returnReportRows.length
                    ? `${returnReportRows.length} returned item(s) found.`
                    : 'No returns found.';
            }
        } catch (error) {
            returnReportRows = [];
            renderReturnReportSummary();
            renderReturnReport();
            renderReturnReportPrintArea();

            if (returnReportStatus) {
                returnReportStatus.textContent = error.message || 'Failed to load return report.';
                returnReportStatus.classList.add('error');
            }
        }
    };


    const loadProducts = async () => {
        if (!productsStatus) return;

        productsStatus.textContent = 'Loading products...';
        productsStatus.className = 'products-status';

        try {
            const response = await fetch('api/items/list.php', { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load products.');
            }

            productsCache = result.items || [];
            populateProductsCategoryFilter();
            populateCriticalCategoryFilter();
            renderProducts();
            renderCriticalStock();
            if (dashboardPanel?.classList.contains('active')) {
                loadDashboard();
            }
        } catch (error) {
            productsCache = [];
            renderProducts();
            renderCriticalStock();
            productsStatus.textContent = error.message || 'Failed to load products.';
            productsStatus.classList.add('error');
            if (criticalStatus) {
                criticalStatus.textContent = error.message || 'Failed to load critical stock.';
                criticalStatus.classList.add('error');
            }
        }
    };

    const formatRole = (role) => {
        return String(role || '').replace(/^./, (character) => character.toUpperCase());
    };

    const isOwnAccount = (account) => (
        Boolean(account?.id && currentAdminUser?.id)
        && String(account.id) === String(currentAdminUser.id)
    );

    const accountMatchesFilters = (account) => {
        const searchValue = String(accountsSearch?.value || '').trim().toLowerCase();
        const searchableText = [
            account.full_name,
            account.username,
            account.email,
            account.contact_number,
            account.role,
            account.status,
            accountsCurrentView,
        ].join(' ').toLowerCase();

        return !searchValue || searchableText.includes(searchValue);
    };

    const filteredAccounts = () => {
        return accountsCache.filter(accountMatchesFilters);
    };

    const closeAccountActionMenus = () => {
        document.querySelectorAll('.account-actions-menu.active').forEach((menu) => {
            menu.classList.remove('active', 'open-up');
            menu.style.top = '';
            menu.style.left = '';
            menu.style.right = '';
        });
        document.querySelectorAll('.account-actions-btn[aria-expanded="true"]').forEach((button) => {
            button.setAttribute('aria-expanded', 'false');
        });
    };

    const closeAccountStatusMenus = () => {
        document.querySelectorAll('.account-status-menu-inline.active').forEach((menu) => {
            menu.classList.remove('active');
            menu.style.top = '';
            menu.style.left = '';
        });
    };

    const updateAccountsPagination = (totalItems) => {
        if (!accountsPagination || !accountsPrevPage || !accountsNextPage || !accountsPageInfo) return;

        const totalPages = Math.max(1, Math.ceil(totalItems / accountsPerPage));
        accountsCurrentPage = Math.min(Math.max(1, accountsCurrentPage), totalPages);

        accountsPagination.hidden = totalItems <= accountsPerPage;
        accountsPageInfo.textContent = `${accountsCurrentPage} of ${totalPages}`;
        accountsPrevPage.disabled = accountsCurrentPage <= 1;
        accountsNextPage.disabled = accountsCurrentPage >= totalPages;
    };

    const renderAccounts = (accounts = filteredAccounts()) => {
        if (!accountsTableBody) return;

        closeAccountActionMenus();
        updateAccountsPagination(accounts.length);

        if (!accounts.length) {
            const emptyMessages = {
                archived: 'No archived accounts found.',
            };
            const emptyMessage = emptyMessages[accountsCurrentView] || 'No accounts found.';
            accountsTableBody.innerHTML = `<tr class="accounts-empty-row"><td colspan="7" class="accounts-table-empty"><div>${emptyMessage}</div></td></tr>`;
            return;
        }

        accountsTableBody.innerHTML = accounts.map((account) => {
            const isArchived = accountsCurrentView === 'archived' || account.status === 'archived';
            const isDisabled = account.status === 'disabled';
            const isCurrentUser = isOwnAccount(account);
            const rowClass = isArchived ? 'account-row-archived' : (isDisabled ? 'account-row-disabled' : '');
            const statusControl = isCurrentUser
                ? `<span class="account-status-label ${isDisabled ? 'disabled' : (isArchived ? 'archived' : 'active')}">${isDisabled ? 'Disabled' : (isArchived ? 'Archived' : 'Active')}</span>`
                : (isArchived
                ? '<span class="account-status-label archived">Archived</span>'
                : `
                    <div class="account-status-control">
                        <button type="button" class="account-status-trigger ${isDisabled ? 'disabled' : 'active'}" data-account-status-menu="${account.id}" aria-label="Change account status">
                            <span>${isDisabled ? 'Disabled' : 'Active'}</span>
                            <svg><use href="#icon-chevron-down"></use></svg>
                        </button>
                        <div class="account-status-menu-inline" data-account-status-panel="${account.id}">
                            <button type="button" class="active-choice" data-account-status-action="activate" data-account-id="${account.id}">Active</button>
                            <button type="button" class="disabled-choice" data-account-status-action="disable" data-account-id="${account.id}">Disabled</button>
                        </div>
                    </div>
                `);
            const actionButtons = isCurrentUser ? `
                    <button type="button" data-account-action="edit" data-account-id="${account.id}">Edit</button>
                ` : (isArchived ? `
                    <button type="button" data-account-action="restore" data-account-id="${account.id}">Unarchive</button>
                    <button type="button" data-account-action="delete" data-account-id="${account.id}">Delete</button>
                ` : (isDisabled ? `
                    <button type="button" data-account-action="archive" data-account-id="${account.id}">Archive</button>
                    <button type="button" data-account-action="delete" data-account-id="${account.id}">Delete</button>
                ` : `
                    <button type="button" data-account-action="edit" data-account-id="${account.id}">Edit</button>
                    <button type="button" data-account-action="reset-password" data-account-id="${account.id}">Reset Password</button>
                    <button type="button" data-account-action="archive" data-account-id="${account.id}">Archive</button>
                    <button type="button" data-account-action="delete" data-account-id="${account.id}">Delete</button>
                `));

            return `
                <tr class="${rowClass}" data-account-row="${account.id}">
                    <td>
                        <div class="account-name-cell-simple">
                            <strong title="${escapeHtml(account.full_name || '-')}">${escapeHtml(account.full_name || '-')}</strong>
                            ${isCurrentUser ? '<span class="account-you-badge">You</span>' : ''}
                        </div>
                    </td>
                    <td>${truncateText(account.username)}</td>
                    <td>${escapeHtml(formatRole(account.role))}</td>
                    <td>${truncateText(account.email)}</td>
                    <td>
                        <div class="account-contact-cell">
                            <strong title="${escapeHtml(account.contact_number || '-')}">${escapeHtml(account.contact_number || '-')}</strong>
                        </div>
                    </td>
                    <td>${statusControl}</td>
                    <td class="account-actions-cell">
                        <button type="button" class="account-actions-btn" data-account-menu="${account.id}" aria-label="Account actions" aria-expanded="false"><svg aria-hidden="true"><use href="#icon-more-horizontal"></use></svg></button>
                        <div class="account-actions-menu" data-account-menu-panel="${account.id}">
                            ${actionButtons}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    };

    const isStrongPassword = (password) => {
        return password.length >= 8
            && /[a-z]/.test(password)
            && /[A-Z]/.test(password)
            && /[0-9]/.test(password)
            && /[^A-Za-z0-9]/.test(password);
    };

    const expenseQuery = () => {
        const params = new URLSearchParams({
            page: String(expenseCurrentPage),
            limit: '1000',
        });
        if (expenseSearch?.value.trim()) params.set('search', expenseSearch.value.trim());
        if (expenseCategoryFilter?.value) params.set('category', expenseCategoryFilter.value);
        return params.toString();
    };

    const renderExpenseSummary = (summary = {}) => {
        if (expenseMonthlyTotal) expenseMonthlyTotal.textContent = formatMoney(summary.total_expenses_this_month || 0);
        if (expenseEntryCount) expenseEntryCount.textContent = String(summary.total_entries || 0);
    };

    const renderExpenseRows = () => {
        if (!expenseTableBody) return;
        if (!expenseRows.length) {
            expenseTableBody.innerHTML = '<tr><td colspan="5" class="products-table-empty">No expense records found.</td></tr>';
        } else {
            expenseTableBody.innerHTML = expenseRows.map((expense) => `
                <tr>
                    <td>${escapeHtml(formatDate(expense.expense_date))}</td>
                    <td><span class="expense-category-label">${escapeHtml(expense.category)}</span></td>
                    <td class="expense-description-cell" title="${escapeHtml(expense.notes || expense.description)}">${escapeHtml(expense.description)}</td>
                    <td class="expense-amount-cell">${formatMoney(expense.amount)}</td>
                    <td class="expense-actions-cell">
                        <button type="button" class="expense-actions-btn" data-expense-menu="${expense.id}" aria-label="Expense actions" aria-expanded="false"><svg><use href="#icon-more-horizontal"></use></svg></button>
                        <div class="expense-actions-menu" data-expense-menu-panel="${expense.id}"><button type="button" data-delete-expense="${expense.id}">Delete</button></div>
                    </td>
                </tr>`).join('');
        }
        const tableWrap = expenseTableBody.closest('.expense-table-wrap');
        if (tableWrap) tableWrap.scrollTop = 0;
    };

    const closeExpenseActionMenus = () => {
        expenseTableBody?.querySelectorAll('.expense-actions-menu.active').forEach((menu) => menu.classList.remove('active'));
        expenseTableBody?.querySelectorAll('.expense-actions-btn[aria-expanded="true"]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
    };

    const loadExpenses = async () => {
        if (!expenseTableBody) return;
        if (expenseStatus) {
            expenseStatus.textContent = 'Loading expenses...';
            expenseStatus.className = 'products-status';
        }
        try {
            const response = await fetch(`api/expenses/list.php?${expenseQuery()}`, { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load expenses.');
            expenseRows = Array.isArray(result.expenses) ? result.expenses : [];
            expenseTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            expenseCurrentPage = Math.min(Math.max(1, Number(result.pagination?.page || expenseCurrentPage)), expenseTotalPages);
            renderExpenseSummary(result.summary || {});
            renderExpenseRows();
            if (expenseStatus) expenseStatus.textContent = '';
        } catch (error) {
            expenseRows = [];
            renderExpenseRows();
            if (expenseStatus) {
                expenseStatus.textContent = error.message || 'Unable to load expenses.';
                expenseStatus.className = 'products-status error';
            }
        }
    };

    const openAdminExpenseForm = () => {
        adminExpenseForm?.reset();
        const dateInput = document.getElementById('adminExpenseDate');
        if (dateInput) {
            dateInput.value = todayInputValue();
            dateInput.max = todayInputValue();
        }
        if (adminExpenseFeedback) {
            adminExpenseFeedback.textContent = '';
            adminExpenseFeedback.className = 'form-feedback';
        }
        adminExpenseModal?.classList.add('active');
    };

    const closeAccountConfirmDialog = () => {
        if (!accountConfirmDialog) return;

        accountConfirmDialog.classList.remove('active');
        accountConfirmDialog.setAttribute('aria-hidden', 'true');
    };

    const showAccountConfirmDialog = ({ title, message, confirmText, variant = 'default' }) => {
        if (!accountConfirmDialog || !confirmAccountActionBtn) {
            return Promise.resolve(false);
        }

        if (accountConfirmTitle) accountConfirmTitle.textContent = title || 'Confirm Action';
        if (accountConfirmMessage) accountConfirmMessage.textContent = message || 'Are you sure you want to continue?';
        confirmAccountActionBtn.textContent = confirmText || 'Continue';
        confirmAccountActionBtn.classList.toggle('is-warning', variant === 'warning');
        confirmAccountActionBtn.classList.toggle('is-danger', variant === 'danger');
        confirmAccountActionBtn.classList.toggle('is-success', variant === 'success');
        accountConfirmDialog.classList.add('active');
        accountConfirmDialog.setAttribute('aria-hidden', 'false');

        return new Promise((resolve) => {
            const cleanup = (confirmed) => {
                closeAccountConfirmDialog();
                confirmAccountActionBtn.removeEventListener('click', confirmHandler);
                cancelAccountConfirmBtn?.removeEventListener('click', cancelHandler);
                accountConfirmDialog.removeEventListener('click', overlayHandler);
                document.removeEventListener('keydown', escapeHandler);
                resolve(confirmed);
            };

            const confirmHandler = () => cleanup(true);
            const cancelHandler = () => cleanup(false);
            const overlayHandler = (event) => {
                if (event.target === accountConfirmDialog) cleanup(false);
            };
            const escapeHandler = (event) => {
                if (event.key === 'Escape') cleanup(false);
            };

            confirmAccountActionBtn.addEventListener('click', confirmHandler);
            cancelAccountConfirmBtn?.addEventListener('click', cancelHandler);
            accountConfirmDialog.addEventListener('click', overlayHandler);
            document.addEventListener('keydown', escapeHandler);
        });
    };

    const accountStatusLabel = (account) => {
        if (!account) return '-';
        if (Number(account.is_archived || 0) === 1 || String(account.status || '').toLowerCase() === 'archived') return 'Archived';
        if (Number(account.is_active || 0) === 0 || String(account.status || '').toLowerCase() === 'disabled') return 'Disabled';
        return 'Active';
    };

    const nextAccountStatusLabel = (action) => {
        const labels = {
            disable: 'Disabled',
            activate: 'Active',
            archive: 'Archived',
            restore: 'Active',
            delete: 'Deleted',
        };
        return labels[action] || 'Updated';
    };

    const setAccountStatus = async (account, action) => {
        if (!account) return false;

        if (isOwnAccount(account) && ['disable', 'archive', 'delete', 'restore'].includes(action)) {
            showAdminToast('You cannot disable, archive, or delete your own account.', 'error');
            return false;
        }

        const accountName = account.full_name || account.username || 'this account';
        const confirmationDetails = {
            disable: {
                title: 'Disable account?',
                message: `${accountName} will not be able to login, but the account will stay visible in Disabled status.`,
                confirmText: 'Disable',
                variant: 'warning',
            },
            activate: {
                title: 'Activate account?',
                message: `${accountName} will be able to login again.`,
                confirmText: 'Activate',
            },
            archive: {
                title: 'Archive account?',
                message: `${accountName} will be moved to Archived Accounts.`,
                confirmText: 'Archive',
            },
            delete: {
                title: 'Delete account?',
                message: `${accountName} will be permanently removed. Related records will keep the transaction details, but the account login will be deleted.`,
                confirmText: 'Delete',
                variant: 'danger',
            },
            restore: {
                title: 'Unarchive account?',
                message: `${accountName} will return to Active Accounts and can login again.`,
                confirmText: 'Unarchive',
            },
        };

        const confirmed = await showAccountConfirmDialog(
            confirmationDetails[action] || {
                title: 'Continue with this action?',
                message: 'Are you sure you want to continue?',
            }
        );

        if (!confirmed) return false;

        try {
            const response = await fetch('api/users/set_account_status.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: account.id,
                    action,
                }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to update account status.');
            }

            await loadAccounts();
            const actionLabels = {
                disable: 'Disabled account',
                activate: 'Activated account',
                archive: 'Archived account',
                restore: 'Unarchived account',
                delete: 'Deleted account',
            };
            const actionTypeMap = {
                disable: 'UPDATE',
                activate: 'UPDATE',
                archive: 'ARCHIVE',
                restore: 'RESTORE',
                delete: 'DELETE',
            };
            void recordAdminActivity(
                'accounts',
                actionTypeMap[action] || 'UPDATE',
                actionLabels[action] || 'Updated account status',
                accountName,
                JSON.stringify({ status: accountStatusLabel(account) }),
                JSON.stringify({ status: nextAccountStatusLabel(action) })
            );

            if (accountsStatus) {
                accountsStatus.textContent = result.message || 'Account updated successfully.';
                accountsStatus.className = 'accounts-status success';
            }

            return true;
        } catch (error) {
            if (accountsStatus) {
                accountsStatus.textContent = error.message || 'Failed to update account status.';
                accountsStatus.className = 'accounts-status error';
            }
            return false;
        }
    };

    const setProductStatus = async (product, action) => {
        if (!product || !['archive', 'delete'].includes(action)) return;

        const productName = product.name || 'this product';
        const isDelete = action === 'delete';
        const confirmed = await showAccountConfirmDialog({
            title: isDelete ? 'Delete product?' : 'Archive product?',
            message: isDelete
                ? `${productName} will be removed from product lists. Existing transaction history will stay safe.`
                : `${productName} will be moved out of the active product list.`,
            confirmText: isDelete ? 'Delete' : 'Archive',
            variant: isDelete ? 'danger' : 'default',
        });

        if (!confirmed) return;

        try {
            const response = await fetch('api/items/set_status.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: product.id,
                    action,
                }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to update product.');
            }

            await loadProducts();
            await loadPurchaseProducts();
            void recordAdminActivity('products', action === 'delete' ? 'DELETE' : 'ARCHIVE', `${action === 'delete' ? 'Deleted' : 'Archived'} product`, productName);

            if (productsStatus) {
                productsStatus.textContent = result.message || 'Product updated successfully.';
                productsStatus.className = 'products-status success';
            }
        } catch (error) {
            if (productsStatus) {
                productsStatus.textContent = error.message || 'Failed to update product.';
                productsStatus.className = 'products-status error';
            }
        }
    };

    const setSupplierStatus = async (supplier, action) => {
        if (!supplier || !['archive', 'delete'].includes(action)) return;

        const supplierName = supplier.name || 'this supplier';
        const isDelete = action === 'delete';
        const confirmed = await showAccountConfirmDialog({
            title: isDelete ? 'Delete supplier?' : 'Archive supplier?',
            message: isDelete
                ? `${supplierName} will be removed from supplier lists. Existing product and purchase history will stay safe.`
                : `${supplierName} will be moved out of the active supplier list.`,
            confirmText: isDelete ? 'Delete' : 'Archive',
            variant: isDelete ? 'danger' : 'default',
        });

        if (!confirmed) return;

        try {
            const response = await fetch('api/suppliers/set_status.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: supplier.id, action }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to update supplier.');
            }

            await loadSuppliers();
            void recordAdminActivity('suppliers', action === 'delete' ? 'DELETE' : 'ARCHIVE', `${action === 'delete' ? 'Deleted' : 'Archived'} supplier`, supplierName);
            showAdminToast(result.message || 'Supplier updated successfully.', 'success');
        } catch (error) {
            if (suppliersStatus) {
                suppliersStatus.textContent = error.message || 'Failed to update supplier.';
                suppliersStatus.className = 'products-status error';
            }
        }
    };

    const loadAccounts = async () => {
        if (!accountsStatus) return;

        accountsStatus.textContent = 'Loading accounts...';
        accountsStatus.className = 'accounts-status';
        accountsCurrentPage = 1;

        try {
            const response = await fetch(`api/users/list_accounts.php?view=${encodeURIComponent(accountsCurrentView)}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load accounts.');
            }

            accountsCache = result.accounts || [];
            renderAccounts();
            accountsStatus.textContent = '';
        } catch (error) {
            accountsStatus.textContent = error.message || 'Failed to load accounts.';
            accountsStatus.classList.add('error');
        }
    };

    const ensureAdminSession = async () => {
        try {
            const response = await fetch('api/auth/session.php', { cache: 'no-store' });
            const result = await response.json();

            if (!result.authenticated || !['admin', 'super_admin'].includes(result.user?.role)) {
                window.location.replace('login.html');
            } else if (result.user?.must_change_password) {
                window.location.replace('change_password.html');
            } else {
                updateAdminIdentity(result.user || {});
                loadAdminProfile();
                void loadAdminNotifications();
            }
        } catch (error) {
            window.location.replace('login.html');
        }
    };

    ensureAdminSession();

    window.addEventListener('pageshow', () => {
        ensureAdminSession();
    });

    updateAdminHeaderDate();
    window.setInterval(updateAdminHeaderDate, 30000);
    window.setInterval(() => {
        if (!document.hidden) void loadAdminNotifications();
    }, 30000);

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) void loadAdminNotifications();
    });

    if (productCodeInput) {
        productCodeInput.value = generateProductCode();
    }

    [
        purchaseUnitInput,
        costPerPurchaseUnitInput,
        soldDifferentUnitInput,
        sellingUnitInput,
        unitsPerPurchaseInput,
        itemPriceInput,
    ].forEach((input) => {
        if (!input) return;

        input.addEventListener('input', updateItemSummary);
        input.addEventListener('change', updateItemSummary);
    });

    updateItemSummary();


    [productsSearch, productsCategoryFilter].forEach((control) => {
        if (!control) return;

        control.addEventListener('input', () => {
            productsCurrentPage = 1;
            renderProducts();
        });
        control.addEventListener('change', () => {
            productsCurrentPage = 1;
            renderProducts();
        });
    });

    [criticalSearch, criticalCategoryFilter, criticalStatusFilter].forEach((control) => {
        if (!control) return;

        control.addEventListener('input', () => {
            criticalCurrentPage = 1;
            renderCriticalStock();
        });
        control.addEventListener('change', () => {
            criticalCurrentPage = 1;
            renderCriticalStock();
        });
    });

    [salesReportStartDate, salesReportEndDate].forEach((control) => {
        if (!control) return;

        control.addEventListener('change', () => {
            setSalesReportRangeActive('custom');
            loadSalesReport();
        });
    });

    salesReportRangeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            applySalesReportRange(button.dataset.salesRange || 'today');
        });
    });

    [purchaseReportStartDate, purchaseReportEndDate].forEach((control) => {
        if (!control) return;

        control.addEventListener('change', () => {
            setPurchaseReportRangeActive('custom');
            loadPurchaseReport();
        });
    });

    purchaseReportRangeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            applyPurchaseReportRange(button.dataset.purchaseRange || 'today');
        });
    });

    if (returnReportSearch) {
        returnReportSearch.addEventListener('input', () => {
            returnReportCurrentPage = 1;
            loadReturnReport();
        });
    }

    [returnReportStartDate, returnReportEndDate].forEach((control) => {
        if (!control) return;

        control.addEventListener('change', () => {
            setReturnReportRangeActive('custom');
            loadReturnReport();
        });
    });

    returnReportRangeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            applyReturnReportRange(button.dataset.returnRange || 'today');
        });
    });

    if (productsPrevPage) {
        productsPrevPage.addEventListener('click', () => {
            productsCurrentPage = Math.max(1, productsCurrentPage - 1);
            renderProducts();
        });
    }

    if (productsNextPage) {
        productsNextPage.addEventListener('click', () => {
            const totalPages = Math.max(1, Math.ceil(filteredProducts().length / productsPerPage));
            productsCurrentPage = Math.min(totalPages, productsCurrentPage + 1);
            renderProducts();
        });
    }

    if (criticalPrevPage) {
        criticalPrevPage.addEventListener('click', () => {
            criticalCurrentPage = Math.max(1, criticalCurrentPage - 1);
            renderCriticalStock();
        });
    }

    if (criticalNextPage) {
        criticalNextPage.addEventListener('click', () => {
            const totalPages = Math.max(1, Math.ceil(criticalProducts().length / criticalPerPage));
            criticalCurrentPage = Math.min(totalPages, criticalCurrentPage + 1);
            renderCriticalStock();
        });
    }

    if (salesReportPrevPage) {
        salesReportPrevPage.addEventListener('click', () => {
            salesReportCurrentPage = Math.max(1, salesReportCurrentPage - 1);
            renderSalesReport();
        });
    }

    if (salesReportNextPage) {
        salesReportNextPage.addEventListener('click', () => {
            const totalPages = Math.max(1, Math.ceil(salesReportRows.length / salesReportPerPage));
            salesReportCurrentPage = Math.min(totalPages, salesReportCurrentPage + 1);
            renderSalesReport();
        });
    }

    if (purchaseReportPrevPage) {
        purchaseReportPrevPage.addEventListener('click', () => {
            purchaseReportCurrentPage = Math.max(1, purchaseReportCurrentPage - 1);
            renderPurchaseReport();
        });
    }

    if (purchaseReportNextPage) {
        purchaseReportNextPage.addEventListener('click', () => {
            const totalPages = Math.max(1, Math.ceil(purchaseReportRows.length / purchaseReportPerPage));
            purchaseReportCurrentPage = Math.min(totalPages, purchaseReportCurrentPage + 1);
            renderPurchaseReport();
        });
    }

    if (returnReportPrevPage) {
        returnReportPrevPage.addEventListener('click', () => {
            returnReportCurrentPage = Math.max(1, returnReportCurrentPage - 1);
            renderReturnReport();
        });
    }

    if (returnReportNextPage) {
        returnReportNextPage.addEventListener('click', () => {
            const totalPages = Math.max(1, Math.ceil(returnReportRows.length / returnReportPerPage));
            returnReportCurrentPage = Math.min(totalPages, returnReportCurrentPage + 1);
            renderReturnReport();
        });
    }

    [expenseCategoryFilter].forEach((input) => input?.addEventListener('change', () => {
        expenseCurrentPage = 1;
        loadExpenses();
    }));
    expenseSearch?.addEventListener('input', () => {
        clearTimeout(expenseSearchTimer);
        expenseSearchTimer = window.setTimeout(() => {
            expenseCurrentPage = 1;
            loadExpenses();
        }, 250);
    });
    document.getElementById('openAdminExpenseModal')?.addEventListener('click', openAdminExpenseForm);
    document.getElementById('closeAdminExpenseModal')?.addEventListener('click', () => closeModals(true));
    document.getElementById('cancelAdminExpenseModal')?.addEventListener('click', () => closeModals(true));

    adminExpenseForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (saveAdminExpenseBtn) saveAdminExpenseBtn.disabled = true;
        if (adminExpenseFeedback) {
            adminExpenseFeedback.textContent = '';
            adminExpenseFeedback.className = 'form-feedback';
        }
        try {
            const payload = {
                expense_date: document.getElementById('adminExpenseDate')?.value,
                category: document.getElementById('adminExpenseCategory')?.value,
                description: document.getElementById('adminExpenseDescription')?.value.trim(),
                amount: document.getElementById('adminExpenseAmount')?.value,
            };
            const response = await fetch('api/expenses/create.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to record expense.');
            closeModals(true);
            expenseCurrentPage = 1;
            await loadExpenses();
            showAdminToast(result.message, 'success');
        } catch (error) {
            if (adminExpenseFeedback) {
                adminExpenseFeedback.textContent = error.message || 'Unable to record expense.';
                adminExpenseFeedback.className = 'form-feedback error';
            }
        } finally {
            if (saveAdminExpenseBtn) saveAdminExpenseBtn.disabled = false;
        }
    });

    expenseTableBody?.addEventListener('click', async (event) => {
        const menuButton = event.target.closest('[data-expense-menu]');
        if (menuButton) {
            event.stopPropagation();
            const menu = expenseTableBody.querySelector(`[data-expense-menu-panel="${menuButton.dataset.expenseMenu}"]`);
            const shouldOpen = !menu?.classList.contains('active');
            closeExpenseActionMenus();
            if (menu && shouldOpen) {
                menu.classList.add('active');
                menuButton.setAttribute('aria-expanded', 'true');
            }
            return;
        }
        const button = event.target.closest('[data-delete-expense]');
        if (!button) return;
        closeExpenseActionMenus();
        const expense = expenseRows.find((row) => String(row.id) === String(button.dataset.deleteExpense));
        const confirmed = await showAccountConfirmDialog({
            title: 'Delete expense?',
            message: `${expense?.description || 'This expense'} will be permanently deleted. The action will remain in Activity Log.`,
            confirmText: 'Delete',
            variant: 'danger',
        });
        if (!confirmed) return;
        try {
            const response = await fetch('api/expenses/delete.php', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: Number(button.dataset.deleteExpense) }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to delete expense.');
            await loadExpenses();
            showAdminToast(result.message, 'success');
        } catch (error) {
            showAdminToast(error.message || 'Unable to delete expense.', 'error');
        }
    });
    document.addEventListener('click', closeExpenseActionMenus);

    if (productsTableBody) {
        productsTableBody.addEventListener('click', async (event) => {
            const menuButton = event.target.closest('[data-product-menu]');
            if (menuButton) {
                event.stopPropagation();
                const menu = productsTableBody.querySelector(`[data-product-menu-panel="${menuButton.dataset.productMenu}"]`);
                const wasOpen = menu?.classList.contains('active');
                closeProductActionMenus();
                if (menu && !wasOpen) {
                    menu.classList.add('active');
                    positionProductActionMenu(menu);
                }
                return;
            }

            const actionButton = event.target.closest('[data-product-action]');
            if (actionButton) {
                event.stopPropagation();
                const product = productsCache.find((item) => String(item.id) === String(actionButton.dataset.productId));
                closeProductActionMenus();

                if (actionButton.dataset.productAction === 'edit') {
                    openEditItemModal(product);
                    return;
                }

                if (['archive', 'delete'].includes(actionButton.dataset.productAction)) {
                    await setProductStatus(product, actionButton.dataset.productAction);
                }
                return;
            }

            const row = event.target.closest('[data-product-row]');
            if (row) {
                const product = productsCache.find((item) => String(item.id) === String(row.dataset.productRow));
                closeProductActionMenus();
                openEditItemModal(product);
            }
        });
    }

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.products-actions-cell')) {
            closeProductActionMenus();
            closeSupplierActionMenus();
        }
    });




    const printReportArea = (printArea, title = 'FORGECAST Report') => {
        if (!printArea || !printArea.innerHTML.trim()) {
            showAdminToast('No report data to print.', 'error');
            return;
        }

        const frame = document.createElement('iframe');
        frame.setAttribute('title', title);
        frame.style.position = 'fixed';
        frame.style.right = '0';
        frame.style.bottom = '0';
        frame.style.width = '0';
        frame.style.height = '0';
        frame.style.border = '0';
        document.body.appendChild(frame);

        const documentRef = frame.contentWindow?.document;
        if (!documentRef) {
            frame.remove();
            showAdminToast('Unable to prepare print view.', 'error');
            return;
        }

        documentRef.open();
        documentRef.write(`
            <!doctype html>
            <html>
            <head>
                <meta charset="utf-8">
                <title></title>
                <style>
                    @page { size: A4 portrait; margin: 8mm; }
                    * { box-sizing: border-box; }
                    body {
                        margin: 0;
                        background: #ffffff;
                        color: #111827;
                        font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
                    }
                    .sales-report-print-header {
                        display: flex;
                        align-items: flex-start;
                        justify-content: space-between;
                        gap: 24px;
                        padding-bottom: 10px;
                        border-bottom: 2px solid #111827;
                    }
                    .sales-report-print-brand {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                    }
                    .sales-report-print-brand img {
                        width: 38px;
                        height: 38px;
                        border-radius: 50%;
                        object-fit: contain;
                    }
                    .sales-report-print-brand strong {
                        display: block;
                        font-size: 18px;
                        letter-spacing: 0.08em;
                    }
                    .sales-report-print-brand span,
                    .sales-report-print-meta span {
                        display: block;
                        color: #4b5563;
                        font-size: 11px;
                    }
                    .sales-report-print-meta {
                        display: grid;
                        gap: 3px;
                        text-align: right;
                    }
                    .sales-report-print-summary {
                        display: grid;
                        grid-template-columns: repeat(4, 1fr);
                        gap: 6px;
                        margin: 10px 0;
                    }
                    .sales-report-print-summary div {
                        padding: 7px 8px;
                        border: 1px solid #d1d5db;
                    }
                    .sales-report-print-summary span {
                        display: block;
                        color: #64748b;
                        font-size: 9px;
                        text-transform: uppercase;
                        letter-spacing: 0.08em;
                    }
                    .sales-report-print-summary strong {
                        display: block;
                        margin-top: 3px;
                        font-size: 12px;
                    }
                    .sales-report-print-table {
                        width: 100%;
                        border-collapse: collapse;
                        font-size: 9px;
                    }
                    .sales-report-print-table th,
                    .sales-report-print-table td {
                        padding: 5px 6px;
                        border: 1px solid #d1d5db;
                        text-align: left;
                        vertical-align: top;
                    }
                    .sales-report-print-table th {
                        background: #f1f5f9;
                        color: #111827;
                        font-size: 8px;
                        text-transform: uppercase;
                        letter-spacing: 0.05em;
                    }
                    tr { break-inside: avoid; page-break-inside: avoid; }
                </style>
            </head>
            <body>${printArea.innerHTML}</body>
            </html>
        `);
        documentRef.close();

        let didPrint = false;
        const runPrint = () => {
            if (didPrint) return;
            didPrint = true;
            frame.contentWindow?.focus();
            frame.contentWindow?.print();
            window.setTimeout(() => frame.remove(), 1000);
        };

        frame.onload = runPrint;
        window.setTimeout(runPrint, 250);
    };

    if (printSalesReportBtn) {
        printSalesReportBtn.addEventListener('click', () => {
            printReportArea(salesReportPrintArea, 'FORGECAST Sales Report');
        });
    }

    if (exportSalesReportBtn) {
        exportSalesReportBtn.addEventListener('click', exportSalesReportToExcel);
    }

    if (printPurchaseReportBtn) {
        printPurchaseReportBtn.addEventListener('click', () => {
            printReportArea(purchaseReportPrintArea, 'FORGECAST Purchase Report');
        });
    }

    if (exportPurchaseReportBtn) {
        exportPurchaseReportBtn.addEventListener('click', exportPurchaseReportToCsv);
    }

    if (printReturnReportBtn) {
        printReturnReportBtn.addEventListener('click', () => {
            printReportArea(returnReportPrintArea, 'FORGECAST Return Report');
        });
    }

    if (exportReturnReportBtn) {
        exportReturnReportBtn.addEventListener('click', exportReturnReportToCsv);
    }

    window.addEventListener('afterprint', () => {
        document.body.classList.remove('printing-sales-report');
        document.body.classList.remove('printing-purchase-report');
        document.body.classList.remove('printing-return-report');
    });

    const syncAccountsStatusFilter = () => {
        const labels = {
            all: 'All statuses',
            active: 'Active',
            archived: 'Archived',
        };
        const label = labels[accountsCurrentView] || 'Active';

        if (accountsStatusLabel) {
            accountsStatusLabel.textContent = label;
        }

        accountsViewOptions.forEach((option) => {
            option.classList.toggle('active', (option.dataset.accountsView || 'active') === accountsCurrentView);
        });
    };

    accountsStatusFilterBtn?.addEventListener('click', (event) => {
        event.stopPropagation();
        accountsStatusMenu?.classList.toggle('active');
    });

    accountsViewOptions.forEach((option) => {
        option.addEventListener('click', () => {
            const view = option.dataset.accountsView || 'active';

            if (view === accountsCurrentView) {
                accountsStatusMenu?.classList.remove('active');
                return;
            }

            accountsCurrentView = view;
            accountsCurrentPage = 1;
            accountsSearch.value = '';
            accountsStatusMenu?.classList.remove('active');
            syncAccountsStatusFilter();
            loadAccounts();
        });
    });

    syncAccountsStatusFilter();

    [accountsSearch].forEach((control) => {
        if (!control) return;

        control.addEventListener('input', () => {
            accountsCurrentPage = 1;
            renderAccounts();
        });
        control.addEventListener('change', () => {
            accountsCurrentPage = 1;
            renderAccounts();
        });
    });


    if (accountsPrevPage) {
        accountsPrevPage.addEventListener('click', () => {
            accountsCurrentPage = Math.max(1, accountsCurrentPage - 1);
            renderAccounts();
        });
    }

    if (accountsNextPage) {
        accountsNextPage.addEventListener('click', () => {
            const totalPages = Math.max(1, Math.ceil(filteredAccounts().length / accountsPerPage));
            accountsCurrentPage = Math.min(totalPages, accountsCurrentPage + 1);
            renderAccounts();
        });
    }



    if (criticalTableBody) {
        criticalTableBody.addEventListener('click', async (event) => {
            const restockButton = event.target.closest('[data-restock-product-id]');
            if (!restockButton) return;

            const product = productsCache.find((item) => String(item.id) === String(restockButton.dataset.restockProductId));
            await openRestockModal(product || null);
        });
    }

    if (bulkRestockBtn) {
        bulkRestockBtn.addEventListener('click', () => {
            openBulkRestockModal();
        });
    }

    if (closePurchaseModal) {
        closePurchaseModal.addEventListener('click', closeRestockModal);
    }


    if (closeBulkRestockModal) {
        closeBulkRestockModal.addEventListener('click', closeBulkRestockModalFn);
    }

    if (addBulkRestockRowBtn) {
        addBulkRestockRowBtn.addEventListener('click', () => addBulkRestockRow());
    }

    if (bulkRestockRows) {
        bulkRestockRows.addEventListener('input', (event) => {
            const field = event.target.dataset.bulkField;
            const rowElement = event.target.closest('[data-bulk-row]');
            if (!field || !rowElement) return;

            const row = bulkRestockRowsState.find((item) => String(item.row_id) === String(rowElement.dataset.bulkRow));
            if (!row) return;
            row[field] = event.target.value;
        });

        bulkRestockRows.addEventListener('change', (event) => {
            const field = event.target.dataset.bulkField;
            const rowElement = event.target.closest('[data-bulk-row]');
            if (!field || !rowElement) return;

            const row = bulkRestockRowsState.find((item) => String(item.row_id) === String(rowElement.dataset.bulkRow));
            if (!row) return;
            row[field] = event.target.value;

            if (field === 'item_id') {
                updateBulkRestockRowFromProduct(row);
                renderBulkRestockRows();
            }
        });

        bulkRestockRows.addEventListener('click', (event) => {
            const removeButton = event.target.closest('[data-remove-bulk-row]');
            if (!removeButton) return;
            bulkRestockRowsState = bulkRestockRowsState.filter((row) => String(row.row_id) !== String(removeButton.dataset.removeBulkRow));
            if (!bulkRestockRowsState.length) addBulkRestockRow();
            renderBulkRestockRows();
        });
    }

    if (bulkRestockForm) {
        bulkRestockForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (!saveBulkRestockBtn) return;

            setBulkRestockFeedback();

            const validBulkRows = bulkRestockRowsState.filter((row) => (
                String(row.item_id || '').trim()
                && Number(row.quantity_purchased || 0) > 0
                && Number(row.cost_per_purchase_unit || 0) > 0
                && Number(row.selling_price || 0) > 0
            ));

            if (validBulkRows.length < 2) {
                setBulkRestockFeedback('Bulk restock requires at least 2 product rows. Use the Restock action for one product only.', 'error');
                return;
            }

            saveBulkRestockBtn.disabled = true;
            setIconButtonLabel(saveBulkRestockBtn, 'Saving...');

            const payload = {
                supplier: bulkSupplierInput?.value || '',
                purchase_date: bulkPurchaseDateInput?.value || '',
                invoice_no: bulkInvoiceNoInput?.value || '',
                notes: bulkNotesInput?.value || '',
                items: validBulkRows.map((row) => ({
                    item_id: row.item_id,
                    quantity_purchased: row.quantity_purchased,
                    cost_per_purchase_unit: row.cost_per_purchase_unit,
                    selling_price: row.selling_price,
                })),
            };

            try {
                const response = await fetch('api/purchases/bulk_create.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });
                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Failed to save bulk restock.');
                }

                await loadProducts();
                await loadPurchaseProducts();
                renderCriticalStock();
                closeBulkRestockModalFn();
                void recordAdminActivity('stock', 'UPDATE', 'Saved bulk restock', `${validBulkRows.length} products${payload.invoice_no ? `, Invoice ${payload.invoice_no}` : ''}`);
                showAdminToast(result.message || 'Bulk restock saved successfully.', 'success');
            } catch (error) {
                const message = error.message || 'Failed to save bulk restock.';
                setBulkRestockFeedback(message, 'error');
                showAdminToast(message, 'error');
            } finally {
                saveBulkRestockBtn.disabled = false;
                setIconButtonLabel(saveBulkRestockBtn, 'Save');
            }
        });
    }

    [purchaseProductSelect, purchaseQuantityReceivedInput, purchaseCostReceivedInput, purchaseSellingPriceInput].forEach((input) => {
        if (!input) return;

        input.addEventListener('input', updatePurchasePreview);
        input.addEventListener('change', updatePurchasePreview);
    });

    if (purchaseProductSearch) {
        purchaseProductSearch.addEventListener('input', () => {
            if (!purchaseProductSearch.value.trim()) {
                clearPurchaseProductState();
            } else if (purchaseProductSelect) {
                purchaseProductSelect.value = '';
            }
            renderPurchaseProductOptions();
            updatePurchasePreview();
        });

        purchaseProductSearch.addEventListener('focus', () => {
            renderPurchaseProductOptions(true);
        });
    }

    if (purchaseProductResults) {
        purchaseProductResults.addEventListener('click', (event) => {
            const option = event.target.closest('[data-purchase-product-id]');
            if (!option) return;

            const product = purchaseItemsCache.find((item) => String(item.id) === String(option.dataset.purchaseProductId));
            selectPurchaseProduct(product);
        });
    }

    if (resetPurchaseBtn) {
        resetPurchaseBtn.addEventListener('click', resetPurchaseForm);
    }

    if (purchaseDateInput && !purchaseDateInput.value) {
        purchaseDateInput.valueAsDate = new Date();
    }

    if (purchaseForm) {
        purchaseForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            if (!savePurchaseBtn) return;

            setPurchaseFeedback();

            const stockImpact = getPurchaseStockImpact();
            if (stockImpact) {
                setPurchaseFeedback(`Cannot save because this will exceed the target stock. Edit the product target stock first if this quantity is correct.`, 'error');
                return;
            }

            savePurchaseBtn.disabled = true;
            setIconButtonLabel(savePurchaseBtn, 'Saving...');

            const payload = {
                item_id: purchaseProductSelect?.value || '',
                supplier: purchaseSupplierInput?.value || '',
                purchase_date: purchaseDateInput?.value || '',
                reference_no: purchaseReferenceNoInput?.value || '',
                quantity_purchased: purchaseQuantityReceivedInput?.value || '',
                cost_per_purchase_unit: purchaseCostReceivedInput?.value || '',
                selling_price: purchaseSellingPriceInput?.value || '',
                notes: purchaseNotesInput?.value || '',
            };

            try {
                const response = await fetch('api/purchases/create.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });
                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Failed to save purchase.');
                }

                await loadPurchaseProducts();
                await loadProducts();
                renderCriticalStock();
                resetPurchaseForm();
                closeRestockModal();
                void recordAdminActivity('stock', 'UPDATE', 'Restocked product', `${purchaseProductSearch?.value || 'Product'}${payload.invoice_no ? `, Invoice ${payload.invoice_no}` : ''}`);
                showAdminToast(result.message || 'Stock updated successfully.', 'success');
            } catch (error) {
                setPurchaseFeedback(error.message || 'Failed to save purchase.', 'error');
            } finally {
                savePurchaseBtn.disabled = false;
                setIconButtonLabel(savePurchaseBtn, 'Save');
            }
        });
    }

    passwordToggleButtons.forEach((button) => {
        const input = document.getElementById(button.dataset.togglePassword);

        if (!input) {
            return;
        }

        setPasswordToggleIcon(button, input.type === 'text');

        button.addEventListener('click', () => {
            input.type = input.type === 'password' ? 'text' : 'password';
            setPasswordToggleIcon(button, input.type === 'text');
            input.focus();
        });
    });



    const getDirtySettingsForms = () => [storeSettingsForm, receiptSettingsForm, stockSettingsForm, securitySettingsForm]
        .filter((form) => form && form.dataset.initialSettings !== undefined && getSettingsFormSignature(form) !== form.dataset.initialSettings);

    const hasUnsavedSettingsChanges = () => getDirtySettingsForms().length > 0;

    const confirmUnsavedSettingsClose = async () => {
        if (!hasUnsavedSettingsChanges()) return true;

        return showAccountConfirmDialog({
            title: 'Discard settings changes?',
            message: 'You have unsaved settings changes. Switching away will discard them.',
            confirmText: 'Discard',
            variant: 'warning',
        });
    };

    const activateSettingsTab = async (tabName = 'store', options = {}) => {
        if (!options.force && !(await confirmUnsavedSettingsClose())) {
            return false;
        }

        loadAdminSettings();

        settingsTabs.forEach((tab) => {
            tab.classList.toggle('active', tab.dataset.settingsTab === tabName);
        });

        settingsTabPanels.forEach((panel) => {
            panel.classList.toggle('active', panel.dataset.settingsPanel === tabName);
        });

        if (tabName === 'security') {
            await loadAdminProfile();
            renderSignInSecurityProfile();
        }

        return true;
    };
    const defaultAdminSettings = {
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
        lowStockThreshold: 30,
        blockOverstock: true,
        loginLimit: 5,
        cooldownMinutes: 2,
        sessionTimeout: 30,
    };

    const getAdminSettings = () => {
        try {
            return { ...defaultAdminSettings, ...JSON.parse(localStorage.getItem('forgecastAdminSettings') || '{}') };
        } catch (error) {
            return { ...defaultAdminSettings };
        }
    };

    const normalizeActivityValue = (value) => {
        if (value === undefined || value === null) return '';
        if (typeof value === 'boolean') return value ? 'Enabled' : 'Disabled';
        return String(value);
    };

    const changedSettingsValues = (previousSettings, partialSettings) => {
        const oldValues = {};
        const newValues = {};

        Object.entries(partialSettings).forEach(([key, value]) => {
            const oldValue = normalizeActivityValue(previousSettings[key]);
            const newValue = normalizeActivityValue(value);
            if (oldValue !== newValue) {
                oldValues[key] = oldValue || '-';
                newValues[key] = newValue || '-';
            }
        });

        return { oldValues, newValues };
    };

    const changedActivityValues = (previousValues = {}, nextValues = {}) => {
        const oldValues = {};
        const newValues = {};

        Object.entries(nextValues).forEach(([key, value]) => {
            const oldValue = normalizeActivityValue(previousValues[key]);
            const newValue = normalizeActivityValue(value);
            if (oldValue !== newValue) {
                oldValues[key] = oldValue || '-';
                newValues[key] = newValue || '-';
            }
        });

        return { oldValues, newValues };
    };

    const recordAdminActivity = async (category, activityType, action, details = '', oldValue = '', newValue = '') => {
        try {
            const response = await fetch('api/activity/create.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    category,
                    activity_type: activityType,
                    action,
                    details,
                    old_value: oldValue,
                    new_value: newValue,
                }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to save activity log.');
            }
            await renderSettingsActivityLog();
        } catch (error) {
            console.warn('Unable to record activity log.', error);
        }
    };

    const addSettingsActivity = (activity, details = '', oldValue = '', newValue = '') => {
        return recordAdminActivity('settings', 'UPDATE', activity, details, oldValue, newValue);
    };

    const saveAdminSettings = (partialSettings = {}, activity = 'Updated settings', details = '') => {
        const previousSettings = getAdminSettings();
        const nextSettings = { ...previousSettings, ...partialSettings };
        const { oldValues, newValues } = changedSettingsValues(previousSettings, partialSettings);

        localStorage.setItem('forgecastAdminSettings', JSON.stringify(nextSettings));
        void addSettingsActivity(activity, details, JSON.stringify(oldValues), JSON.stringify(newValues));
        showAdminToast('Settings saved successfully.', 'success');
        return nextSettings;
    };

    const getSettingsFormSignature = (form) => {
        if (!form) return '';

        const values = Array.from(form.elements)
            .filter((field) => field.id && !['button', 'submit', 'reset', 'file'].includes(field.type))
            .map((field) => {
                const value = field.type === 'checkbox' ? field.checked : String(field.value || '').trim();
                return `${field.id}:${value}`;
            });

        if (form === storeSettingsForm) {
            values.push(`storeLogo:${form.dataset.storeLogo || ''}`);
        }

        return JSON.stringify(values);
    };

    const setSettingsSaveEnabled = (form) => {
        if (!form) return;

        const saveButton = form.querySelector('button[type="submit"]');
        if (!saveButton) return;

        const hasChanges = getSettingsFormSignature(form) !== (form.dataset.initialSettings || '');
        saveButton.disabled = false;
        saveButton.classList.toggle('is-disabled', !hasChanges);
        saveButton.setAttribute('aria-disabled', String(!hasChanges));
    };

    const markSettingsFormClean = (form) => {
        if (!form) return;

        form.dataset.initialSettings = getSettingsFormSignature(form);
        setSettingsSaveEnabled(form);
    };

    const markAllSettingsFormsClean = () => {
        [storeSettingsForm, receiptSettingsForm, stockSettingsForm, securitySettingsForm].forEach(markSettingsFormClean);
    };


    const formatSettingKey = (key) => {
        const labels = {
            full_name: 'Name',
            contact_number: 'Contact Number',
            email: 'Gmail',
        };
        const normalizedKey = String(key || '');
        if (labels[normalizedKey]) return labels[normalizedKey];

        return normalizedKey
            .replace(/([A-Z])/g, ' $1')
            .replace(/_/g, ' ')
            .replace(/^./, (letter) => letter.toUpperCase())
            .trim();
    };

    const formatLogValue = (value) => {
        if (!value) return '-';

        try {
            const parsed = JSON.parse(value);
            if (parsed && typeof parsed === 'object') {
                return Object.entries(parsed)
                    .map(([key, entry]) => `${formatSettingKey(key)}: ${entry}`)
                    .join('; ');
            }
        } catch (error) {
            // Keep raw text when the value is not JSON.
        }

        return String(value);
    };

    const formatMovementType = (type) => ({
        STOCK_IN: 'Stock In',
        SALE: 'Sale',
        RETURN: 'Return',
        ADJUSTMENT: 'Adjustment',
    }[String(type || '').toUpperCase()] || 'Movement');

    const buildMovementHistoryQuery = () => {
        const params = new URLSearchParams({
            limit: String(movementHistoryLimit),
            page: String(movementHistoryPage),
        });
        const search = movementHistorySearch?.value.trim() || '';
        const type = movementHistoryTypeFilter?.value || '';
        const start = movementHistoryStartDate?.value || '';
        const end = movementHistoryEndDate?.value || '';

        if (search) params.set('search', search);
        if (type) params.set('type', type);
        if (start) params.set('start_date', start);
        if (end) params.set('end_date', end);

        return params.toString();
    };

    const updateMovementHistoryPagination = () => {
        if (movementHistoryPageLabel) movementHistoryPageLabel.textContent = `${movementHistoryPage} of ${movementHistoryTotalPages}`;
        if (movementHistoryPrevBtn) movementHistoryPrevBtn.disabled = movementHistoryPage <= 1;
        if (movementHistoryNextBtn) movementHistoryNextBtn.disabled = movementHistoryPage >= movementHistoryTotalPages;
    };

    const renderMovementHistory = async () => {
        if (!movementHistoryTableBody) return;
        movementHistoryTableBody.innerHTML = '<tr><td colspan="5" class="products-table-empty">Loading movement history...</td></tr>';

        try {
            const response = await fetch(`api/stock_history/list.php?${buildMovementHistoryQuery()}`, { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load movement history.');
            }

            movementHistoryRows = Array.isArray(result.movements) ? result.movements : [];
            movementHistoryTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            movementHistoryPage = Math.min(Math.max(1, Number(result.pagination?.page || movementHistoryPage)), movementHistoryTotalPages);
            updateMovementHistoryPagination();

            if (movementHistoryStatus) {
                const total = Number(result.pagination?.total_records || movementHistoryRows.length || 0);
                movementHistoryStatus.textContent = `${total} movement record(s) found.`;
            }

            if (!movementHistoryRows.length) {
                movementHistoryTableBody.innerHTML = '<tr><td colspan="5" class="products-table-empty">No movement history yet.</td></tr>';
                return;
            }

            movementHistoryTableBody.innerHTML = movementHistoryRows.map((row) => {
                const quantity = Number(row.quantity_change || 0);
                const quantityText = `${quantity > 0 ? '+' : ''}${formatQuantity(quantity)} ${escapeHtml(row.unit || '')}`.trim();
                const type = String(row.movement_type || '').toLowerCase().replace('_', '-');
                const productText = row.product_name || '-';
                return `
                    <tr>
                        <td>${escapeHtml(formatDateTime(row.created_at))}</td>
                        <td class="movement-product-cell" title="${escapeHtml(productText)}"><strong>${escapeHtml(row.product_name || '-')}</strong></td>
                        <td><span class="movement-type movement-type-${escapeHtml(type)}">${escapeHtml(formatMovementType(row.movement_type))}</span></td>
                        <td class="movement-qty ${quantity < 0 ? 'is-out' : 'is-in'}">${quantityText}</td>
                        <td>${escapeHtml(row.user_name || 'System')}</td>
                    </tr>
                `;
            }).join('');
        } catch (error) {
            console.error(error);
            movementHistoryTableBody.innerHTML = '<tr><td colspan="5" class="products-table-empty">Unable to load movement history.</td></tr>';
            updateMovementHistoryPagination();
        }
    };

    const loadMovementHistory = () => renderMovementHistory();

    const switchStockTab = (tab = 'records') => {
        const targetTab = tab === 'history' ? 'history' : 'records';
        stockTabButtons.forEach((button) => {
            button.classList.toggle('active', button.dataset.stockTab === targetTab);
        });

        if (stockRecordsTabPanel) {
            stockRecordsTabPanel.classList.toggle('active', targetTab === 'records');
        }

        if (movementHistoryPanel) {
            movementHistoryPanel.classList.toggle('active', targetTab === 'history');
        }

        if (targetTab === 'history') {
            loadMovementHistory();
        }
    };

    const formatActivityModule = (category) => {
        const modules = {
            settings: 'Settings',
            products: 'Products',
            stock: 'Stock',
            suppliers: 'Suppliers',
            accounts: 'User Accounts',
            reports: 'Reports',
            auth: 'Login',
            system: 'System',
        };
        return modules[String(category || '').toLowerCase()] || formatSettingKey(category || 'System');
    };

    const compactValue = (value) => {
        const text = String(value ?? '-').trim();
        return text.length > 36 ? `${text.slice(0, 33)}...` : text;
    };

    const buildActivityDetails = (log) => {
        const details = String(log.details || '').trim();
        let oldValues = null;
        let newValues = null;

        try {
            oldValues = log.old_value ? JSON.parse(log.old_value) : null;
            newValues = log.new_value ? JSON.parse(log.new_value) : null;
        } catch (error) {
            const oldText = formatLogValue(log.old_value);
            const newText = formatLogValue(log.new_value);
            if (oldText !== '-' || newText !== '-') {
                return `\"${compactValue(oldText)}\" to \"${compactValue(newText)}\"`;
            }
            return details || '-';
        }

        if (oldValues && newValues && typeof oldValues === 'object' && typeof newValues === 'object') {
            const firstChange = Object.keys(newValues).find((key) => String(oldValues[key] ?? '') !== String(newValues[key] ?? ''));
            if (firstChange) {
                return `${formatSettingKey(firstChange)}: \"${compactValue(oldValues[firstChange])}\" to \"${compactValue(newValues[firstChange])}\"`;
            }
        }

        return details || '-';
    };

    const buildActivityLogQuery = (limit = activityLogLimit, page = activityLogPage) => {
        const params = new URLSearchParams({
            limit: String(limit),
            page: String(page),
        });

        const search = activityLogSearch?.value.trim() || '';
        const type = activityLogTypeFilter?.value || '';
        const start = activityLogStartDate?.value || '';
        const end = activityLogEndDate?.value || '';

        if (search) params.set('search', search);
        if (type) params.set('activity_type', type);
        if (start) params.set('date_from', start);
        if (end) params.set('date_to', end);

        return params.toString();
    };

    const updateActivityLogPagination = () => {
        if (activityLogPageLabel) activityLogPageLabel.textContent = `${activityLogPage} of ${activityLogTotalPages}`;
        if (activityLogPrevBtn) activityLogPrevBtn.disabled = activityLogPage <= 1;
        if (activityLogNextBtn) activityLogNextBtn.disabled = activityLogPage >= activityLogTotalPages;
    };

    const renderSettingsActivityLog = async () => {
        const body = document.getElementById('settingsActivityBody');
        if (!body) return;

        body.innerHTML = '<tr><td colspan="7" class="products-table-empty">Loading activity logs...</td></tr>';

        try {
            const response = await fetch(`api/activity/list.php?${buildActivityLogQuery()}`, { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load activity logs.');
            }

            activityLogRows = Array.isArray(result.logs) ? result.logs : [];
            activityLogTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            activityLogPage = Math.min(Math.max(1, Number(result.pagination?.page || activityLogPage)), activityLogTotalPages);
            updateActivityLogPagination();

            if (!activityLogRows.length) {
                body.innerHTML = '<tr><td colspan="7" class="products-table-empty">No activity logs yet.</td></tr>';
                return;
            }

            body.innerHTML = activityLogRows.map((log) => {
                const device = log.user_agent || '';
                const details = buildActivityDetails(log);
                return `
                    <tr>
                        <td>${escapeHtml(formatDateTime(log.created_at))}</td>
                        <td>${escapeHtml(log.user_name || 'Admin')}</td>
                        <td class="activity-log-muted">${escapeHtml(log.user_role || '-')}</td>
                        <td><span class="activity-type-badge activity-type-${escapeHtml(String(log.activity_type || 'UPDATE').toLowerCase().replace('_', '-'))}">${escapeHtml(log.activity_type || 'UPDATE')}</span></td>
                        <td class="activity-log-muted">${escapeHtml(formatActivityModule(log.category))}</td>
                        <td class="activity-log-muted activity-log-details" title="${escapeHtml(details)}">${escapeHtml(details)}</td>
                        <td class="activity-log-muted" title="${escapeHtml(device)}">${escapeHtml(log.ip_address || '-')}</td>
                    </tr>
                `;
            }).join('');
        } catch (error) {
            console.error(error);
            body.innerHTML = '<tr><td colspan="7" class="products-table-empty">Unable to load activity logs.</td></tr>';
            updateActivityLogPagination();
        }
    };

    const exportActivityLogToCsv = async () => {
        const response = await fetch(`api/activity/list.php?${buildActivityLogQuery(100, 1)}`, { cache: 'no-store' });
        const result = await response.json();
        const rows = Array.isArray(result.logs) ? result.logs : [];

        if (!response.ok || !result.success || !rows.length) {
            showAdminToast('No activity logs to export.', 'error');
            return;
        }

        const lines = [
            ['FORGECAST Activity Log'],
            [`Generated: ${formatDateTime(new Date().toISOString())}`],
            [],
            ['Timestamp', 'User', 'Role', 'Action Type', 'Module', 'Details', 'IP Address', 'Device'],
            ...rows.map((log) => [
                formatDateTime(log.created_at),
                log.user_name || 'Admin',
                log.user_role || '',
                log.activity_type || '',
                formatActivityModule(log.category),
                `${log.action || 'Updated system'} - ${buildActivityDetails(log)}`,
                log.ip_address || '',
                log.user_agent || '',
            ]),
        ];

        const csv = lines.map((row) => row.map(csvCell).join(',')).join('\r\n');
        const blob = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `FORGECAST_Activity_Log_${todayInputValue()}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    };


    const setStoreLogoPreview = (logoData = '') => {
        const preview = document.getElementById('settingsStoreLogoPreview');
        const image = document.getElementById('settingsStoreLogoImg');
        const removeButton = document.getElementById('removeStoreLogoBtn');

        if (!preview || !image) return;

        if (logoData) {
            image.src = logoData;
            image.hidden = false;
            preview.classList.add('has-logo');
            if (removeButton) removeButton.hidden = false;
        } else {
            image.removeAttribute('src');
            image.hidden = true;
            preview.classList.remove('has-logo');
            if (removeButton) removeButton.hidden = true;
        }
    };
    const loadAdminSettings = () => {
        const settings = getAdminSettings();
        const setValue = (id, value) => {
            const field = document.getElementById(id);
            if (field) field.value = value ?? '';
        };
        const setChecked = (id, value) => {
            const field = document.getElementById(id);
            if (field) field.checked = Boolean(value);
        };

        setValue('settingsStoreName', settings.storeName);
        setValue('settingsStoreContact', settings.storeContact);
        setValue('settingsStoreEmail', settings.storeEmail);
        setValue('settingsStoreAddress', settings.storeAddress);
        if (storeSettingsForm) storeSettingsForm.dataset.storeLogo = settings.storeLogo || '';
        setStoreLogoPreview(settings.storeLogo || '');
        setValue('settingsReceiptPaperSize', settings.receiptPaperSize);
        setValue('settingsReceiptFooter', settings.receiptFooter);
        setChecked('settingsShowStoreLogo', settings.showStoreLogo);
        setChecked('settingsShowCashierName', settings.showCashierName);
        setChecked('settingsShowReceiptDateTime', settings.showReceiptDateTime);
        setChecked('settingsShowStoreContact', settings.showStoreContact);
        setChecked('settingsShowStoreAddress', settings.showStoreAddress);
        setValue('settingsLowStockThreshold', settings.lowStockThreshold);
        setChecked('settingsBlockOverstock', settings.blockOverstock);
        setValue('settingsLoginLimit', settings.loginLimit);
        setValue('settingsCooldownMinutes', settings.cooldownMinutes);
        setValue('settingsSessionTimeout', settings.sessionTimeout);
        markAllSettingsFormsClean();
    };
    dashboardPanel?.addEventListener('click', (event) => {
        const actionButton = event.target.closest('[data-dashboard-action]');
        if (!actionButton) return;

        const action = actionButton.dataset.dashboardAction;
        const sectionMap = {
            stock: 'critical-item',
            suppliers: 'suppliers',
            accounts: 'accounts',
            'sales-reports': 'sales-reports',
        };

        if (action === 'add-product') {
            document.querySelector('.menu-item[data-section="products"]')?.click();
            window.setTimeout(() => openAddProductModal?.click(), 180);
            return;
        }

        if (action === 'bulk-purchase') {
            document.querySelector('.menu-item[data-section="critical-item"]')?.click();
            window.setTimeout(() => bulkRestockBtn?.click(), 180);
            return;
        }

        const section = sectionMap[action];
        if (section) {
            document.querySelector(`.menu-item[data-section="${section}"]`)?.click();
        }
    });

    menuItems.forEach((item) => {
        item.addEventListener('click', async (event) => {
            event.preventDefault();

            const isDashboard = item.dataset.section === 'dashboard';
            const isProducts = item.dataset.section === 'products';
            const isAccounts = item.dataset.section === 'accounts';
            const isSuppliers = item.dataset.section === 'suppliers';
            const isPurchase = item.dataset.section === 'purchase';
            const isCriticalStock = item.dataset.section === 'critical-item';
            const isSalesReports = item.dataset.section === 'sales-reports';
            const isPurchaseReports = item.dataset.section === 'purchase-reports';
            const isReturnReports = item.dataset.section === 'return-reports';
            const isExpenses = item.dataset.section === 'expenses';
            const isSettings = item.dataset.section === 'settings';
            const isMovementHistory = item.dataset.section === 'movement-history';
            const isInventoryOptions = item.dataset.section === 'inventory-categories' || item.dataset.section === 'inventory-units';
            const inventoryOptionType = item.dataset.inventoryOptionType || (item.dataset.section === 'inventory-units' ? 'unit' : 'category');

            if ((hasUnsavedModalDraft() && !(await confirmUnsavedModalClose())) || (hasUnsavedSettingsChanges() && !(await confirmUnsavedSettingsClose()))) {
                return;
            }

            if (isInventoryOptions) {
                activeInventoryOptionsTab = inventoryOptionType;
                const searchInput = getInventoryOptionSearch(inventoryOptionType);
                if (searchInput) searchInput.value = '';
            }

            menuItems.forEach((link) => link.classList.remove('active'));
            item.classList.add('active');
            if (contentHeaderTitle) contentHeaderTitle.textContent = item.dataset.title || 'Dashboard';
            if (contentHeaderLabel) {
                const sectionLabel = isDashboard ? 'Analytics'
                    : (isSalesReports || isPurchaseReports || isReturnReports ? 'Reports'
                    : (isExpenses ? 'Others' : (isAccounts || isSettings ? 'System' : 'Inventory')));
                contentHeaderLabel.textContent = sectionLabel;
            }
            document.body.classList.toggle('products-page-active', isProducts);
            document.body.classList.toggle('stock-monitoring-page-active', isCriticalStock);
            document.body.classList.toggle('reports-page-active', isSalesReports || isPurchaseReports || isReturnReports);
            document.body.classList.toggle('expenses-page-active', isExpenses);
            document.body.classList.toggle('accounts-page-active', isAccounts);
            document.body.classList.toggle('suppliers-page-active', isSuppliers);
            document.body.classList.toggle('purchase-page-active', isPurchase);
            document.body.classList.toggle('settings-page-active', isSettings);
            document.body.classList.toggle('inventory-options-page-active', isInventoryOptions);
            closeModals(true);
            hideContentPanels();

            if (isDashboard && dashboardPanel) {
                dashboardPanel.classList.add('active');
                if (!productsCache.length) {
                    await loadProducts();
                } else {
                    loadDashboard();
                }
            }

            if (isProducts && productsPanel) {
                productsPanel.classList.add('active');
                loadProducts();
            }

            if (isPurchase && purchasePanel) {
                purchasePanel.classList.add('active');
                loadPurchaseProducts();
            }

            if (isCriticalStock && criticalStockPanel) {
                criticalStockPanel.classList.add('active');
                switchStockTab('records');
                loadProducts();
            }

            if (isAccounts) {
                if (accountsPanel) {
                    accountsPanel.classList.add('active');
                }

                loadAccounts();
            }

            if (isMovementHistory && movementHistoryPanel) {
                movementHistoryPanel.classList.add('active');
                loadMovementHistory();
            }

            if (isSuppliers) {
                if (suppliersPanel) {
                    suppliersPanel.classList.add('active');
                }

                loadSuppliers();
            }

            if (isInventoryOptions) {
                const panel = getInventoryOptionPanel(inventoryOptionType);
                if (panel) {
                    playContentPanelTransition(panel);
                    renderInventoryOptions(inventoryOptionType);
                    await loadInventoryOptions({ skipRender: true });
                    renderInventoryOptions(inventoryOptionType);
                }
            }

            if (isSalesReports && salesReportsPanel) {
                salesReportsPanel.classList.add('active');
                loadSalesReport();
            }

            if (isPurchaseReports && purchaseReportsPanel) {
                purchaseReportsPanel.classList.add('active');
                loadPurchaseReport();
            }

            if (isReturnReports && returnReportsPanel) {
                returnReportsPanel.classList.add('active');
                loadReturnReport();
            }

            if (isExpenses && expensesPanel) {
                expensesPanel.classList.add('active');
                expenseCurrentPage = 1;
                loadExpenses();
            }

            if (isSettings && settingsPanel) {
                settingsPanel.classList.add('active');
                await activateSettingsTab('store', { force: true });
            }
        });
    });



    if (openSupplierModal) {
        openSupplierModal.addEventListener('click', () => openSupplierForm());
    }

    if (closeSupplierModal) {
        closeSupplierModal.addEventListener('click', () => {
            supplierModal?.classList.remove('active', 'supplier-shortcut-mode');
            supplierShortcutTarget = null;
            resetSupplierForm();
        });
    }

    if (closeSupplierDetailsModal) {
        closeSupplierDetailsModal.addEventListener('click', () => closeModals(true));
    }

    if (suppliersSearch) {
        suppliersSearch.addEventListener('input', renderSuppliers);
    }

    inventoryOptionsTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            switchInventoryOptionsTab(tab.dataset.inventoryOptionsTab || 'category');
        });
    });

    Object.entries(inventoryOptionsSearchInputs).forEach(([type, input]) => {
        input?.addEventListener('input', () => {
            activeInventoryOptionsTab = type;
            renderInventoryOptions(type);
        });
    });

    Object.entries(openInventoryOptionModalButtons).forEach(([type, button]) => {
        button?.addEventListener('click', () => {
            activeInventoryOptionsTab = type;
            openInventoryOptionEditor();
        });
    });
    closeInventoryOptionModal?.addEventListener('click', closeInventoryOptionEditor);
    inventoryOptionModal?.addEventListener('click', (event) => {
        if (event.target === inventoryOptionModal) closeInventoryOptionEditor();
    });
    inventoryOptionForm?.addEventListener('submit', saveInventoryOption);

    const closeInventoryOptionActionMenus = () => {
        document.querySelectorAll('.inventory-option-action-menu.active').forEach((menu) => {
            menu.classList.remove('active', 'opens-up');
        });
        document.querySelectorAll('[data-inventory-option-menu].active').forEach((button) => {
            button.classList.remove('active');
        });
    };

    const handleInventoryOptionsTableClick = (type, event) => {
        activeInventoryOptionsTab = type;
        const productsButton = event.target.closest('[data-inventory-option-products]');
        if (productsButton) {
            event.stopPropagation();
            closeInventoryOptionActionMenus();
            const option = (inventoryOptionsCache[type] || [])
                .find((item) => String(item.id) === String(productsButton.dataset.inventoryOptionProducts));
            void openInventoryOptionProducts(option || null);
            return;
        }

        const menuButton = event.target.closest('[data-inventory-option-menu]');
        if (menuButton) {
            event.stopPropagation();
            const actions = menuButton.closest('.inventory-option-actions');
            const menu = actions?.querySelector('.inventory-option-action-menu');
            const wasOpen = menu?.classList.contains('active');
            closeInventoryOptionActionMenus();

            if (menu && !wasOpen) {
                menu.classList.add('active');
                menuButton.classList.add('active');
                requestAnimationFrame(() => {
                    const wrap = menu.closest('.inventory-options-table-wrap');
                    const menuRect = menu.getBoundingClientRect();
                    const wrapRect = wrap?.getBoundingClientRect();
                    if (wrapRect && menuRect.bottom > wrapRect.bottom - 8) {
                        menu.classList.add('opens-up');
                    }
                });
            }
            return;
        }

        const actionButton = event.target.closest('[data-inventory-option-action]');
        if (!actionButton) {
            const row = event.target.closest('[data-inventory-option-id]');
            if (!row || event.target.closest('button, a, input, select, textarea')) return;

            closeInventoryOptionActionMenus();
            const option = (inventoryOptionsCache[type] || [])
                .find((item) => String(item.id) === String(row.dataset.inventoryOptionId));
            if (option) openInventoryOptionEditor(option);
            return;
        }
        event.stopPropagation();
        closeInventoryOptionActionMenus();

        const row = actionButton.closest('[data-inventory-option-id]');
        const option = (inventoryOptionsCache[type] || [])
            .find((item) => String(item.id) === String(row?.dataset.inventoryOptionId));
        if (!option) return;

        if (actionButton.dataset.inventoryOptionAction === 'edit') {
            openInventoryOptionEditor(option);
        }

        if (actionButton.dataset.inventoryOptionAction === 'delete') {
            void deleteInventoryOption(option);
        }
    };

    Object.entries(inventoryOptionsTableBodies).forEach(([type, tableBody]) => {
        tableBody?.addEventListener('click', (event) => handleInventoryOptionsTableClick(type, event));
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.inventory-option-actions')) {
            closeInventoryOptionActionMenus();
        }
    });

    document.querySelectorAll('.inventory-options-table-wrap').forEach((wrap) => {
        wrap.addEventListener('scroll', closeInventoryOptionActionMenus);
    });

    if (suppliersTableBody) {
        suppliersTableBody.addEventListener('click', async (event) => {
            const menuButton = event.target.closest('[data-supplier-menu]');
            if (menuButton) {
                event.stopPropagation();
                const menu = suppliersTableBody.querySelector(`[data-supplier-menu-panel="${menuButton.dataset.supplierMenu}"]`);
                const wasOpen = menu?.classList.contains('active');
                closeSupplierActionMenus();
                if (menu && !wasOpen) {
                    menu.classList.add('active');
                    positionSupplierActionMenu(menu, menuButton);
                }
                return;
            }

            const actionButton = event.target.closest('[data-supplier-action]');
            if (actionButton) {
                event.stopPropagation();
                const supplier = suppliersCache.find((item) => String(item.id) === String(actionButton.dataset.supplierId));
                closeSupplierActionMenus();
                const action = actionButton.dataset.supplierAction;

                if (action === 'edit') {
                    openSupplierForm(supplier || null);
                    return;
                }

                if (['archive', 'delete'].includes(action)) {
                    await setSupplierStatus(supplier, action);
                }
                return;
            }

            const viewButton = event.target.closest('[data-view-supplier]');
            if (viewButton) {
                const supplier = suppliersCache.find((item) => String(item.id) === String(viewButton.dataset.viewSupplier));
                closeSupplierActionMenus();
                openSupplierDetails(supplier || null);
                return;
            }

            const supplierRow = event.target.closest('[data-supplier-row]');
            if (supplierRow && !event.target.closest('button, a, input, select, textarea')) {
                const supplier = suppliersCache.find((item) => String(item.id) === String(supplierRow.dataset.supplierRow));
                closeSupplierActionMenus();
                openSupplierForm(supplier || null);
            }
        });
    }

    if (supplierForm) {
        supplierForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (!saveSupplierBtn) return;
            setSupplierFeedback();
            saveSupplierBtn.disabled = true;
            setIconButtonLabel(saveSupplierBtn, 'Saving...');

            const payload = Object.fromEntries(new FormData(supplierForm).entries());

            try {
                const response = await fetch('api/suppliers/save.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });
                const result = await response.json();
                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Failed to save supplier.');
                }
                await loadSuppliers();
                await loadProducts();
                if (supplierShortcutTarget && payload.name) {
                    supplierShortcutTarget.value = payload.name;
                    supplierShortcutTarget = null;
                }
                if (supplierModal) supplierModal.classList.remove('active', 'supplier-shortcut-mode');
                void recordAdminActivity('suppliers', payload.id ? 'UPDATE' : 'CREATE', payload.id ? 'Updated supplier' : 'Added supplier', payload.name || 'Supplier');
                showAdminToast(result.message || 'Supplier saved successfully.', 'success');
            } catch (error) {
                setSupplierFeedback(error.message || 'Failed to save supplier.', 'error');
            } finally {
                saveSupplierBtn.disabled = false;
                setIconButtonLabel(saveSupplierBtn, 'Save');
            }
        });
    }


    if (itemSupplierInput) {
        itemSupplierInput.addEventListener('change', () => {
            if (itemSupplierInput.value !== '__add_supplier__') return;
            itemSupplierInput.value = '';
            supplierShortcutTarget = itemSupplierInput;
            openSupplierForm(null, { shortcut: true });
        });
    }

    if (openAddProductModal) {
        openAddProductModal.addEventListener('click', async () => {
            await loadSuppliers();
            resetAddItemForm();

            if (addItemModal) {
                addItemModal.classList.add('active');
            }
        });
    }

    if (openEditProductModal && editItemModal) {
        openEditProductModal.addEventListener('click', () => {
            editItemModal.classList.add('active');
        });
    }

    if (editItemForm) {
        editItemForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            if (!saveEditItemBtn) return;

            setEditItemFeedback();
            saveEditItemBtn.disabled = true;
            setIconButtonLabel(saveEditItemBtn, 'Saving...');

            const payload = Object.fromEntries(new FormData(editItemForm).entries());

            try {
                const response = await fetch('api/items/update.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });
                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Failed to update product.');
                }

                await loadProducts();
                await loadPurchaseProducts();
                void recordAdminActivity('products', 'UPDATE', 'Updated product', payload.name || payload.product_code || 'Product');
                setEditItemFeedback(result.message || 'Product updated successfully.', 'success');
                setEditItemInitialValue();

                setTimeout(() => {
                    if (editItemModal) editItemModal.classList.remove('active');
                }, 350);
            } catch (error) {
                setEditItemFeedback(error.message || 'Failed to update product.', 'error');
            } finally {
                saveEditItemBtn.disabled = false;
                setIconButtonLabel(saveEditItemBtn, 'Save');
            }
        });
    }

    if (addItemForm) {
        addItemForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            if (!saveItemBtn || !addItemFeedback) {
                return;
            }

            addItemFeedback.textContent = '';
            addItemFeedback.className = 'form-feedback';
            saveItemBtn.disabled = true;
            setIconButtonLabel(saveItemBtn, 'Saving...');

            const formData = new FormData(addItemForm);
            const payload = Object.fromEntries(formData.entries());
            const soldDifferentUnit = Boolean(soldDifferentUnitInput?.checked);

            payload.selling_unit = soldDifferentUnit ? payload.selling_unit : payload.purchase_unit;
            payload.units_per_purchase = soldDifferentUnit ? payload.units_per_purchase : '1';

            try {
                const response = await fetch('api/items/create.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Failed to save item.');
                }

                const successMessage = result.message || 'Product added successfully.';
                addItemFeedback.textContent = successMessage;
                addItemFeedback.classList.add('success');
                showAdminToast(successMessage, 'success');
                void recordAdminActivity('products', 'CREATE', 'Added product', payload.name || payload.product_code || 'Product');
                await loadProducts();
                resetAddItemForm();
            } catch (error) {
                const errorMessage = error.message || 'Failed to save item.';
                addItemFeedback.textContent = errorMessage;
                addItemFeedback.classList.add('error');
                showAdminToast(errorMessage, 'error');
            } finally {
                saveItemBtn.disabled = false;
                setIconButtonLabel(saveItemBtn, 'Save');
            }
        });
    }


    const resetAccountPassword = async (account) => {
        if (!account?.id) return;

        if (isOwnAccount(account)) {
            showAdminToast('Use Profile or password settings for your own account.', 'error');
            return;
        }

        const accountName = account.full_name || account.username || 'this account';
        const confirmed = await showAccountConfirmDialog({
            title: 'Reset password?',
            message: `${accountName} will get a new temporary password and must set up a new password on next login.`,
            confirmText: 'Reset',
        });

        if (!confirmed) return;

        try {
            const response = await fetch('api/users/reset_account_password.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ id: account.id }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to reset password.');
            }

            showTemporaryPasswordModal(result.temporary_password);
            showAdminToast(result.message || 'Temporary password generated.', 'success');
        } catch (error) {
            const message = error.message || 'Failed to reset password.';
            if (accountsStatus) {
                accountsStatus.textContent = message;
                accountsStatus.className = 'accounts-status error';
            }
            showAdminToast(message, 'error');
        }
    };

    if (cashierAccountForm) {
        cashierAccountForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            if (!saveCashierAccountBtn || !cashierAccountFeedback) {
                return;
            }

            cashierAccountFeedback.textContent = '';
            cashierAccountFeedback.className = 'form-feedback';
            saveCashierAccountBtn.disabled = true;
            const formData = new FormData(cashierAccountForm);
            const payload = Object.fromEntries(formData.entries());
            const isEditMode = payload.mode === 'edit';
            const editedAccount = isEditMode
                ? accountsCache.find((account) => String(account.id) === String(payload.id))
                : null;

            if (editedAccount && isOwnAccount(editedAccount)) {
                payload.role = editedAccount.role || currentAdminUser?.role || 'admin';
            }

            setIconButtonLabel(saveCashierAccountBtn, isEditMode ? 'Saving...' : 'Creating...');

            if (!['admin', 'cashier'].includes(payload.role)) {
                cashierAccountFeedback.textContent = 'Please select a valid role.';
                cashierAccountFeedback.classList.add('error');
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, 'Save');
                return;
            }

            if (/\d/.test(String(payload.full_name || ''))) {
                cashierAccountFeedback.textContent = 'Full name cannot contain numbers.';
                cashierAccountFeedback.classList.add('error');
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, 'Save');
                return;
            }

            if (!String(payload.email || '').toLowerCase().endsWith('@gmail.com')) {
                cashierAccountFeedback.textContent = 'Please enter a valid Gmail address.';
                cashierAccountFeedback.classList.add('error');
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, 'Save');
                return;
            }

            try {
                const endpoint = isEditMode ? 'api/users/update_account.php' : 'api/users/create_cashier.php';
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || (isEditMode ? 'Failed to update account.' : 'Failed to create cashier account.'));
                }

                cashierAccountFeedback.textContent = result.message;
                cashierAccountFeedback.classList.add('success');
                cashierAccountForm.reset();
                setCashierAccountInitialValue();
                closeModals(true);
                if (isEditMode && editedAccount) {
                    const { oldValues, newValues } = changedActivityValues({
                        full_name: editedAccount.full_name || '',
                        role: editedAccount.role || '',
                        email: editedAccount.email || '',
                        contact_number: editedAccount.contact_number || '',
                    }, {
                        full_name: payload.full_name || '',
                        role: payload.role || '',
                        email: payload.email || '',
                        contact_number: payload.contact_number || '',
                    });
                    void recordAdminActivity('accounts', 'UPDATE', 'Updated account', payload.full_name || payload.username || 'Account', JSON.stringify(oldValues), JSON.stringify(newValues));
                } else {
                    void recordAdminActivity('accounts', 'CREATE', 'Added account', payload.full_name || payload.username || 'Account');
                }
                loadAccounts();
                if (!isEditMode && result.temporary_password) {
                    showTemporaryPasswordModal(result.temporary_password);
                }
            } catch (error) {
                cashierAccountFeedback.textContent = error.message || (isEditMode ? 'Failed to update account.' : 'Failed to create cashier account.');
                cashierAccountFeedback.classList.add('error');
            } finally {
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, 'Save');
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            try {
                await fetch('api/auth/logout.php', { method: 'POST' });
            } finally {
                window.location.replace('login.html');
            }
        });
    }

    closeTempPasswordBtn?.addEventListener('click', closeTemporaryPasswordModal);

    copyTempPasswordBtn?.addEventListener('click', async () => {
        const password = generatedTempPassword?.textContent || '';
        if (!password) return;

        try {
            await navigator.clipboard.writeText(password);
            copyTempPasswordBtn.textContent = 'Copied';
            window.setTimeout(() => {
                copyTempPasswordBtn.textContent = 'Copy';
            }, 1200);
        } catch (error) {
            copyTempPasswordBtn.textContent = 'Copy failed';
            window.setTimeout(() => {
                copyTempPasswordBtn.textContent = 'Copy';
            }, 1200);
        }
    });

    if (adminUserMenuBtn) {
        adminUserMenuBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            closeAdminNotificationDropdown();
            toggleAdminUserDropdown();
        });
    }

    adminNotificationBtn?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleAdminNotificationDropdown();
    });

    adminNotificationList?.addEventListener('click', async (event) => {
        const item = event.target.closest('[data-notification-id]');
        if (!item) return;
        const notification = adminNotifications.find((row) => Number(row.id) === Number(item.dataset.notificationId));
        if (!notification) return;

        try {
            await markNotificationRead(notification.id);
        } catch (error) {
            showAdminToast(error.message || 'Unable to update notification.', 'error');
        }
        navigateFromNotification(notification);
    });

    markAllNotificationsRead?.addEventListener('click', async () => {
        if (adminNotificationUnreadCount <= 0) return;
        markAllNotificationsRead.disabled = true;

        try {
            const response = await fetch('api/notifications/read_all.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}',
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to mark notifications as read.');
            }

            adminNotifications.forEach((notification) => {
                notification.is_read = true;
            });
            adminNotificationUnreadCount = 0;
            renderAdminNotifications();
        } catch (error) {
            showAdminToast(error.message || 'Unable to mark notifications as read.', 'error');
            updateNotificationBadge();
        }
    });

    const securityModalFeedback = (id, message = '', type = '') => {
        const feedback = document.getElementById(id);
        if (!feedback) return;
        feedback.textContent = message;
        feedback.className = 'form-feedback';
        if (type) feedback.classList.add(type);
    };

    const openSecurityAccountModal = (modal, form, feedbackId) => {
        form?.reset();
        securityModalFeedback(feedbackId);
        modal?.classList.add('active');
    };

    const postSecurityAccount = async (url, payload) => {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || 'Unable to complete this request.');
        return result;
    };

    const sendSettingsVerificationOtp = async (showModal = true) => {
        if (verifySettingsEmailBtn) verifySettingsEmailBtn.disabled = true;
        try {
            const result = await postSecurityAccount('api/users/send_email_verification.php', {});
            if (showModal) openSecurityAccountModal(settingsVerifyEmailModal, settingsVerifyEmailForm, 'settingsVerifyEmailFeedback');
            const hint = document.getElementById('settingsVerifyEmailHint');
            if (hint) hint.textContent = `Enter the 6-digit OTP sent to ${currentAdminUser?.email || 'your Gmail'}.`;
            securityModalFeedback('settingsVerifyEmailFeedback', result.message, 'success');
        } catch (error) {
            if (showModal) showAdminToast(error.message || 'Failed to send OTP.', 'error');
            else securityModalFeedback('settingsVerifyEmailFeedback', error.message || 'Failed to resend OTP.', 'error');
        } finally {
            if (verifySettingsEmailBtn) verifySettingsEmailBtn.disabled = false;
        }
    };

    const openVerifiedSecurityAction = (action) => {
        if (action === 'email') {
            openSecurityAccountModal(settingsEmailModal, settingsEmailForm, 'settingsEmailFeedback');
            const emailInput = document.getElementById('settingsNewEmail');
            if (emailInput) emailInput.value = currentAdminUser?.email || '';
            return;
        }

        if (action === 'phone') {
            openSecurityAccountModal(settingsPhoneModal, settingsPhoneForm, 'settingsPhoneFeedback');
            const phone = currentAdminUser?.contact_number || '';
            const phoneInput = document.getElementById('settingsNewPhone');
            const title = document.getElementById('settingsPhoneModalTitle');
            const save = document.getElementById('saveSettingsPhoneBtn');
            if (phoneInput) phoneInput.value = phone;
            if (title) title.textContent = phone ? 'Update Phone' : 'Add Phone';
            if (save) save.textContent = phone ? 'Update' : 'Add';
            return;
        }

        openSecurityAccountModal(settingsPasswordModal, settingsPasswordForm, 'settingsPasswordFeedback');
    };

    const requestSecurityConfirmation = (action) => {
        pendingSecurityAction = action;
        verifiedSettingsPassword = '';
        openSecurityAccountModal(settingsSecurityConfirmModal, settingsSecurityConfirmForm, 'settingsSecurityConfirmFeedback');
        window.setTimeout(() => document.getElementById('settingsSecurityConfirmPassword')?.focus(), 80);
    };

    openAdminProfileBtn?.addEventListener('click', openAdminProfileModal);
    updateSettingsEmailBtn?.addEventListener('click', () => requestSecurityConfirmation('email'));
    updateSettingsPhoneBtn?.addEventListener('click', () => requestSecurityConfirmation('phone'));
    updateSettingsPasswordBtn?.addEventListener('click', () => requestSecurityConfirmation('password'));
    verifySettingsEmailBtn?.addEventListener('click', () => sendSettingsVerificationOtp(true));
    document.getElementById('resendSettingsEmailOtpBtn')?.addEventListener('click', () => sendSettingsVerificationOtp(false));
    document.querySelectorAll('[data-close-security-modal]').forEach((button) => button.addEventListener('click', () => closeModals(true)));

    settingsSecurityConfirmForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const submit = settingsSecurityConfirmForm.querySelector('button[type="submit"]');
        const password = document.getElementById('settingsSecurityConfirmPassword')?.value || '';
        if (submit) submit.disabled = true;
        securityModalFeedback('settingsSecurityConfirmFeedback');
        try {
            await postSecurityAccount('api/users/verify_password.php', { current_password: password });
            verifiedSettingsPassword = password;
            const action = pendingSecurityAction;
            pendingSecurityAction = '';
            settingsSecurityConfirmModal?.classList.remove('active');
            openVerifiedSecurityAction(action);
        } catch (error) {
            securityModalFeedback('settingsSecurityConfirmFeedback', error.message, 'error');
        } finally {
            if (submit) submit.disabled = false;
        }
    });

    settingsEmailForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const submit = settingsEmailForm.querySelector('button[type="submit"]');
        if (submit) submit.disabled = true;
        securityModalFeedback('settingsEmailFeedback');
        try {
            const result = await postSecurityAccount('api/users/update_email.php', {
                email: document.getElementById('settingsNewEmail')?.value.trim(),
                current_password: verifiedSettingsPassword,
            });
            closeModals(true);
            await loadAdminProfile();
            showAdminToast(result.message, 'success');
        } catch (error) {
            securityModalFeedback('settingsEmailFeedback', error.message, 'error');
        } finally {
            if (submit) submit.disabled = false;
        }
    });

    settingsPhoneForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const submit = settingsPhoneForm.querySelector('button[type="submit"]');
        if (submit) submit.disabled = true;
        securityModalFeedback('settingsPhoneFeedback');
        try {
            const result = await postSecurityAccount('api/users/update_phone.php', {
                contact_number: document.getElementById('settingsNewPhone')?.value.trim(),
                current_password: verifiedSettingsPassword,
            });
            closeModals(true);
            await loadAdminProfile();
            showAdminToast(result.message, 'success');
        } catch (error) {
            securityModalFeedback('settingsPhoneFeedback', error.message, 'error');
        } finally {
            if (submit) submit.disabled = false;
        }
    });

    settingsVerifyEmailForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const submit = settingsVerifyEmailForm.querySelector('button[type="submit"]');
        if (submit) submit.disabled = true;
        securityModalFeedback('settingsVerifyEmailFeedback');
        try {
            const result = await postSecurityAccount('api/users/verify_email.php', { otp: document.getElementById('settingsEmailOtp')?.value.trim() });
            closeModals(true);
            await loadAdminProfile();
            showAdminToast(result.message, 'success');
        } catch (error) {
            securityModalFeedback('settingsVerifyEmailFeedback', error.message, 'error');
        } finally {
            if (submit) submit.disabled = false;
        }
    });

    settingsPasswordForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const submit = settingsPasswordForm.querySelector('button[type="submit"]');
        if (submit) submit.disabled = true;
        securityModalFeedback('settingsPasswordFeedback');
        try {
            const result = await postSecurityAccount('api/auth/change_password.php', {
                current_password: verifiedSettingsPassword,
                password: document.getElementById('settingsNewPassword')?.value || '',
                confirm_password: document.getElementById('settingsConfirmPassword')?.value || '',
            });
            closeModals(true);
            await loadAdminProfile();
            showAdminToast(result.message, 'success');
        } catch (error) {
            securityModalFeedback('settingsPasswordFeedback', error.message, 'error');
        } finally {
            if (submit) submit.disabled = false;
        }
    });

    toggleAdminThemeBtn?.addEventListener('click', (event) => {
        event.stopPropagation();
        const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
        applyAdminTheme(nextTheme);
    });

    closeAdminProfileModal?.addEventListener('click', () => closeModals(true));
    cancelAdminProfileBtn?.addEventListener('click', () => closeModals(true));

    adminProfileForm?.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!adminProfileNameInput) return;

        const payload = {
            full_name: adminProfileNameInput.value.trim(),
        };

        if (adminProfileFeedback) {
            adminProfileFeedback.textContent = '';
            adminProfileFeedback.className = 'form-feedback';
        }

        try {
            if (saveAdminProfileBtn) {
                saveAdminProfileBtn.disabled = true;
                setIconButtonLabel(saveAdminProfileBtn, 'Saving');
            }

            const response = await fetch('api/users/profile.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to update profile.');
            }

            updateAdminIdentity(result.profile || payload);
            closeModals(true);
            showAdminToast('Profile updated successfully.');
        } catch (error) {
            if (adminProfileFeedback) {
                adminProfileFeedback.textContent = error.message || 'Failed to update profile.';
                adminProfileFeedback.classList.add('error');
            }
        } finally {
            if (saveAdminProfileBtn) {
                saveAdminProfileBtn.disabled = false;
                setIconButtonLabel(saveAdminProfileBtn, 'Save');
            }
        }
    });

    if (closeAddItemModal) {
        closeAddItemModal.addEventListener('click', () => closeModals());
    }

    if (closeEditItemModal) {
        closeEditItemModal.addEventListener('click', () => closeModals());
    }

    if (closeCashierAccountModal) {
        closeCashierAccountModal.addEventListener('click', () => closeModals());
    }

    if (openCashierAccountModal) {
        openCashierAccountModal.addEventListener('click', () => {
            resetCashierAccountForm();

            if (cashierAccountModal) {
                cashierAccountModal.classList.add('active');
            }
        });
    }

    if (cancelAddItemBtn) {
        cancelAddItemBtn.addEventListener('click', async () => {
            if (await closeModals()) {
                resetAddItemForm();
            }
        });
    }

    if (cancelEditItemBtn) {
        cancelEditItemBtn.addEventListener('click', () => closeModals());
    }

    if (cancelCashierAccountBtn) {
        cancelCashierAccountBtn.addEventListener('click', async () => {
            if (await closeModals()) {
                resetCashierAccountForm();
            }
        });
    }

    [addItemModal, editItemModal, cashierAccountModal, supplierModal, supplierDetailsModal, inventoryOptionModal, bulkRestockModal].forEach((modal) => {
        if (!modal) return;

        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModals();
            }
        });
    });

    window.addEventListener('resize', () => {
        closeAccountActionMenus();
        closeAccountStatusMenus();
    });
    accountsTableWrap?.addEventListener('scroll', () => {
        closeAccountActionMenus();
        closeAccountStatusMenus();
    });

    document.addEventListener('click', (event) => {
        const menuButton = event.target.closest('[data-account-menu]');
        const actionButton = event.target.closest('[data-account-action]');
        const supplierMenuButton = event.target.closest('[data-supplier-menu]');
        const statusMenuButton = event.target.closest('[data-account-status-menu]');
        const statusActionButton = event.target.closest('[data-account-status-action]');
        const accountRow = event.target.closest('[data-account-row]');

        if (!event.target.closest('.admin-user-menu')) {
            closeAdminUserDropdown();
        }

        if (!event.target.closest('.admin-notification-menu')) {
            closeAdminNotificationDropdown();
        }

        if (!event.target.closest('.accounts-status-filter')) {
            accountsStatusMenu?.classList.remove('active');
        }

        if (purchaseProductResults && !event.target.closest('#purchaseProductPicker')) {
            purchaseProductResults.classList.remove('active');
        }

        if (!menuButton && !event.target.closest('.account-actions-menu')) {
            closeAccountActionMenus();
        }

        if (!supplierMenuButton && !event.target.closest('.supplier-action-menu')) {
            closeSupplierActionMenus();
        }

        if (!statusMenuButton && !event.target.closest('.account-status-menu-inline')) {
            closeAccountStatusMenus();
        }

        if (menuButton) {
            event.preventDefault();
            const menu = document.querySelector(`[data-account-menu-panel="${menuButton.dataset.accountMenu}"]`);
            const shouldOpen = menu && !menu.classList.contains('active');

            closeAccountActionMenus();

            if (menu && shouldOpen) {
                menu.classList.add('active');
                menuButton.setAttribute('aria-expanded', 'true');

                const buttonRect = menuButton.getBoundingClientRect();
                const menuRect = menu.getBoundingClientRect();
                const viewportPadding = 12;
                const openUp = buttonRect.bottom + menuRect.height + viewportPadding > window.innerHeight;
                const top = openUp
                    ? Math.max(viewportPadding, buttonRect.top - menuRect.height - 8)
                    : Math.min(window.innerHeight - menuRect.height - viewportPadding, buttonRect.bottom + 8);
                const preferredLeft = buttonRect.right - menuRect.width;
                const left = Math.min(
                    window.innerWidth - menuRect.width - viewportPadding,
                    Math.max(viewportPadding, preferredLeft)
                );

                menu.classList.toggle('open-up', openUp);
                menu.style.top = `${top}px`;
                menu.style.left = `${left}px`;
                menu.style.right = 'auto';
            }
        }

        if (statusMenuButton) {
            event.preventDefault();
            const menu = document.querySelector(`[data-account-status-panel="${statusMenuButton.dataset.accountStatusMenu}"]`);
            const shouldOpen = menu && !menu.classList.contains('active');

            closeAccountActionMenus();
            closeAccountStatusMenus();

            if (menu && shouldOpen) {
                menu.classList.add('active');

                const buttonRect = statusMenuButton.getBoundingClientRect();
                const menuRect = menu.getBoundingClientRect();
                const viewportPadding = 12;
                const openUp = buttonRect.bottom + menuRect.height + viewportPadding > window.innerHeight;
                const top = openUp
                    ? Math.max(viewportPadding, buttonRect.top - menuRect.height - 8)
                    : Math.min(window.innerHeight - menuRect.height - viewportPadding, buttonRect.bottom + 8);
                const alignRight = buttonRect.right + menuRect.width > window.innerWidth - viewportPadding;
                const left = alignRight
                    ? Math.max(viewportPadding, buttonRect.right - menuRect.width)
                    : Math.min(
                        window.innerWidth - menuRect.width - viewportPadding,
                        Math.max(viewportPadding, buttonRect.left)
                    );

                menu.classList.toggle('open-up', openUp);
                menu.style.top = `${top}px`;
                menu.style.left = `${left}px`;
                menu.style.right = 'auto';
            }
        }

        if (statusActionButton) {
            event.preventDefault();
            const account = accountsCache.find((item) => String(item.id) === String(statusActionButton.dataset.accountId));
            if (!account) return;

            const action = statusActionButton.dataset.accountStatusAction;
            const nextStatus = action === 'disable' ? 'disabled' : 'active';
            closeAccountStatusMenus();

            if (account.status !== nextStatus) {
                setAccountStatus(account, action);
            }
        }

        if (accountRow && !menuButton && !actionButton && !statusMenuButton && !statusActionButton && !event.target.closest('.account-actions-menu, .account-status-menu-inline')) {
            const account = accountsCache.find((item) => String(item.id) === String(accountRow.dataset.accountRow));

            if (account && account.status !== 'disabled' && account.status !== 'archived') {
                openEditAccountModal(account);
            }
        }

        if (actionButton) {
            const account = accountsCache.find((item) => String(item.id) === String(actionButton.dataset.accountId));
            const action = actionButton.dataset.accountAction;
            closeAccountActionMenus();

            if (action === 'edit') {
                if (account?.status === 'disabled') {
                    if (accountsStatus) {
                        accountsStatus.textContent = 'Disabled accounts cannot be edited. Activate the account first.';
                        accountsStatus.className = 'accounts-status error';
                    }
                    return;
                }

                openEditAccountModal(account);
            }

            if (action === 'reset-password') {
                if (account?.status === 'disabled') {
                    showAdminToast('Activate the account before resetting the password.', 'error');
                    return;
                }

                resetAccountPassword(account);
            }

            if (['disable', 'activate', 'archive', 'restore', 'delete'].includes(action)) {
                setAccountStatus(account, action);
            }
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeAdminNotificationDropdown();
        }
    });



    settingsTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            activateSettingsTab(tab.dataset.settingsTab || 'store');
        });
    });

    document.getElementById('chooseStoreLogoBtn')?.addEventListener('click', () => {
        document.getElementById('settingsStoreLogoInput')?.click();
    });

    document.getElementById('settingsStoreLogoInput')?.addEventListener('change', (event) => {
        const file = event.target.files?.[0];
        if (!file || !storeSettingsForm) return;

        if (!file.type.startsWith('image/')) {
            showAdminToast('Please select a valid image file.', 'error');
            event.target.value = '';
            return;
        }

        if (file.size > 1024 * 1024) {
            showAdminToast('Store logo must be 1MB or smaller.', 'error');
            event.target.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            const logoData = String(reader.result || '');
            storeSettingsForm.dataset.storeLogo = logoData;
            setStoreLogoPreview(logoData);
            setSettingsSaveEnabled(storeSettingsForm);
        };
        reader.readAsDataURL(file);
    });

    document.getElementById('removeStoreLogoBtn')?.addEventListener('click', () => {
        if (storeSettingsForm) storeSettingsForm.dataset.storeLogo = '';
        const input = document.getElementById('settingsStoreLogoInput');
        if (input) input.value = '';
        setStoreLogoPreview('');
        setSettingsSaveEnabled(storeSettingsForm);
    });

    [storeSettingsForm, receiptSettingsForm, stockSettingsForm, securitySettingsForm].forEach((form) => {
        if (!form) return;

        form.addEventListener('input', () => setSettingsSaveEnabled(form));
        form.addEventListener('change', () => setSettingsSaveEnabled(form));
    });

    storeSettingsForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        if (getSettingsFormSignature(storeSettingsForm) === storeSettingsForm.dataset.initialSettings) {
            showAdminToast('No changes to save.', 'info');
            return;
        }

        saveAdminSettings({
            storeName: document.getElementById('settingsStoreName')?.value.trim() || 'FORGECAST Hardware',
            storeContact: document.getElementById('settingsStoreContact')?.value.trim() || '',
            storeEmail: document.getElementById('settingsStoreEmail')?.value.trim() || '',
            storeAddress: document.getElementById('settingsStoreAddress')?.value.trim() || '',
            storeLogo: storeSettingsForm?.dataset.storeLogo || '',
        }, 'Updated store profile settings', 'Store name, contact, email, address, or logo was changed.');
        markSettingsFormClean(storeSettingsForm);
    });

    receiptSettingsForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        if (getSettingsFormSignature(receiptSettingsForm) === receiptSettingsForm.dataset.initialSettings) {
            showAdminToast('No changes to save.', 'info');
            return;
        }

        saveAdminSettings({
            receiptPaperSize: document.getElementById('settingsReceiptPaperSize')?.value || '80mm',
            receiptFooter: document.getElementById('settingsReceiptFooter')?.value.trim() || 'Thank you for your purchase.',
            showStoreLogo: Boolean(document.getElementById('settingsShowStoreLogo')?.checked),
            showCashierName: Boolean(document.getElementById('settingsShowCashierName')?.checked),
            showReceiptDateTime: Boolean(document.getElementById('settingsShowReceiptDateTime')?.checked),
            showStoreContact: Boolean(document.getElementById('settingsShowStoreContact')?.checked),
            showStoreAddress: Boolean(document.getElementById('settingsShowStoreAddress')?.checked),
        }, 'Updated receipt settings', 'Receipt display preferences were changed.');
        markSettingsFormClean(receiptSettingsForm);
    });

    stockSettingsForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        if (getSettingsFormSignature(stockSettingsForm) === stockSettingsForm.dataset.initialSettings) {
            showAdminToast('No changes to save.', 'info');
            return;
        }

        const threshold = Math.min(100, Math.max(1, Number(document.getElementById('settingsLowStockThreshold')?.value || 30)));
        const thresholdInput = document.getElementById('settingsLowStockThreshold');
        if (thresholdInput) thresholdInput.value = threshold;
        saveAdminSettings({
            lowStockThreshold: threshold,
            blockOverstock: Boolean(document.getElementById('settingsBlockOverstock')?.checked),
        }, 'Updated stock settings', 'Stock threshold or overstock rule was changed.');
        markSettingsFormClean(stockSettingsForm);
        renderCriticalStock();
    });

    securitySettingsForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        if (getSettingsFormSignature(securitySettingsForm) === securitySettingsForm.dataset.initialSettings) {
            showAdminToast('No changes to save.', 'info');
            return;
        }

        const loginLimit = Math.min(10, Math.max(1, Number(document.getElementById('settingsLoginLimit')?.value || 5)));
        const cooldownMinutes = Math.min(60, Math.max(1, Number(document.getElementById('settingsCooldownMinutes')?.value || 2)));
        const sessionTimeout = Math.min(480, Math.max(5, Number(document.getElementById('settingsSessionTimeout')?.value || 30)));
        const loginLimitInput = document.getElementById('settingsLoginLimit');
        const cooldownInput = document.getElementById('settingsCooldownMinutes');
        const sessionTimeoutInput = document.getElementById('settingsSessionTimeout');
        if (loginLimitInput) loginLimitInput.value = loginLimit;
        if (cooldownInput) cooldownInput.value = cooldownMinutes;
        if (sessionTimeoutInput) sessionTimeoutInput.value = sessionTimeout;

        saveAdminSettings({
            loginLimit,
            cooldownMinutes,
            sessionTimeout,
        }, 'Updated security settings', 'Login limit, cooldown, or session timeout was changed.');
        markSettingsFormClean(securitySettingsForm);
    });

    stockTabButtons.forEach((button) => {
        button.addEventListener('click', () => {
            switchStockTab(button.dataset.stockTab || 'records');
        });
    });

    [movementHistorySearch, movementHistoryTypeFilter, movementHistoryStartDate, movementHistoryEndDate].forEach((input) => {
        if (!input) return;
        const eventName = input === movementHistorySearch ? 'input' : 'change';
        input.addEventListener(eventName, () => {
            movementHistoryPage = 1;
            void renderMovementHistory();
        });
    });

    movementHistoryPrevBtn?.addEventListener('click', () => {
        if (movementHistoryPage <= 1) return;
        movementHistoryPage -= 1;
        void renderMovementHistory();
    });

    movementHistoryNextBtn?.addEventListener('click', () => {
        if (movementHistoryPage >= movementHistoryTotalPages) return;
        movementHistoryPage += 1;
        void renderMovementHistory();
    });
    [activityLogSearch, activityLogTypeFilter, activityLogStartDate, activityLogEndDate].forEach((input) => {
        if (!input) return;
        const eventName = input === activityLogSearch ? 'input' : 'change';
        input.addEventListener(eventName, () => {
            activityLogPage = 1;
            void renderSettingsActivityLog();
        });
    });

    activityLogPrevBtn?.addEventListener('click', () => {
        if (activityLogPage <= 1) return;
        activityLogPage -= 1;
        void renderSettingsActivityLog();
    });

    activityLogNextBtn?.addEventListener('click', () => {
        if (activityLogPage >= activityLogTotalPages) return;
        activityLogPage += 1;
        void renderSettingsActivityLog();
    });

    exportActivityLogBtn?.addEventListener('click', () => {
        void exportActivityLogToCsv();
    });

    loadAdminSettings();
    void renderSettingsActivityLog();
    loadSuppliers();
    loadInventoryOptions();
    loadProducts();
});
}





























