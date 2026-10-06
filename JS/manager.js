if (!window.ForgecastApp.isFileRedirecting()) {
document.addEventListener('DOMContentLoaded', () => {
    const {
        escapeHtml,
        setIconButtonLabel,
        truncateText,
        formatNotificationTime,
        installDiscardGuard,
    } = window.ForgecastUtils;

    const menuItems = document.querySelectorAll('.menu-item');
    const inventoryMenuToggle = document.getElementById('inventoryMenuToggle');
    const inventorySubmenu = document.getElementById('inventorySubmenu');
    const reportsMenuToggle = document.getElementById('reportsMenuToggle');
    const reportsSubmenu = document.getElementById('reportsSubmenu');
    const inventorySubmenuSections = new Set(['products', 'critical-item', 'inventory-categories', 'inventory-units']);
    const reportSubmenuSections = new Set(['sales-reports', 'wholesale-reports', 'return-reports',
        'purchase-reports', 'financial-reports']);
    const setSidebarSubmenuExpanded = (toggle, submenu, expanded) => {
        if (!toggle || !submenu) return;
        toggle.setAttribute('aria-expanded', String(expanded));
        submenu.classList.toggle('expanded', expanded);
        submenu.setAttribute('aria-hidden', String(!expanded));
        submenu.toggleAttribute('inert', !expanded);
    };
    const setInventorySubmenuExpanded = (expanded) => setSidebarSubmenuExpanded(inventoryMenuToggle, inventorySubmenu, expanded);
    const setReportsSubmenuExpanded = (expanded) => setSidebarSubmenuExpanded(reportsMenuToggle, reportsSubmenu, expanded);
    const contentHeaderTitle = document.querySelector('.content-header-title');
    const managerHeaderDate = document.getElementById('managerHeaderDate');
    const managerNotificationBtn = document.getElementById('managerNotificationBtn');
    const managerNotificationBadge = document.getElementById('managerNotificationBadge');
    const managerNotificationDropdown = document.getElementById('managerNotificationDropdown');
    const managerNotificationList = document.getElementById('managerNotificationList');
    const markAllNotificationsRead = document.getElementById('markAllNotificationsRead');
    const clearManagerNotifications = document.getElementById('clearManagerNotifications');
    const managerToast = document.getElementById('managerToast');
    const stockAdjustmentModal = document.getElementById('stockAdjustmentModal');
    const closeStockAdjustmentModalBtn = document.getElementById('closeStockAdjustmentModal');
    const cancelStockAdjustmentBtn = document.getElementById('cancelStockAdjustmentBtn');
    const stockAdjustmentForm = document.getElementById('stockAdjustmentForm');
    const stockAdjustmentProductId = document.getElementById('stockAdjustmentProductId');
    const stockAdjustmentType = document.getElementById('stockAdjustmentType');
    const stockAdjustmentTypeButtons = document.querySelectorAll('[data-stock-adjustment-type]');
    const stockAdjustmentQuantity = document.getElementById('stockAdjustmentQuantity');
    const stockAdjustmentProductName = document.getElementById('stockAdjustmentProductName');
    const stockAdjustmentProductCode = document.getElementById('stockAdjustmentProductCode');
    const stockAdjustmentCurrentStock = document.getElementById('stockAdjustmentCurrentStock');
    const stockAdjustmentProjectedStock = document.getElementById('stockAdjustmentProjectedStock');
    const stockAdjustmentUnitLabel = document.getElementById('stockAdjustmentUnitLabel');
    const stockAdjustmentImpactLabel = document.getElementById('stockAdjustmentImpactLabel');
    const stockAdjustmentReason = document.getElementById('stockAdjustmentReason');
    const stockAdjustmentWarning = document.getElementById('stockAdjustmentWarning');
    const stockAdjustmentFeedback = document.getElementById('stockAdjustmentFeedback');
    const saveStockAdjustmentBtn = document.getElementById('saveStockAdjustmentBtn');
    const addItemModal = document.getElementById('addItemModal');
    const editItemModal = document.getElementById('editItemModal');
    const productDetailsModal = document.getElementById('productDetailsModal');
    const closeProductDetailsModal = document.getElementById('closeProductDetailsModal');
    const dismissProductDetailsModal = document.getElementById('dismissProductDetailsModal');
    const editProductFromDetails = document.getElementById('editProductFromDetails');
    const productDetailsStatus = document.getElementById('productDetailsStatus');
    const productDetailsName = document.getElementById('productDetailsName');
    const productDetailsCode = document.getElementById('productDetailsCode');
    const productDetailsBody = document.getElementById('productDetailsBody');
    const cashierAccountModal = document.getElementById('cashierAccountModal');
    const supplierModal = document.getElementById('supplierModal');
    const supplierDetailsModal = document.getElementById('supplierDetailsModal');
    const inventoryOptionModal = document.getElementById('inventoryOptionModal');
    const closeAddItemModal = document.getElementById('closeAddItemModal');
    const cancelAddItemBtn = document.getElementById('cancelAddItemBtn');
    const closeCashierAccountModal = document.getElementById('closeCashierAccountModal');
    const closeSupplierModal = document.getElementById('closeSupplierModal');
    const cancelSupplierModal = document.getElementById('cancelSupplierModal');
    const closeSupplierDetailsModal = document.getElementById('closeSupplierDetailsModal');
    const closeInventoryOptionModal = document.getElementById('closeInventoryOptionModal');
    const cancelCashierAccountBtn = document.getElementById('cancelCashierAccountBtn');
    const openCashierAccountModal = document.getElementById('openCashierAccountModal');
    const openSupplierModal = document.getElementById('openSupplierModal');
    const customersPanel = document.getElementById('customersPanel');
    const customersTableBody = document.getElementById('customersTableBody');
    const customersTableWrap = customersTableBody?.closest('.customers-table-wrap');
    const customersStatus = document.getElementById('customersStatus');
    const customersSearch = document.getElementById('customersSearch');
    const customersTypeFilter = document.getElementById('customersTypeFilter');
    const customersStatusFilter = document.getElementById('customersStatusFilter');
    const openCustomerModalBtn = document.getElementById('openCustomerModal');
    const customerModal = document.getElementById('customerModal');
    const customerForm = document.getElementById('customerForm');
    const customerModalTitle = document.getElementById('customerModalTitle');
    const customerModalSubtitle = document.getElementById('customerModalSubtitle');
    const customerIdInput = document.getElementById('customerId');
    const customerNameInput = document.getElementById('customerName');
    const customerTypeInput = document.getElementById('customerType');
    const customerContactPersonInput = document.getElementById('customerContactPerson');
    const customerContactNumberInput = document.getElementById('customerContactNumber');
    const customerEmailInput = document.getElementById('customerEmail');
    const customerAddressInput = document.getElementById('customerAddress');
    const customerNotesInput = document.getElementById('customerNotes');
    const customerFeedback = document.getElementById('customerFeedback');
    const saveCustomerBtn = document.getElementById('saveCustomerBtn');
    const cancelCustomerModal = document.getElementById('cancelCustomerModal');
    const closeCustomerModal = document.getElementById('closeCustomerModal');
    const customerDetailsModal = document.getElementById('customerDetailsModal');
    const closeCustomerDetailsModal = document.getElementById('closeCustomerDetailsModal');
    const customerDetailsTitle = document.getElementById('customerDetailsTitle');
    const customerDetailsSubtitle = document.getElementById('customerDetailsSubtitle');
    const customerDetailsContact = document.getElementById('customerDetailsContact');
    const customerDetailsStats = document.getElementById('customerDetailsStats');
    const customerHistoryBody = document.getElementById('customerHistoryBody');
    let customersCache = [];
    let customerIsSaving = false;
    let customerDetailsRequestId = 0;
    const openCategoryOptionModalBtn = document.getElementById('openCategoryOptionModal');
    const openUnitOptionModalBtn = document.getElementById('openUnitOptionModal');
    const openAddProductModal = document.getElementById('openAddProductModal');
    const openProductImportModal = document.getElementById('openProductImportModal');
    const productImportModal = document.getElementById('productImportModal');
    const closeProductImportModal = document.getElementById('closeProductImportModal');
    const cancelProductImport = document.getElementById('cancelProductImport');
    const downloadProductImportTemplate = document.getElementById('downloadProductImportTemplate');
    const productImportDropzone = document.getElementById('productImportDropzone');
    const productImportFile = document.getElementById('productImportFile');
    const productImportDropTitle = document.getElementById('productImportDropTitle');
    const productImportFileName = document.getElementById('productImportFileName');
    const productImportBrowseLabel = document.getElementById('productImportBrowseLabel');
    const productImportProgress = document.getElementById('productImportProgress');
    const productImportResults = document.getElementById('productImportResults');
    const productImportTotal = document.getElementById('productImportTotal');
    const productImportValid = document.getElementById('productImportValid');
    const productImportInvalid = document.getElementById('productImportInvalid');
    const productImportDuplicates = document.getElementById('productImportDuplicates');
    const productImportFileErrors = document.getElementById('productImportFileErrors');
    const productImportPreviewWrap = document.getElementById('productImportPreviewWrap');
    const productImportPreviewBody = document.getElementById('productImportPreviewBody');
    const productImportFeedback = document.getElementById('productImportFeedback');
    const confirmProductImport = document.getElementById('confirmProductImport');
    const managerUserMenuBtn = document.getElementById('managerUserMenuBtn');
    const managerUserDropdown = document.getElementById('managerUserDropdown');
    const managerAvatarInitial = document.getElementById('managerAvatarInitial');
    const managerProfileName = document.getElementById('managerProfileName');
    const managerProfileRole = document.getElementById('managerProfileRole');
    const managerDropdownName = document.getElementById('managerDropdownName');
    const managerDropdownEmail = document.getElementById('managerDropdownEmail');
    const managerDropdownAvatarInitial = document.getElementById('managerDropdownAvatarInitial');
    const openManagerProfileBtn = document.getElementById('openManagerProfileBtn');
    const toggleManagerThemeBtn = document.getElementById('toggleManagerThemeBtn');
    const openManagerSettingsBtn = document.getElementById('openManagerSettingsBtn');
    const managerThemeLabel = document.getElementById('managerThemeLabel');
    const managerThemeIcon = document.getElementById('managerThemeIcon');
    const managerProfileModal = document.getElementById('managerProfileModal');
    const closeManagerProfileModal = document.getElementById('closeManagerProfileModal');
    const cancelManagerProfileBtn = document.getElementById('cancelManagerProfileBtn');
    const managerProfileForm = document.getElementById('managerProfileForm');
    const managerProfileAvatarPreview = document.getElementById('managerProfileAvatarPreview');
    const managerProfileNameInput = document.getElementById('managerProfileNameInput');
    const managerProfileUsernameInput = document.getElementById('managerProfileUsernameInput');
    const managerProfileFeedback = document.getElementById('managerProfileFeedback');
    const saveManagerProfileBtn = document.getElementById('saveManagerProfileBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const itemNameInput = document.getElementById('itemName');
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
    const itemPriceMargin = document.getElementById('itemPriceMargin');
    const wholesalePriceInput = document.getElementById('wholesalePrice');
    const wholesalePriceMargin = document.getElementById('wholesalePriceMargin');
    const wholesalePriceUnitLabel = document.getElementById('wholesalePriceUnitLabel');
    const initialStockPurchaseUnitsInput = document.getElementById('initialStockPurchaseUnits');
    const initialStockUnitLabel = document.getElementById('initialStockUnitLabel');
    const initialStockPreview = document.getElementById('initialStockPreview');
    const targetStockInput = document.getElementById('targetStock');
    const itemSupplierInput = document.getElementById('itemSupplier');
    const addItemForm = document.getElementById('addItemForm');
    const addItemFeedback = document.getElementById('addItemFeedback');
    const saveItemBtn = document.getElementById('saveItemBtn');
    const addProductPreviewName = document.getElementById('addProductPreviewName');
    const addProductPreviewCode = document.getElementById('addProductPreviewCode');
    const addProductPreviewStatus = document.getElementById('addProductPreviewStatus');
    const addProductPreviewRetail = document.getElementById('addProductPreviewRetail');
    const addProductPreviewRetailUnit = document.getElementById('addProductPreviewRetailUnit');
    const addProductPreviewCategory = document.getElementById('addProductPreviewCategory');
    const addProductPreviewSupplier = document.getElementById('addProductPreviewSupplier');
    const addProductPreviewCost = document.getElementById('addProductPreviewCost');
    const addProductPreviewWholesale = document.getElementById('addProductPreviewWholesale');
    const addProductPreviewProfit = document.getElementById('addProductPreviewProfit');
    const addProductPreviewWholesaleProfit = document.getElementById('addProductPreviewWholesaleProfit');
    const addProductPreviewPurchaseUnit = document.getElementById('addProductPreviewPurchaseUnit');
    const addProductPreviewSellingUnit = document.getElementById('addProductPreviewSellingUnit');
    const addProductPreviewConversion = document.getElementById('addProductPreviewConversion');
    const addProductPreviewInitialStock = document.getElementById('addProductPreviewInitialStock');
    const addProductPreviewTargetStock = document.getElementById('addProductPreviewTargetStock');
    const editItemForm = document.getElementById('editItemForm');
    const closeEditItemModal = document.getElementById('closeEditItemModal');
    const editItemIdInput = document.getElementById('editItemId');
    const editProductCodeInput = document.getElementById('editProductCode');
    const editItemNameInput = document.getElementById('editItemName');
    const editItemCategoryInput = document.getElementById('editItemCategory');
    const editItemSupplierInput = document.getElementById('editItemSupplier');
    const editItemBarcodeInput = document.getElementById('editItemBarcode');
    const editItemPriceInput = document.getElementById('editItemPrice');
    const editItemPriceMargin = document.getElementById('editItemPriceMargin');
    const editWholesalePriceInput = document.getElementById('editWholesalePrice');
    const editWholesalePriceMargin = document.getElementById('editWholesalePriceMargin');
    const editWholesalePriceUnitLabel = document.getElementById('editWholesalePriceUnitLabel');
    const editTargetStockInput = document.getElementById('editTargetStock');
    const editProductCurrentStock = document.getElementById('editProductCurrentStock');
    const editProductTargetSummary = document.getElementById('editProductTargetSummary');
    const editProductPurchaseUnitValue = document.getElementById('editProductPurchaseUnitValue');
    const editProductSellingUnitValue = document.getElementById('editProductSellingUnitValue');
    const editProductConversionValue = document.getElementById('editProductConversionValue');
    const editRetailPriceUnitLabel = document.getElementById('editRetailPriceUnitLabel');
    const editTargetStockUnitLabel = document.getElementById('editTargetStockUnitLabel');
    const editItemFeedback = document.getElementById('editItemFeedback');
    const cancelEditItemBtn = document.getElementById('cancelEditItemBtn');
    const saveEditItemBtn = document.getElementById('saveEditItemBtn');
    const cashierAccountForm = document.getElementById('cashierAccountForm');
    const cashierAccountModalTitle = document.getElementById('cashierAccountModalTitle');
    const cashierAccountModalSubtitle = document.getElementById('cashierAccountModalSubtitle');
    const cashierAccountModeInput = document.getElementById('cashierAccountMode');
    const cashierAccountIdInput = document.getElementById('cashierAccountId');
    const cashierFullNameInput = document.getElementById('cashierFullName');
    const cashierUsernameInput = document.getElementById('cashierUsername');
    const cashierEmailInput = document.getElementById('cashierEmail');
    const cashierContactNumberInput = document.getElementById('cashierContactNumber');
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
    const dashboardSalesTrendPanel = document.getElementById('dashboardSalesTrendPanel');
    const dashboardSalesChart = document.getElementById('dashboardSalesChart');
    const dashboardChartTooltip = document.getElementById('dashboardChartTooltip');
    const dashboardTrendChartWrap = document.getElementById('dashboardTrendChartWrap');
    const dashboardTrendDescription = document.getElementById('dashboardTrendDescription');
    const dashboardTrendStatus = document.getElementById('dashboardTrendStatus');
    const dashboardTrendPeriodButtons = document.querySelectorAll('[data-dashboard-trend-period]');
    const dashboardTrendMetric = document.getElementById('dashboardTrendMetric');
    const dashboardForecastHorizon = document.getElementById('dashboardForecastHorizon');
    const dashboardForecastHorizonField = document.getElementById('dashboardForecastHorizonField');
    const dashboardTrendCustomRange = document.getElementById('dashboardTrendCustomRange');
    const dashboardTrendStartDate = document.getElementById('dashboardTrendStartDate');
    const dashboardTrendEndDate = document.getElementById('dashboardTrendEndDate');
    const dashboardForecastSummary = document.getElementById('dashboardForecastSummary');
    const dashboardForecastTotalLabel = document.getElementById('dashboardForecastTotalLabel');
    const dashboardForecastTotal = document.getElementById('dashboardForecastTotal');
    const dashboardForecastAverage = document.getElementById('dashboardForecastAverage');
    const dashboardForecastTrend = document.getElementById('dashboardForecastTrend');
    const dashboardForecastAverageLabel = document.getElementById('dashboardForecastAverageLabel');

    // what the classifier's three classes are called on screen, and the order they
    // are read in: slowest first
    const FORECAST_CLASS_ORDER = ['high', 'normal', 'low'];
    const FORECAST_CLASS_WORDS = { high: 'Busy', normal: 'Ordinary', low: 'Slow' };
    const dashboardForecastNote = document.getElementById('dashboardForecastNote');
    const dashboardStockAlertList = document.getElementById('dashboardStockAlertList');
    const dashboardTrendLegend = document.getElementById('dashboardTrendLegend');
    const dashboardChartsPeriod = document.getElementById('dashboardChartsPeriod');
    const dashboardChartsMode = document.getElementById('dashboardChartsMode');
    const accountsPanel = document.getElementById('accountsPanel');
    const suppliersPanel = document.getElementById('suppliersPanel');
    const inventoryCategoriesPanel = document.getElementById('inventoryCategoriesPanel');
    const inventoryUnitsPanel = document.getElementById('inventoryUnitsPanel');
    const settingsPanel = document.getElementById('settingsPanel');
    const movementHistoryPanel = document.getElementById('movementHistoryPanel');
    const settingsTabs = document.querySelectorAll('[data-settings-tab]');
    const settingsTabPanels = document.querySelectorAll('[data-settings-panel]');
    const createSystemBackupBtn = document.getElementById('createSystemBackupBtn');
    const selectRestoreBackupBtn = document.getElementById('selectRestoreBackupBtn');
    const restoreBackupFileInput = document.getElementById('restoreBackupFileInput');
    const refreshBackupListBtn = document.getElementById('refreshBackupListBtn');
    const backupTableBody = document.getElementById('backupTableBody');
    const restoreBackupModal = document.getElementById('restoreBackupModal');
    const closeRestoreBackupModal = document.getElementById('closeRestoreBackupModal');
    const cancelRestoreBackupBtn = document.getElementById('cancelRestoreBackupBtn');
    const restoreBackupForm = document.getElementById('restoreBackupForm');
    const restoreBackupFilename = document.getElementById('restoreBackupFilename');
    const restoreBackupPassword = document.getElementById('restoreBackupPassword');
    const restoreBackupFeedback = document.getElementById('restoreBackupFeedback');
    const confirmRestoreBackupBtn = document.getElementById('confirmRestoreBackupBtn');
    const productsPanel = document.getElementById('productsPanel');
    const criticalStockPanel = document.getElementById('criticalStockPanel');
    const purchaseOrdersPanel = document.getElementById('purchaseOrdersPanel');
    const stockReceivingPanel = document.getElementById('stockReceivingPanel');
    const salesReportsPanel = document.getElementById('salesReportsPanel');
    const wholesaleReportsPanel = document.getElementById('wholesaleReportsPanel');
    const returnReportsPanel = document.getElementById('returnReportsPanel');
    const purchaseReportsPanel = document.getElementById('purchaseReportsPanel');
    const financialReportPanel = document.getElementById('financialReportPanel');
    let financialPeriod = 'month';
    const expensesPanel = document.getElementById('expensesPanel');
    const purchaseOrderSearch = document.getElementById('purchaseOrderSearch');
    const purchaseOrderStatusFilter = document.getElementById('purchaseOrderStatusFilter');
    const purchaseOrderStartDate = document.getElementById('purchaseOrderStartDate');
    const purchaseOrderEndDate = document.getElementById('purchaseOrderEndDate');
    const openPurchaseOrderModalBtn = document.getElementById('openPurchaseOrderModal');
    const purchaseOrdersStatus = document.getElementById('purchaseOrdersStatus');
    const purchaseOrdersTableBody = document.getElementById('purchaseOrdersTableBody');
    const receivableOrdersTableBody = document.getElementById('receivableOrdersTableBody');
    const stockReceivingOrderSearch = document.getElementById('stockReceivingOrderSearch');
    const purchaseOrderModal = document.getElementById('purchaseOrderModal');
    const purchaseOrderForm = document.getElementById('purchaseOrderForm');
    const purchaseOrderId = document.getElementById('purchaseOrderId');
    const purchaseOrderSupplier = document.getElementById('purchaseOrderSupplier');
    const purchaseOrderDate = document.getElementById('purchaseOrderDate');
    const purchaseOrderExpectedDate = document.getElementById('purchaseOrderExpectedDate');
    const purchaseOrderNotes = document.getElementById('purchaseOrderNotes');
    const purchaseOrderLines = document.getElementById('purchaseOrderLines');
    const purchaseOrderTotal = document.getElementById('purchaseOrderTotal');
    const purchaseOrderFeedback = document.getElementById('purchaseOrderFeedback');
    const purchaseOrderDetailsModal = document.getElementById('purchaseOrderDetailsModal');
    const purchaseOrderDetailsBody = document.getElementById('purchaseOrderDetailsBody');
    const purchaseOrderDetailsActions = document.getElementById('purchaseOrderDetailsActions');
    const cancelPurchaseOrderDialog = document.getElementById('cancelPurchaseOrderDialog');
    const stockReceivingModal = document.getElementById('stockReceivingModal');
    const stockReceivingForm = document.getElementById('stockReceivingForm');
    const stockReceivingLines = document.getElementById('stockReceivingLines');
    const stockReceivingFeedback = document.getElementById('stockReceivingFeedback');
    const stockReceiptDetailsModal = document.getElementById('stockReceiptDetailsModal');
    const stockReceiptDetailsBody = document.getElementById('stockReceiptDetailsBody');
    const expenseStartDate = document.getElementById('expenseStartDate');
    const expenseEndDate = document.getElementById('expenseEndDate');
    const expenseSearch = document.getElementById('expenseSearch');
    const expenseCategoryFilter = document.getElementById('expenseCategoryFilter');
    const expenseStatusFilter = document.getElementById('expenseStatusFilter');
    const expenseTotalAmount = document.getElementById('expenseTotalAmount');
    const expenseRecordedCount = document.getElementById('expenseRecordedCount');
    const expenseVoidedCount = document.getElementById('expenseVoidedCount');
    const expenseAverageAmount = document.getElementById('expenseAverageAmount');
    const expenseStatus = document.getElementById('expenseStatus');
    const expenseTableBody = document.getElementById('expenseTableBody');
    const expenseEmptyState = document.getElementById('expenseEmptyState');
    const expenseTableWrap = expenseTableBody?.closest('.expense-table-wrap');
    const managerExpenseModal = document.getElementById('managerExpenseModal');
    const expenseVoidModal = document.getElementById('expenseVoidModal');
    const expenseVoidForm = document.getElementById('expenseVoidForm');
    const expenseVoidSummary = document.getElementById('expenseVoidSummary');
    const expenseVoidReason = document.getElementById('expenseVoidReason');
    const expenseVoidFeedback = document.getElementById('expenseVoidFeedback');
    const confirmVoidExpenseBtn = document.getElementById('confirmVoidExpenseBtn');
    const expenseRestoreModal = document.getElementById('expenseRestoreModal');
    const expenseRestoreForm = document.getElementById('expenseRestoreForm');
    const expenseRestoreSummary = document.getElementById('expenseRestoreSummary');
    const expenseRestoreReason = document.getElementById('expenseRestoreReason');
    const expenseRestoreFeedback = document.getElementById('expenseRestoreFeedback');
    const confirmRestoreExpenseBtn = document.getElementById('confirmRestoreExpenseBtn');
    const storeSettingsForm = document.getElementById('storeSettingsForm');
    const settingsStoreNameInput = document.getElementById('settingsStoreName');
    const settingsStoreContactInput = document.getElementById('settingsStoreContact');
    const settingsStoreEmailInput = document.getElementById('settingsStoreEmail');
    const settingsStoreAddressInput = document.getElementById('settingsStoreAddress');
    const receiptSettingsForm = document.getElementById('receiptSettingsForm');
    const stockSettingsForm = document.getElementById('stockSettingsForm');
    const expenseSettingsForm = document.getElementById('expenseSettingsForm');
    const paymentSettingsForm = document.getElementById('paymentSettingsForm');
    let expenseLockDays = 30;
    const securitySettingsForm = document.getElementById('securitySettingsForm');
    const settingsEmailVerificationBadge = document.getElementById('settingsEmailVerificationBadge');
    const settingsSecurityEmail = document.getElementById('settingsSecurityEmail');
    const settingsSecurityPhone = document.getElementById('settingsSecurityPhone');
    const settingsPasswordChanged = document.getElementById('settingsPasswordChanged');
    const settingsMfaBadge = document.getElementById('settingsMfaBadge');
    const settingsMfaStatus = document.getElementById('settingsMfaStatus');
    const setupSettingsMfaBtn = document.getElementById('setupSettingsMfaBtn');
    const newSettingsMfaCodesBtn = document.getElementById('newSettingsMfaCodesBtn');
    const disableSettingsMfaBtn = document.getElementById('disableSettingsMfaBtn');
    const settingsMfaDivider = document.getElementById('settingsMfaDivider');
    const verifySettingsEmailBtn = document.getElementById('verifySettingsEmailBtn');
    const updateSettingsEmailBtn = document.getElementById('updateSettingsEmailBtn');
    const updateSettingsPhoneBtn = document.getElementById('updateSettingsPhoneBtn');
    const updateSettingsPasswordBtn = document.getElementById('updateSettingsPasswordBtn');
    const settingsEmailModal = document.getElementById('settingsEmailModal');
    const settingsPhoneModal = document.getElementById('settingsPhoneModal');
    const settingsVerifyEmailModal = document.getElementById('settingsVerifyEmailModal');
    const settingsPasswordModal = document.getElementById('settingsPasswordModal');
    const settingsMfaModal = document.getElementById('settingsMfaModal');
    const settingsMfaDisableModal = document.getElementById('settingsMfaDisableModal');
    const confirmDisableSettingsMfaBtn = document.getElementById('confirmDisableSettingsMfaBtn');
    const settingsMfaForm = document.getElementById('settingsMfaForm');
    const settingsMfaSetupStep = document.getElementById('settingsMfaSetupStep');
    const settingsMfaCodesStep = document.getElementById('settingsMfaCodesStep');
    const settingsMfaQr = document.getElementById('settingsMfaQr');
    const settingsMfaKey = document.getElementById('settingsMfaKey');
    const settingsMfaOtp = document.getElementById('settingsMfaOtp');
    const settingsMfaCodes = document.getElementById('settingsMfaCodes');
    const cancelSettingsMfaBtn = document.getElementById('cancelSettingsMfaBtn');
    const confirmSettingsMfaBtn = document.getElementById('confirmSettingsMfaBtn');
    const settingsSecurityConfirmModal = document.getElementById('settingsSecurityConfirmModal');
    const settingsSecurityConfirmForm = document.getElementById('settingsSecurityConfirmForm');
    const settingsEmailForm = document.getElementById('settingsEmailForm');
    const settingsPhoneForm = document.getElementById('settingsPhoneForm');
    const settingsNewPhoneInput = document.getElementById('settingsNewPhone');
    const settingsVerifyEmailForm = document.getElementById('settingsVerifyEmailForm');
    const settingsPasswordForm = document.getElementById('settingsPasswordForm');
    let pendingSecurityAction = '';
    let verifiedSettingsPassword = '';
    let mfaSettingsStage = 'setup';
    let mfaSettingsCodes = [];
    const activityLogSearch = document.getElementById('activityLogSearch');
    const activityLogTypeFilter = document.getElementById('activityLogTypeFilter');
    const activityLogStartDate = document.getElementById('activityLogStartDate');
    const activityLogEndDate = document.getElementById('activityLogEndDate');
    const exportActivityLogBtn = document.getElementById('exportActivityLogBtn');
    const activityLogTableBody = document.getElementById('settingsActivityBody');
    const activityLogTableWrap = activityLogTableBody?.closest('.settings-activity-table-wrap');
    const movementHistoryTableBody = document.getElementById('movementHistoryTableBody');
    const movementHistoryTableWrap = movementHistoryTableBody?.closest('.movement-history-table-wrap');
    const movementHistorySearch = document.getElementById('movementHistorySearch');
    const movementHistoryType = document.getElementById('movementHistoryType');
    const movementHistoryStartDate = document.getElementById('movementHistoryStartDate');
    const movementHistoryEndDate = document.getElementById('movementHistoryEndDate');
    const movementHistoryStatus = document.getElementById('movementHistoryStatus');
    const productsSearch = document.getElementById('productsSearch');
    const productsCategoryFilter = document.getElementById('productsCategoryFilter');
    const productsStatusFilter = document.getElementById('productsStatusFilter');
    const productsStatusFilterBtn = document.getElementById('productsStatusFilterBtn');
    const productsStatusFilterLabel = document.getElementById('productsStatusFilterLabel');
    const productsStatusFilterMenu = document.getElementById('productsStatusFilterMenu');
    const productsStatusViewOptions = document.querySelectorAll('[data-products-status-view]');
    const productsStatus = document.getElementById('productsStatus');
    const productsTableBody = document.getElementById('productsTableBody');
    const productsTableWrap = productsTableBody?.closest('.products-table-wrap');
    const productsTotalCount = document.getElementById('productsTotalCount');
    const productsActiveCount = document.getElementById('productsActiveCount');
    const productsInactiveCount = document.getElementById('productsInactiveCount');
    const productsArchivedCount = document.getElementById('productsArchivedCount');
    const criticalSearch = document.getElementById('criticalSearch');
    const criticalCategoryFilter = document.getElementById('criticalCategoryFilter');
    const criticalStatusFilter = document.getElementById('criticalStatusFilter');
    const criticalTableBody = document.getElementById('criticalTableBody');
    const criticalTableWrap = criticalTableBody?.closest('.critical-table-wrap');
    const stockSummaryFilters = document.querySelectorAll('[data-stock-summary-filter]');
    const stockTotalCount = document.getElementById('stockTotalCount');
    const criticalOutCount = document.getElementById('criticalOutCount');
    const normalStockCount = document.getElementById('normalStockCount');
    const lowStockCount = document.getElementById('lowStockCount');
    const stockRecordsStatus = document.getElementById('stockRecordsStatus');
    const exportStockBtn = document.getElementById('exportStockBtn');
    const receiveStockBtn = document.getElementById('receiveStockBtn');
    const salesReportRangeButtons = document.querySelectorAll('[data-sales-range]');
    const salesReportStartDate = document.getElementById('salesReportStartDate');
    const salesReportEndDate = document.getElementById('salesReportEndDate');
    const salesReportTotalSales = document.getElementById('salesReportTotalSales');
    const salesReportTransactions = document.getElementById('salesReportTransactions');
    const salesReportItemsSold = document.getElementById('salesReportItemsSold');
    const salesReportGrossProfit = document.getElementById('salesReportGrossProfit');
    const salesReportStatus = document.getElementById('salesReportStatus');
    const salesReportTableBody = document.getElementById('salesReportTableBody');
    const salesReportTableWrap = salesReportTableBody?.closest('.sales-report-table-wrap');
    const exportSalesReportBtn = document.getElementById('exportSalesReportBtn');
    const printSalesReportBtn = document.getElementById('printSalesReportBtn');
    const salesReportPrintArea = document.getElementById('salesReportPrintArea');
    const wholesaleReportRangeButtons = document.querySelectorAll('[data-wholesale-range]');
    const wholesaleReportStartDate = document.getElementById('wholesaleReportStartDate');
    const wholesaleReportEndDate = document.getElementById('wholesaleReportEndDate');
    const wholesaleReportTotalSales = document.getElementById('wholesaleReportTotalSales');
    const wholesaleReportTransactions = document.getElementById('wholesaleReportTransactions');
    const wholesaleReportItemsSold = document.getElementById('wholesaleReportItemsSold');
    const wholesaleReportGrossProfit = document.getElementById('wholesaleReportGrossProfit');
    const wholesaleReportStatus = document.getElementById('wholesaleReportStatus');
    const wholesaleReportTableBody = document.getElementById('wholesaleReportTableBody');
    const wholesaleReportEmptyState = document.getElementById('wholesaleReportEmptyState');
    const wholesaleReportTableWrap = wholesaleReportTableBody?.closest('.sales-report-table-wrap');
    const exportWholesaleReportBtn = document.getElementById('exportWholesaleReportBtn');
    const printWholesaleReportBtn = document.getElementById('printWholesaleReportBtn');
    const wholesaleReportPrintArea = document.getElementById('wholesaleReportPrintArea');
    const returnReportRangeButtons = document.querySelectorAll('[data-return-range]');
    const returnReportSearch = document.getElementById('returnReportSearch');
    const salesReportSearch = document.getElementById('salesReportSearch');
    const wholesaleReportSearch = document.getElementById('wholesaleReportSearch');
    const saleDetailsModal = document.getElementById('saleDetailsModal');
    const saleDetailsBody = document.getElementById('saleDetailsBody');
    const saleDetailsTitle = document.getElementById('saleDetailsTitle');
    const saleDetailsSubtitle = document.getElementById('saleDetailsSubtitle');
    const saleDetailsBadge = document.getElementById('saleDetailsBadge');
    const returnReportStartDate = document.getElementById('returnReportStartDate');
    const returnReportEndDate = document.getElementById('returnReportEndDate');
    const returnReportTotalAmount = document.getElementById('returnReportTotalAmount');
    const returnReportRecords = document.getElementById('returnReportRecords');
    const returnReportItemsReturned = document.getElementById('returnReportItemsReturned');
    const returnReportReturnedStock = document.getElementById('returnReportReturnedStock');
    const returnReportStatus = document.getElementById('returnReportStatus');
    const returnReportTableBody = document.getElementById('returnReportTableBody');
    const returnReportEmptyState = document.getElementById('returnReportEmptyState');
    const returnReportTableWrap = returnReportTableBody?.closest('.return-report-table-wrap');
    const exportReturnReportBtn = document.getElementById('exportReturnReportBtn');
    const printReturnReportBtn = document.getElementById('printReturnReportBtn');
    const returnReportPrintArea = document.getElementById('returnReportPrintArea');
    const purchaseReportRangeButtons = document.querySelectorAll('[data-purchase-range]');
    const purchaseReportSearch = document.getElementById('purchaseReportSearch');
    const purchaseReportSupplierFilter = document.getElementById('purchaseReportSupplierFilter');
    const purchaseReportStartDate = document.getElementById('purchaseReportStartDate');
    const purchaseReportEndDate = document.getElementById('purchaseReportEndDate');
    const purchaseReportTotalCost = document.getElementById('purchaseReportTotalCost');
    const purchaseReportRecordCount = document.getElementById('purchaseReportRecordCount');
    const purchaseReportUnitsReceived = document.getElementById('purchaseReportUnitsReceived');
    const purchaseReportSupplierCount = document.getElementById('purchaseReportSupplierCount');
    const purchaseReportStatus = document.getElementById('purchaseReportStatus');
    const purchaseReportTableBody = document.getElementById('purchaseReportTableBody');
    const purchaseReportTableWrap = purchaseReportTableBody?.closest('.purchase-report-table-wrap');
    const exportPurchaseReportBtn = document.getElementById('exportPurchaseReportBtn');
    const printPurchaseReportBtn = document.getElementById('printPurchaseReportBtn');
    const purchaseReportPrintArea = document.getElementById('purchaseReportPrintArea');
    const managerExpenseForm = document.getElementById('managerExpenseForm');
    const managerExpenseFeedback = document.getElementById('managerExpenseFeedback');
    const saveManagerExpenseBtn = document.getElementById('saveManagerExpenseBtn');
    const accountsStatus = document.getElementById('accountsStatus');
    const accountsTableBody = document.getElementById('accountsTableBody');
    const accountsTableWrap = document.getElementById('accountsTableWrap');
    const accountsEmptyState = document.getElementById('accountsEmptyState');
    const accountsTotalCount = document.getElementById('accountsTotalCount');
    const accountsActiveCount = document.getElementById('accountsActiveCount');
    const accountsDisabledCount = document.getElementById('accountsDisabledCount');
    const accountsArchivedCount = document.getElementById('accountsArchivedCount');
    const accountsSearch = document.getElementById('accountsSearch');
    const accountsStatusFilterBtn = document.getElementById('accountsStatusFilterBtn');
    const accountsStatusMenu = document.getElementById('accountsStatusMenu');
    const accountsStatusLabel = document.getElementById('accountsStatusLabel');
    const accountsViewOptions = document.querySelectorAll('[data-accounts-view]');
    const accountConfirmDialog = document.getElementById('accountConfirmDialog');
    const accountConfirmWindow = accountConfirmDialog?.querySelector('.confirm-dialog');
    const accountConfirmTitle = document.getElementById('accountConfirmTitle');
    const accountConfirmMessage = document.getElementById('accountConfirmMessage');
    const accountConfirmIconUse = document.getElementById('accountConfirmIconUse');
    const closeAccountConfirmBtn = document.getElementById('closeAccountConfirmBtn');
    const cancelAccountConfirmBtn = document.getElementById('cancelAccountConfirmBtn');
    const confirmAccountActionBtn = document.getElementById('confirmAccountActionBtn');
    const supplierForm = document.getElementById('supplierForm');
    const supplierModalTitle = document.getElementById('supplierModalTitle');
    const supplierModalSubtitle = document.getElementById('supplierModalSubtitle');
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
    const suppliersTableWrap = suppliersTableBody?.closest('.suppliers-table-wrap');
    const supplierNameOptions = document.getElementById('supplierNameOptions');
    const supplierDetailsTitle = document.getElementById('supplierDetailsTitle');
    const supplierDetailsProductCount = document.getElementById('supplierDetailsProductCount');
    const supplierDetailsProductsBody = document.getElementById('supplierDetailsProductsBody');
    const supplierDetailsProductsTable = supplierDetailsProductsBody?.closest('table');
    const supplierDetailsProductsHead = supplierDetailsProductsTable?.querySelector('thead');
    const categoryOptionsSearch = document.getElementById('categoryOptionsSearch');
    const categoryOptionsStatus = document.getElementById('categoryOptionsStatus');
    const categoryTotalCount = document.getElementById('categoryTotalCount');
    const categoryUsedCount = document.getElementById('categoryUsedCount');
    const categoryUnusedCount = document.getElementById('categoryUnusedCount');
    const unitOptionsSearch = document.getElementById('unitOptionsSearch');
    const unitOptionsStatus = document.getElementById('unitOptionsStatus');
    const unitTotalCount = document.getElementById('unitTotalCount');
    const unitUsedCount = document.getElementById('unitUsedCount');
    const unitUnusedCount = document.getElementById('unitUnusedCount');
    const inventoryOptionsTabs = document.querySelectorAll('[data-inventory-options-tab]');
    const categoryOptionsTableBody = document.getElementById('categoryOptionsTableBody');
    const unitOptionsTableBody = document.getElementById('unitOptionsTableBody');
    const inventoryOptionForm = document.getElementById('inventoryOptionForm');
    const inventoryOptionModalTitle = document.getElementById('inventoryOptionModalTitle');
    const inventoryOptionModalSubtitle = document.getElementById('inventoryOptionModalSubtitle');
    const inventoryOptionModalIcon = document.getElementById('inventoryOptionModalIcon');
    const inventoryOptionIdInput = document.getElementById('inventoryOptionId');
    const inventoryOptionTypeInput = document.getElementById('inventoryOptionType');
    const inventoryOptionNameInput = document.getElementById('inventoryOptionName');
    const inventoryOptionNameLabel = document.getElementById('inventoryOptionNameLabel');
    const inventoryOptionNameHelper = document.getElementById('inventoryOptionNameHelper');
    const inventoryOptionFeedback = document.getElementById('inventoryOptionFeedback');
    const cancelInventoryOptionModal = document.getElementById('cancelInventoryOptionModal');
    const saveInventoryOptionBtn = document.getElementById('saveInventoryOptionBtn');
    const passwordToggleButtons = document.querySelectorAll('[data-toggle-password]');
    let suppliersCache = [];
    let purchaseOrdersCache = [];
    let purchaseOrderLineState = [];
    let selectedPurchaseOrder = null;
    let selectedStockReceipt = null;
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
    const inventoryOptionsTableWraps = {
        category: categoryOptionsTableBody?.closest('.inventory-options-table-wrap'),
        unit: unitOptionsTableBody?.closest('.inventory-options-table-wrap'),
    };
    let accountsCache = [];
    let productsCache = [];
    let dashboardTrendRequestId = 0;
    // The chart's window, which is no longer tied to what the model learns from:
    // the endpoint trains on the whole recorded history whatever is on screen, so a
    // week can be shown without starving the classifier.
    let dashboardTrendPeriod = 'week';
    // 'today' or 'last_sale'. Only ever 'last_sale' because the manager pressed
    // the button offered when the window they asked for turned out to be empty.
    let dashboardTrendAnchor = 'today';
    let dashboardTrendData = { actual: [], forecast: [], meta: null };
    let salesReportRows = [];
    let salesReportPage = 1;
    let salesReportTotalPages = 1;
    let salesReportLoading = false;
    let wholesaleReportRows = [];
    let wholesaleReportPage = 1;
    let wholesaleReportTotalPages = 1;
    let wholesaleReportLoading = false;
    let returnReportRows = [];
    let returnReportPage = 1;
    let returnReportTotalPages = 1;
    let returnReportLoading = false;
    let purchaseReportRows = [];
    let purchaseReportPage = 1;
    let purchaseReportTotalPages = 1;
    let purchaseReportLoading = false;
    let expenseRows = [];
    let expenseCurrentPage = 1;
    let expenseTotalPages = 1;
    let expenseLoading = false;
    let expenseSearchTimer = null;
    let pendingVoidExpense = null;
    let pendingRestoreExpense = null;
    let accountsCurrentView = 'active';
    let addItemIsSaving = false;
    let editItemIsSaving = false;
    let selectedStockAdjustmentProduct = null;
    let managerToastTimer = null;
    let supplierShortcutTarget = null;
    let inventoryOptionShortcut = null;
    let currentManagerUser = null;
    let activityLogRows = [];
    let activityLogPage = 1;
    let activityLogTotalPages = 1;
    let activityLogLoading = false;
    const activityLogLimit = 10;
    let backupRows = [];
    let selectedRestoreBackupFile = null;
    let movementHistoryRows = [];
    const stockBatchSize = 10;
    const reportBatchSize = 10;
    let criticalVisibleLimit = stockBatchSize;
    let criticalLoadScheduled = false;
    let movementHistoryPage = 1;
    let movementHistoryTotalPages = 1;
    let movementHistoryLoading = false;
    let movementHistorySearchTimer = null;
    let purchaseReportSearchTimer = null;
    const lazyTableLimits = new Map();

    const lazyTableSlice = (key, rows, preserveLimit = false) => {
        if (!preserveLimit || !lazyTableLimits.has(key)) lazyTableLimits.set(key, stockBatchSize);
        const limit = lazyTableLimits.get(key) || stockBatchSize;
        return {
            visibleRows: rows.slice(0, limit),
            hasMore: limit < rows.length,
        };
    };

    const lazyTableLoaderRow = (colspan) => `<tr class="table-lazy-load-row"><td colspan="${colspan}"><span class="table-loading-spinner" aria-hidden="true"></span><span>Scroll to load more</span></td></tr>`;

    const loadNextTableBatch = (key, totalRows, render) => {
        const currentLimit = lazyTableLimits.get(key) || stockBatchSize;
        if (currentLimit >= totalRows) return;
        lazyTableLimits.set(key, currentLimit + stockBatchSize);
        render();
    };

    const bindLazyTableScroll = (wrap, key, getTotalRows, render) => {
        wrap?.addEventListener('scroll', () => {
            const nearBottom = wrap.scrollTop + wrap.clientHeight >= wrap.scrollHeight - 80;
            if (!nearBottom) return;
            loadNextTableBatch(key, getTotalRows(), render);
        });
    };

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

    const showManagerToast = (message, type = 'success') => {
        if (!managerToast) return;

        window.clearTimeout(managerToastTimer);
        const normalizedType = ['success', 'error', 'info'].includes(type) ? type : 'info';
        const iconNames = {
            success: 'icon-check',
            error: 'icon-alert-triangle',
            info: 'icon-bell'
        };

        const icon = document.createElement('span');
        icon.className = 'manager-toast-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = `<svg><use href="#${iconNames[normalizedType]}"></use></svg>`;

        const messageElement = document.createElement('span');
        messageElement.className = 'manager-toast-message';
        messageElement.textContent = String(message || '');

        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'manager-toast-close';
        closeButton.setAttribute('aria-label', 'Close notification');
        closeButton.innerHTML = '<svg aria-hidden="true"><use href="#icon-x"></use></svg>';

        managerToast.replaceChildren(icon, messageElement, closeButton);
        managerToast.className = `manager-toast ${normalizedType}`;
        managerToast.setAttribute('role', normalizedType === 'error' ? 'alert' : 'status');
        managerToast.setAttribute('aria-live', normalizedType === 'error' ? 'assertive' : 'polite');
        window.requestAnimationFrame(() => managerToast.classList.add('active'));

        const dismissToast = () => {
            window.clearTimeout(managerToastTimer);
            managerToast.classList.remove('active');
        };
        closeButton.addEventListener('click', dismissToast);

        managerToastTimer = window.setTimeout(() => {
            dismissToast();
        }, 3500);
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
        const amount = Number(value || 0);
        const safeAmount = Number.isFinite(amount) ? amount : 0;
        return `\u20b1 ${safeAmount.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
    };

    const formatQuantity = (value) => {
        const amount = Number(value || 0);
        const safeAmount = Number.isFinite(amount) ? amount : 0;
        return safeAmount.toLocaleString('en-PH', {
            minimumFractionDigits: Number.isInteger(safeAmount) ? 0 : 2,
            maximumFractionDigits: 2,
        });
    };

    const pluralizeUnit = (unit, quantity) => {
        const cleanUnit = String(unit || '').trim();
        if (!cleanUnit || Math.abs(Number(quantity || 0)) === 1) return cleanUnit;

        const knownPluralUnits = {
            piece: 'pieces', box: 'boxes', pack: 'packs', roll: 'rolls', bundle: 'bundles',
            bag: 'bags', sack: 'sacks', can: 'cans', sheet: 'sheets', meter: 'meters',
            kilogram: 'kilograms', 'cubic meter': 'cubic meters', liter: 'liters', gallon: 'gallons',
            pair: 'pairs', tube: 'tubes', bottle: 'bottles', unit: 'units', foot: 'feet', inch: 'inches',
        };
        const normalized = cleanUnit.toLowerCase();
        if (knownPluralUnits[normalized]) {
            const plural = knownPluralUnits[normalized];
            if (cleanUnit === cleanUnit.toUpperCase()) return plural.toUpperCase();
            if (/^[A-Z]/.test(cleanUnit)) return plural.replace(/\b\w/g, (letter) => letter.toUpperCase());
            return plural;
        }
        if (/(s|x|z|ch|sh)$/i.test(cleanUnit)) return cleanUnit;
        if (/[^aeiou]y$/i.test(cleanUnit)) return `${cleanUnit.slice(0, -1)}ies`;
        return `${cleanUnit}s`;
    };

    const formatQuantityWithUnit = (value, unit) => {
        const unitLabel = pluralizeUnit(unit, value);
        return `${formatQuantity(value)}${unitLabel ? ` ${unitLabel}` : ''}`;
    };

    const managerRetryButtonMarkup = (action, label = 'Retry') => `
        <button type="button" class="manager-retry-btn" data-manager-retry="${escapeHtml(action)}">
            <svg aria-hidden="true"><use href="#icon-rotate-ccw"></use></svg>
            <span>${escapeHtml(label)}</span>
        </button>`;

    const managerTableErrorMarkup = (colspan, message, action) => `
        <tr><td colspan="${Number(colspan) || 1}" class="products-table-empty manager-load-error">
            <span>${escapeHtml(message)}</span>${managerRetryButtonMarkup(action)}
        </td></tr>`;

    const managerTableLoadingMarkup = (colspan, message) => `
        <tr class="table-lazy-load-row"><td colspan="${Number(colspan) || 1}">
            <span class="table-loading-spinner" aria-hidden="true"></span><span>${escapeHtml(message)}</span>
        </td></tr>`;

    const setManagerLoadError = (element, message, action, baseClass = 'products-status') => {
        if (!element) return;
        element.className = `${baseClass} error manager-load-error-inline`;
        element.innerHTML = `<span>${escapeHtml(message)}</span>${managerRetryButtonMarkup(action)}`;
    };

    const managerLoadControllers = new Map();

    const startLatestManagerLoad = (key) => {
        managerLoadControllers.get(key)?.abort();
        const controller = new AbortController();
        managerLoadControllers.set(key, controller);
        return controller;
    };

    const isLatestManagerLoad = (key, controller) => managerLoadControllers.get(key) === controller;

    const finishLatestManagerLoad = (key, controller) => {
        if (!isLatestManagerLoad(key, controller)) return false;
        managerLoadControllers.delete(key);
        return true;
    };

    const isCancelledManagerLoad = (error, key, controller) => (
        error?.name === 'AbortError' || !isLatestManagerLoad(key, controller)
    );

    const setStockAdjustmentFeedback = (message = '', type = '') => {
        if (!stockAdjustmentFeedback) return;
        stockAdjustmentFeedback.textContent = message;
        stockAdjustmentFeedback.className = 'form-feedback';
        if (type) stockAdjustmentFeedback.classList.add(type);
    };

    const syncStockAdjustmentPreview = () => {
        const currentStock = Number(selectedStockAdjustmentProduct?.stock || 0);
        const unit = selectedStockAdjustmentProduct?.selling_unit || 'unit';
        const quantity = Number(stockAdjustmentQuantity?.value || 0);
        const hasValidQuantity = Number.isFinite(quantity) && quantity > 0;
        const isStockOut = stockAdjustmentType?.value === 'out';
        const projectedStock = currentStock + (isStockOut ? -quantity : quantity);
        const exceedsCurrentStock = hasValidQuantity && isStockOut && projectedStock < 0;

        if (stockAdjustmentCurrentStock) {
            stockAdjustmentCurrentStock.textContent = formatQuantityWithUnit(currentStock, unit);
        }
        if (stockAdjustmentUnitLabel) stockAdjustmentUnitLabel.textContent = unit;
        if (stockAdjustmentProjectedStock) {
            stockAdjustmentProjectedStock.textContent = formatQuantityWithUnit(Math.max(0, hasValidQuantity ? projectedStock : currentStock), unit);
            stockAdjustmentProjectedStock.closest('.stock-adjustment-after-card')?.classList.toggle('is-invalid', exceedsCurrentStock);
        }
        if (stockAdjustmentImpactLabel) {
            stockAdjustmentImpactLabel.textContent = !hasValidQuantity
                ? 'Enter a valid quantity to preview the result.'
                : (exceedsCurrentStock
                    ? 'Quantity exceeds the current available stock.'
                    : `Current stock ${isStockOut ? 'minus' : 'plus'} ${formatQuantityWithUnit(quantity, unit)}`);
        }
    };

    const syncStockAdjustmentType = () => {
        const isStockOut = stockAdjustmentType?.value === 'out';
        stockAdjustmentTypeButtons.forEach((button) => {
            const isActive = button.dataset.stockAdjustmentType === stockAdjustmentType?.value;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
        if (stockAdjustmentWarning) stockAdjustmentWarning.hidden = !isStockOut;
        if (stockAdjustmentReason) {
            stockAdjustmentReason.placeholder = isStockOut
                ? 'Example: Damaged item removed'
                : 'Example: Initial stock count';
        }
        if (saveStockAdjustmentBtn) {
            setIconButtonLabel(
                saveStockAdjustmentBtn,
                isStockOut ? 'Remove Stock' : 'Add Stock',
                isStockOut ? 'icon-download' : 'icon-upload'
            );
        }

        if (stockAdjustmentQuantity) {
            const currentStock = Number(selectedStockAdjustmentProduct?.stock || 0);
            stockAdjustmentQuantity.max = isStockOut ? String(Math.max(0, currentStock)) : '9999999999.99';
        }
        syncStockAdjustmentPreview();
        setStockAdjustmentFeedback();
    };

    const closeStockAdjustmentModal = () => {
        if (!stockAdjustmentModal) return;
        stockAdjustmentModal.classList.remove('active');
        stockAdjustmentModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('stock-adjustment-modal-open');
        stockAdjustmentForm?.reset();
        selectedStockAdjustmentProduct = null;
        if (stockAdjustmentProductId) stockAdjustmentProductId.value = '';
        setStockAdjustmentFeedback();
    };

    const openStockAdjustmentModal = (product) => {
        if (!stockAdjustmentModal || !stockAdjustmentForm || !product || product.is_archived) return;

        selectedStockAdjustmentProduct = product;
        stockAdjustmentForm.reset();
        if (stockAdjustmentProductId) stockAdjustmentProductId.value = String(product.id);
        if (stockAdjustmentType) stockAdjustmentType.value = 'in';
        if (stockAdjustmentQuantity) stockAdjustmentQuantity.value = '1';
        if (stockAdjustmentProductName) stockAdjustmentProductName.textContent = product.name || 'Product';
        if (stockAdjustmentProductCode) stockAdjustmentProductCode.textContent = product.product_code || 'No product code';
        setStockAdjustmentFeedback();
        syncStockAdjustmentType();
        stockAdjustmentModal.classList.add('active');
        stockAdjustmentModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('stock-adjustment-modal-open');
        window.setTimeout(() => stockAdjustmentTypeButtons[0]?.focus(), 80);
    };


    // Retail price is per selling unit, but Cost Price is entered per purchase
    // unit, so the two boxes cannot be compared directly: a box at 100 holding
    // 10 pieces costs 10 a piece, and a retail price of 15 is profitable even
    // though it is far below 100. create.php divides the same way
    // (cost_per_selling_unit = cost_per_purchase_unit / units_per_purchase),
    // and a sale snapshots that figure, so this matches what the reports will
    // later call profit.
    const marginFor = (costPerPurchaseUnit, unitsPerPurchase, retailPrice) => {
        const units = Number(unitsPerPurchase) > 0 ? Number(unitsPerPurchase) : 0;
        const cost = Number(costPerPurchaseUnit) || 0;
        const retail = Number(retailPrice) || 0;
        if (cost <= 0 || units <= 0 || retail <= 0) return null;
        const unitCost = cost / units;
        const profit = retail - unitCost;
        return { unitCost, profit, percent: (profit / retail) * 100 };
    };

    // A product has to earn something, so a price at or below cost keeps the form
    // from saving. create.php refuses the same prices; both round the cost to
    // centavos, the way it is stored, so they agree on the borderline.
    const setPriceAboveCostRule = (input, unitCost, price, unit, keepAsItWas = false) => {
        if (!input) return;
        const cost = Math.round((Number(unitCost) || 0) * 100) / 100;
        const blocked = !keepAsItWas && cost > 0 && Number(price) > 0 && Number(price) <= cost;
        input.setCustomValidity(blocked
            ? `Must be higher than the ${formatMoney(cost)} cost per ${unit || 'unit'}, so each sale earns something.`
            : '');
    };

    const renderMargin = (element, margin, unit, label = 'Markup') => {
        if (!element) return;
        const per = unit ? ` per ${unit}` : '';
        if (!margin) {
            element.dataset.state = 'idle';
            element.textContent = '';
            return;
        }
        const { profit, percent } = margin;
        const head = `${label}: ${percent.toFixed(1)}%`;
        if (profit > 0) {
            element.dataset.state = 'profit';
            element.textContent = `${head} \u00b7 Profit ${formatMoney(profit)}${per}`;
            return;
        }
        if (profit === 0) {
            element.dataset.state = 'breakeven';
            element.textContent = `${head} \u00b7 No profit${per}`;
            return;
        }
        element.dataset.state = 'loss';
        element.textContent = `${head} \u00b7 Loses ${formatMoney(Math.abs(profit))}${per}`;
    };

    const updateItemSummary = () => {
        const isDifferentUnit = Boolean(soldDifferentUnitInput?.checked);
        const wasDifferentUnit = soldDifferentUnitInput?.dataset.wasDifferentUnit === 'true';
        const purchaseUnit = purchaseUnitInput?.value || 'Purchase Unit';

        if (isDifferentUnit && !wasDifferentUnit) {
            if (sellingUnitInput) sellingUnitInput.value = '';
            if (unitsPerPurchaseInput) unitsPerPurchaseInput.value = '';
        }

        const sellingUnit = isDifferentUnit ? (sellingUnitInput?.value || 'Selling Unit') : purchaseUnit;
        const unitsPerPurchase = isDifferentUnit ? numberValue(unitsPerPurchaseInput) : 1;
        differentUnitFields.forEach((field) => {
            field.classList.toggle('is-hidden', !isDifferentUnit);
            field.setAttribute('aria-hidden', String(!isDifferentUnit));
        });

        if (sellingUnitInput) {
            sellingUnitInput.required = isDifferentUnit;
            sellingUnitInput.disabled = !isDifferentUnit;
        }

        if (unitsPerPurchaseInput) {
            unitsPerPurchaseInput.required = isDifferentUnit;
            unitsPerPurchaseInput.disabled = !isDifferentUnit;
        }

        if (!isDifferentUnit) {
            if (sellingUnitInput) sellingUnitInput.value = purchaseUnitInput?.value || '';
            if (unitsPerPurchaseInput) unitsPerPurchaseInput.value = '1';
        }

        // Selling in a different unit only means something when the unit is
        // different: Piece to Piece is the same product. create.php refuses it too.
        if (sellingUnitInput) {
            const chosen = sellingUnitInput.value || '';
            const sameAsPurchase = isDifferentUnit && chosen !== ''
                && chosen.toLowerCase() === (purchaseUnitInput?.value || '').toLowerCase();
            sellingUnitInput.setCustomValidity(sameAsPurchase
                ? `Pick a unit other than ${purchaseUnitInput?.value || 'the purchase unit'}, or untick selling in a different unit.`
                : '');
        }

        if (soldDifferentUnitInput) {
            soldDifferentUnitInput.dataset.wasDifferentUnit = String(isDifferentUnit);
        }

        if (conversionHelper) {
            conversionHelper.textContent = `1 ${purchaseUnit} = ${formatQuantityWithUnit(unitsPerPurchase || 1, sellingUnit)}`;
        }

        if (wholesalePriceUnitLabel) {
            wholesalePriceUnitLabel.textContent = purchaseUnit;
        }

        const initialPurchaseQuantity = numberValue(initialStockPurchaseUnitsInput);
        const openingStock = initialPurchaseQuantity * (unitsPerPurchase || 1);

        if (initialStockUnitLabel) {
            initialStockUnitLabel.textContent = `(${purchaseUnit})`;
        }

        if (initialStockPreview) {
            initialStockPreview.textContent = `Opening stock: ${formatQuantityWithUnit(openingStock, sellingUnit)}`;
        }

        const productName = itemNameInput?.value.trim() || 'New product';
        const productCode = productCodeInput?.value.trim() || 'Generated automatically';
        const category = itemCategoryInput?.value || 'Not selected';
        const supplier = itemSupplierInput?.value && itemSupplierInput.value !== '__add_supplier__'
            ? itemSupplierInput.options[itemSupplierInput.selectedIndex]?.text || itemSupplierInput.value
            : 'Not selected';
        const retailPrice = numberValue(itemPriceInput);
        const wholesalePrice = numberValue(wholesalePriceInput);
        const targetStock = numberValue(targetStockInput);
        const conversionText = purchaseUnitInput?.value
            ? `1 ${purchaseUnit} = ${formatQuantityWithUnit(unitsPerPurchase || 1, sellingUnit)}`
            : 'Select a purchase unit';

        if (addProductPreviewName) addProductPreviewName.textContent = productName;
        if (addProductPreviewCode) addProductPreviewCode.textContent = productCode;
        if (addProductPreviewRetail) addProductPreviewRetail.textContent = formatMoney(retailPrice);
        if (addProductPreviewRetailUnit) {
            addProductPreviewRetailUnit.textContent = sellingUnitInput?.value || purchaseUnitInput?.value
                ? `per ${sellingUnit}`
                : 'per selling unit';
        }
        if (addProductPreviewCategory) addProductPreviewCategory.textContent = category;
        if (addProductPreviewSupplier) addProductPreviewSupplier.textContent = supplier;
        if (addProductPreviewCost) addProductPreviewCost.textContent = formatMoney(numberValue(costPerPurchaseUnitInput));
        if (addProductPreviewWholesale) {
            addProductPreviewWholesale.textContent = wholesalePrice > 0 ? formatMoney(wholesalePrice) : 'Not set';
        }
        if (addProductPreviewPurchaseUnit) {
            addProductPreviewPurchaseUnit.textContent = purchaseUnitInput?.value || 'Not selected';
        }

        const purchaseCost = numberValue(costPerPurchaseUnitInput);
        const addMargin = marginFor(purchaseCost, unitsPerPurchase, retailPrice);
        renderMargin(itemPriceMargin, addMargin, sellingUnitInput?.value || purchaseUnitInput?.value || '');

        const wholesaleMargin = marginFor(purchaseCost, 1, wholesalePrice);
        // Wholesale is priced per purchase unit, and a wholesale sale converts
        // by units_per_purchase, so its cost basis is the purchase-unit cost -
        // not the divided figure retail is measured against.
        renderMargin(
            wholesalePriceMargin,
            wholesaleMargin,
            purchaseUnitInput?.value || '',
            'Wholesale markup',
        );
        const showPreviewProfit = (element, margin) => {
            if (!element) return;
            element.textContent = margin
                ? `${formatMoney(margin.profit)} (${margin.percent.toFixed(1)}%)`
                : '\u2014';
            element.dataset.state = margin
                ? (margin.profit > 0 ? 'profit' : margin.profit === 0 ? 'breakeven' : 'loss')
                : 'idle';
        };
        showPreviewProfit(addProductPreviewProfit, addMargin);
        showPreviewProfit(addProductPreviewWholesaleProfit, wholesaleMargin);
        setPriceAboveCostRule(itemPriceInput, addMargin?.unitCost, retailPrice, sellingUnitInput?.value || purchaseUnitInput?.value || '');
        setPriceAboveCostRule(wholesalePriceInput, wholesaleMargin?.unitCost, wholesalePrice, purchaseUnitInput?.value || '');
        if (addProductPreviewSellingUnit) {
            addProductPreviewSellingUnit.textContent = purchaseUnitInput?.value ? sellingUnit : 'Not selected';
        }
        if (addProductPreviewConversion) addProductPreviewConversion.textContent = conversionText;
        if (addProductPreviewInitialStock) {
            addProductPreviewInitialStock.textContent = formatQuantityWithUnit(openingStock, purchaseUnitInput?.value ? sellingUnit : '');
        }
        if (addProductPreviewTargetStock) {
            addProductPreviewTargetStock.textContent = formatQuantityWithUnit(targetStock, purchaseUnitInput?.value ? sellingUnit : '');
        }

        if (addProductPreviewStatus && addItemForm) {
            const isReady = addItemForm.checkValidity();
            const belowCost = [itemPriceInput, wholesalePriceInput].some((input) => input?.validity.customError);
            const sameUnit = Boolean(sellingUnitInput?.validity.customError);
            addProductPreviewStatus.textContent = isReady
                ? 'Ready to save'
                : belowCost ? 'Price is at or below cost'
                    : sameUnit ? 'Selling unit must be different'
                        : 'Complete required fields';
            addProductPreviewStatus.classList.toggle('is-ready', isReady);
            addProductPreviewStatus.classList.toggle('is-incomplete', !isReady);
        }

    };

    /**
     * The question names what is at stake rather than what is about to happen:
     * "Discard changes?" is answerable by someone who has forgotten what they typed,
     * where "Close this window?" is not. Amber, not red - nothing is leaving the
     * shop's records, a form is being abandoned - and Cancel is what holds focus.
     *
     * The wording is the one this page already used for Add Product; what changed is
     * how many windows it covers.
     */
    const confirmDiscardChanges = () => showAccountConfirmDialog({
        title: 'Discard changes?',
        message: 'You have unsaved changes. Closing this window will discard them.',
        confirmText: 'Discard',
        variant: 'warning',
    });

    // showAccountConfirmDialog is declared further down and only called from inside
    // confirmDiscardChanges, which nothing runs until a window is actually closed.
    const discardGuard = installDiscardGuard({
        overlaySelector: '.modal-overlay',
        ask: confirmDiscardChanges,
    });

    const closeModals = async () => {
        if (addItemIsSaving && addItemModal?.classList.contains('active')) {
            return false;
        }
        if (editItemIsSaving && editItemModal?.classList.contains('active')) {
            return false;
        }

        if (addItemModal) {
            addItemModal.classList.remove('active');
            addItemModal.setAttribute('aria-hidden', 'true');
        }
        if (productImportModal) {
            productImportModal.classList.remove('active');
            productImportModal.setAttribute('aria-hidden', 'true');
        }
        if (editItemModal) {
            editItemModal.classList.remove('active');
            editItemModal.setAttribute('aria-hidden', 'true');
        }
        if (productDetailsModal) {
            productDetailsModal.classList.remove('active');
            productDetailsModal.setAttribute('aria-hidden', 'true');
        }
        if (cashierAccountModal) {
            cashierAccountModal.classList.remove('active');
            cashierAccountModal.setAttribute('aria-hidden', 'true');
        }
        if (supplierModal) {
            supplierModal.classList.remove('active', 'supplier-shortcut-mode');
            supplierModal.setAttribute('aria-hidden', 'true');
        }
        if (supplierDetailsModal) {
            supplierDetailsModal.classList.remove('active');
            supplierDetailsModal.setAttribute('aria-hidden', 'true');
        }
        if (customerModal && !customerIsSaving) {
            customerModal.classList.remove('active');
            customerModal.setAttribute('aria-hidden', 'true');
        }
        if (customerDetailsModal) {
            customerDetailsModal.classList.remove('active');
            customerDetailsModal.setAttribute('aria-hidden', 'true');
        }
        if (stockAdjustmentModal) {
            stockAdjustmentModal.classList.remove('active');
            stockAdjustmentModal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('stock-adjustment-modal-open');
        }
        [purchaseOrderModal, purchaseOrderDetailsModal, cancelPurchaseOrderDialog, stockReceivingModal, stockReceiptDetailsModal, saleDetailsModal]
            .forEach((modal) => {
                modal?.classList.remove('active');
                modal?.setAttribute('aria-hidden', 'true');
            });
        document.body.classList.remove('procurement-modal-open');
        if (managerProfileModal) {
            managerProfileModal.classList.remove('active');
            managerProfileModal.setAttribute('aria-hidden', 'true');
        }
        if (inventoryOptionModal) {
            inventoryOptionModal.classList.remove('active');
            inventoryOptionModal.setAttribute('aria-hidden', 'true');
        }
        if (managerExpenseModal) {
            managerExpenseModal.classList.remove('active');
            managerExpenseModal.setAttribute('aria-hidden', 'true');
        }
        [settingsSecurityConfirmModal, settingsEmailModal, settingsPhoneModal, settingsVerifyEmailModal, settingsPasswordModal, settingsMfaModal, settingsMfaDisableModal]
            .forEach((modal) => {
                modal?.classList.remove('active');
                modal?.setAttribute('aria-hidden', 'true');
            });
        pendingSecurityAction = '';
        verifiedSettingsPassword = '';
        supplierShortcutTarget = null;
        inventoryOptionShortcut = null;
        mfaSettingsStage = 'setup';
        mfaSettingsCodes = [];
        document.body.classList.remove('product-editor-modal-open');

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
        if (initialStockPurchaseUnitsInput) initialStockPurchaseUnitsInput.value = '0';
        refreshInventoryOptionDropdowns();

        updateItemSummary();
    };

    const setEditItemFeedback = (message = '', type = '') => {
        if (!editItemFeedback) return;

        editItemFeedback.textContent = message;
        editItemFeedback.className = 'form-feedback';

        if (type) {
            editItemFeedback.classList.add(type);
        }
    };

    const updateEditProductTargetSummary = () => {
        if (!editProductTargetSummary) return;
        const sellingUnit = editItemModal?.dataset.sellingUnit || 'Unit';
        const targetStock = Number(editTargetStockInput?.value || 0);
        editProductTargetSummary.textContent = targetStock > 0
            ? formatQuantityWithUnit(targetStock, sellingUnit)
            : `Not set (${sellingUnit})`;
    };

    // The edit form has no cost field - cost changes through receiving, not
    // here - so the margin is measured against the product's stored cost per
    // selling unit, which is the same figure a sale snapshots.
    const updateEditItemMargin = () => {
        if (!editItemPriceMargin || !editItemModal) return;
        const unitCost = Number(editItemModal.dataset.unitCost || 0);
        const retail = numberValue(editItemPriceInput);
        const sellingUnit = editItemModal.dataset.sellingUnit || '';
        const purchaseCost = Number(editItemModal.dataset.purchaseCost || 0);
        const wholesale = numberValue(editWholesalePriceInput);
        if (unitCost <= 0) {
            editItemPriceMargin.dataset.state = 'idle';
            editItemPriceMargin.textContent = 'No cost recorded yet.';
            editItemPriceInput?.setCustomValidity('');
            editWholesalePriceInput?.setCustomValidity('');
            if (editWholesalePriceMargin) {
                editWholesalePriceMargin.dataset.state = 'idle';
                editWholesalePriceMargin.textContent = '';
            }
            return;
        }
        renderMargin(editItemPriceMargin, marginFor(unitCost, 1, retail), sellingUnit);
        renderMargin(
            editWholesalePriceMargin,
            marginFor(purchaseCost, 1, wholesale),
            editItemModal.dataset.purchaseUnit || '',
            'Wholesale markup',
        );
        // A price that was already below cost when the product was opened stays
        // editable - receiving raises costs on its own, and the name should still
        // be fixable - so only a price the user touches has to clear the cost.
        const unchanged = (value, opened) => Math.round(value * 100) === Math.round(Number(opened || 0) * 100);
        setPriceAboveCostRule(editItemPriceInput, unitCost, retail, sellingUnit,
            unchanged(retail, editItemModal.dataset.openedPrice));
        setPriceAboveCostRule(editWholesalePriceInput, purchaseCost, wholesale, editItemModal.dataset.purchaseUnit || '',
            unchanged(wholesale, editItemModal.dataset.openedWholesale));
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
        if (editWholesalePriceInput) editWholesalePriceInput.value = Number(product.wholesale_price || 0) > 0 ? Number(product.wholesale_price).toFixed(2) : '';
        const purchaseUnit = String(product.purchase_unit || 'Purchase Unit');
        const sellingUnit = String(product.selling_unit || 'Selling Unit');
        if (editWholesalePriceUnitLabel) editWholesalePriceUnitLabel.textContent = `(Optional, per ${purchaseUnit})`;
        if (editTargetStockInput) editTargetStockInput.value = Number(product.target_stock || 0) > 0 ? Number(product.target_stock).toFixed(2) : '';
        editItemModal.dataset.sellingUnit = sellingUnit;
        editItemModal.dataset.unitCost = String(Number(product.cost_per_selling_unit || 0));
        editItemModal.dataset.purchaseCost = String(Number(product.cost_per_purchase_unit || 0));
        editItemModal.dataset.purchaseUnit = purchaseUnit;
        editItemModal.dataset.openedPrice = String(Number(product.price || 0));
        editItemModal.dataset.openedWholesale = String(Number(product.wholesale_price || 0));
        updateEditItemMargin();
        if (editProductCurrentStock) editProductCurrentStock.textContent = formatQuantityWithUnit(product.stock, sellingUnit);
        if (editProductPurchaseUnitValue) editProductPurchaseUnitValue.textContent = purchaseUnit;
        if (editProductSellingUnitValue) editProductSellingUnitValue.textContent = sellingUnit;
        if (editProductConversionValue) editProductConversionValue.textContent = `1 ${purchaseUnit} = ${formatQuantityWithUnit(product.units_per_purchase, sellingUnit)}`;
        if (editRetailPriceUnitLabel) editRetailPriceUnitLabel.textContent = `per ${sellingUnit}`;
        if (editTargetStockUnitLabel) editTargetStockUnitLabel.textContent = `in ${sellingUnit}`;
        updateEditProductTargetSummary();

        setEditItemFeedback();
        editItemModal.classList.add('active');
        editItemModal.setAttribute('aria-hidden', 'false');
        window.setTimeout(() => editItemNameInput?.focus(), 80);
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
        if (cashierAccountModalTitle) cashierAccountModalTitle.textContent = 'Add Cashier';
        if (cashierAccountModalSubtitle) cashierAccountModalSubtitle.textContent = 'Create a user account and assign the appropriate access.';
        setIconButtonLabel(saveCashierAccountBtn, 'Save Cashier');
        if (cashierUsernameInput) cashierUsernameInput.readOnly = false;

        if (cashierAccountFeedback) {
            cashierAccountFeedback.textContent = '';
            cashierAccountFeedback.className = 'form-feedback';
        }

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
        if (cashierAccountModalSubtitle) cashierAccountModalSubtitle.textContent = "Update this user's profile and account access.";
        setIconButtonLabel(saveCashierAccountBtn, 'Save Changes');
        if (cashierFullNameInput) cashierFullNameInput.value = account.full_name || '';
        if (cashierUsernameInput) {
            cashierUsernameInput.value = account.username || '';
            cashierUsernameInput.readOnly = true;
        }
        if (cashierEmailInput) cashierEmailInput.value = account.email || '';
        if (cashierContactNumberInput) cashierContactNumberInput.value = account.contact_number || '';


        if (cashierAccountModal) {
            cashierAccountModal.classList.add('active');
            cashierAccountModal.setAttribute('aria-hidden', 'false');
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

        purchaseOrdersPanel?.classList.remove('active');
        stockReceivingPanel?.classList.remove('active');

        if (salesReportsPanel) {
            salesReportsPanel.classList.remove('active');
        }

        if (wholesaleReportsPanel) {
            wholesaleReportsPanel.classList.remove('active');
        }

        if (suppliersPanel) {
            suppliersPanel.classList.remove('active');
        }

        if (customersPanel) {
            customersPanel.classList.remove('active');
        }

        if (returnReportsPanel) {
            returnReportsPanel.classList.remove('active');
        }

        if (purchaseReportsPanel) {
            purchaseReportsPanel.classList.remove('active');
        }

        if (financialReportPanel) {
            financialReportPanel.classList.remove('active');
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

    const closeProductDetails = () => {
        if (productDetailsModal) {
            productDetailsModal.classList.remove('active');
            productDetailsModal.setAttribute('aria-hidden', 'true');
        }
    };

    const openProductDetails = (product) => {
        if (!productDetailsModal || !productDetailsBody || !product) return;

        const requestedStatus = String(product.status || '').toLowerCase();
        const status = ['active', 'inactive', 'archived'].includes(requestedStatus)
            ? requestedStatus
            : (Number(product.is_archived) === 1 ? 'archived' : (Number(product.is_active) === 1 ? 'active' : 'inactive'));
        const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
        const sellingUnit = String(product.selling_unit || 'unit');
        const purchaseUnit = String(product.purchase_unit || 'unit');
        const wholesalePrice = Number(product.wholesale_price || 0) > 0 ? formatMoney(product.wholesale_price) : '—';
        const barcode = String(product.barcode || '').trim() || '—';
        const supplier = String(product.supplier || '').trim() || '—';
        const stockValue = Math.max(0, Number(product.stock || 0));
        const targetStock = Math.max(0, Number(product.target_stock || 0));
        const stockProgress = targetStock > 0 ? Math.min(100, Math.round((stockValue / targetStock) * 100)) : 0;
        const stockProgressLabel = targetStock <= 0
            ? 'No target stock set'
            : (stockValue >= targetStock
                ? 'Target stock reached'
                : `${formatQuantityWithUnit(targetStock - stockValue, sellingUnit)} needed to reach target`);
        const archivedMarkup = product.archived_at
            ? `<div><dt>Archived</dt><dd>${escapeHtml(formatDateTime(product.archived_at))}</dd></div>`
            : '';

        if (productDetailsName) productDetailsName.textContent = product.name || 'Product';
        if (productDetailsCode) productDetailsCode.textContent = product.product_code || 'No product code';
        if (productDetailsStatus) {
            productDetailsStatus.textContent = statusLabel;
            productDetailsStatus.className = `product-lifecycle-badge ${status}`;
        }
        productDetailsBody.innerHTML = `
            <section class="product-details-overview" aria-label="Price and stock summary">
                <div class="product-details-price-summary">
                    <span>Retail Price</span>
                    <div><strong>${formatMoney(product.price)}</strong><small>per ${escapeHtml(sellingUnit)}</small></div>
                </div>
                <div class="product-details-stock-summary" data-stock-progress="${stockProgress}">
                    <div class="product-details-stock-heading"><span>Available Stock</span><strong>${escapeHtml(formatQuantityWithUnit(stockValue, sellingUnit))}</strong></div>
                    <div class="product-details-stock-track" aria-hidden="true"><span></span></div>
                    <div class="product-details-stock-meta"><span>${escapeHtml(stockProgressLabel)}</span><span>Target: ${escapeHtml(formatQuantityWithUnit(targetStock, sellingUnit))}</span></div>
                </div>
            </section>
            <div class="product-details-grid">
                <section class="product-details-section">
                    <h3>Product Information</h3>
                    <dl>
                        <div><dt>Category</dt><dd>${escapeHtml(product.category || '—')}</dd></div>
                        <div><dt>Supplier</dt><dd>${escapeHtml(supplier)}</dd></div>
                        <div><dt>Barcode</dt><dd>${escapeHtml(barcode)}</dd></div>
                        <div><dt>Created</dt><dd>${escapeHtml(formatDateTime(product.created_at))}</dd></div>
                        ${archivedMarkup}
                    </dl>
                </section>
                <section class="product-details-section">
                    <h3>Pricing &amp; Unit Setup</h3>
                    <dl>
                        <div><dt>Wholesale Price</dt><dd>${wholesalePrice}${wholesalePrice === '—' ? '' : ` / ${escapeHtml(purchaseUnit)}`}</dd></div>
                        <div><dt>Purchase Cost</dt><dd>${formatMoney(product.cost_per_purchase_unit)} / ${escapeHtml(purchaseUnit)}</dd></div>
                        <div><dt>Purchase Unit</dt><dd>${escapeHtml(purchaseUnit)}</dd></div>
                        <div><dt>Selling Unit</dt><dd>${escapeHtml(sellingUnit)}</dd></div>
                        <div><dt>Unit Conversion</dt><dd>1 ${escapeHtml(purchaseUnit)} = ${escapeHtml(formatQuantityWithUnit(product.units_per_purchase, sellingUnit))}</dd></div>
                    </dl>
                </section>
            </div>
        `;
        // Set via the CSSOM (not baked into the innerHTML string above) so this
        // dynamic value works under a style-src CSP without 'unsafe-inline'.
        productDetailsBody.querySelector('.product-details-stock-summary')
            ?.style.setProperty('--product-stock-progress', `${stockProgress}%`);

        productDetailsModal.dataset.productId = String(product.id || '');
        if (editProductFromDetails) editProductFromDetails.hidden = status === 'archived';
        productDetailsModal.classList.add('active');
        productDetailsModal.setAttribute('aria-hidden', 'false');
        closeProductDetailsModal?.focus();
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

    let selectedProductImportFile = null;
    let productImportCanCommit = false;
    let productImportIsImporting = false;
    let productImportRequestVersion = 0;

    const setProductImportFeedback = (message = '', type = '') => {
        if (!productImportFeedback) return;
        productImportFeedback.textContent = message;
        productImportFeedback.className = 'form-feedback';
        if (type) productImportFeedback.classList.add(type);
    };

    const resetProductImport = () => {
        productImportRequestVersion++;
        selectedProductImportFile = null;
        productImportCanCommit = false;
        if (productImportFile) productImportFile.value = '';
        productImportDropzone?.classList.remove('file-selected');
        productImportModal?.removeAttribute('aria-busy');
        if (productImportDropTitle) productImportDropTitle.textContent = 'Upload your completed CSV';
        if (productImportFileName) productImportFileName.textContent = 'Drag and drop your file here';
        if (productImportBrowseLabel) productImportBrowseLabel.textContent = 'Browse CSV';
        if (productImportProgress) productImportProgress.hidden = true;
        if (productImportResults) {
            productImportResults.hidden = true;
            productImportResults.classList.remove('import-ready', 'import-has-errors');
        }
        if (productImportFileErrors) {
            productImportFileErrors.hidden = true;
            productImportFileErrors.innerHTML = '';
        }
        if (productImportPreviewBody) productImportPreviewBody.innerHTML = '';
        if (confirmProductImport) {
            confirmProductImport.disabled = true;
            setIconButtonLabel(confirmProductImport, 'Import Products');
        }
        setProductImportFeedback();
    };

    const closeProductImportDialog = (force = false) => {
        if (!productImportModal || (productImportIsImporting && !force)) return;
        productImportModal.classList.remove('active');
        productImportModal.setAttribute('aria-hidden', 'true');
        resetProductImport();
    };

    const renderProductImportResult = (result = {}) => {
        const summary = result.summary || {};
        const rows = Array.isArray(result.rows) ? result.rows : [];
        const fileErrors = Array.isArray(result.file_errors) ? result.file_errors : [];
        if (productImportTotal) productImportTotal.textContent = Number(summary.total || 0).toLocaleString();
        if (productImportValid) productImportValid.textContent = Number(summary.valid || 0).toLocaleString();
        if (productImportInvalid) productImportInvalid.textContent = Number(summary.invalid || 0).toLocaleString();
        if (productImportDuplicates) productImportDuplicates.textContent = Number(summary.duplicates || 0).toLocaleString();

        if (productImportFileErrors) {
            productImportFileErrors.hidden = fileErrors.length === 0;
            productImportFileErrors.innerHTML = fileErrors.length > 0
                ? `<ul>${fileErrors.map((error) => `<li>${escapeHtml(error)}</li>`).join('')}</ul>`
                : '';
        }

        if (productImportPreviewWrap) productImportPreviewWrap.hidden = rows.length === 0;
        if (productImportPreviewBody) {
            productImportPreviewBody.innerHTML = rows.map((row) => {
                const errors = Array.isArray(row.errors) ? row.errors : [];
                const status = errors.length > 0
                    ? `<span class="import-validation-error">${errors.map(escapeHtml).join('<br>')}</span>`
                    : '<span class="import-validation-ok">Ready to import</span>';
                const openingStock = Number(row.initial_stock || 0);
                const retailPrice = Number(row.retail_price || 0) > 0
                    ? escapeHtml(formatMoney(row.retail_price))
                    : '&mdash;';
                return `
                    <tr class="${errors.length > 0 ? 'import-row-invalid' : ''}">
                        <td>${escapeHtml(row.row_number)}</td>
                        <td>${escapeHtml(row.name || '—')}</td>
                        <td>${escapeHtml(row.category || '—')}</td>
                        <td>${escapeHtml(row.supplier || '—')}</td>
                        <td>${retailPrice}</td>
                        <td>${escapeHtml(formatQuantityWithUnit(openingStock, row.selling_unit || ''))}</td>
                        <td>${status}</td>
                    </tr>`;
            }).join('');
        }

        if (productImportResults) productImportResults.hidden = false;
        productImportCanCommit = Boolean(result.valid) && rows.length > 0;
        productImportResults?.classList.toggle('import-ready', productImportCanCommit);
        productImportResults?.classList.toggle('import-has-errors', !productImportCanCommit);
        if (confirmProductImport) confirmProductImport.disabled = !productImportCanCommit;
        if (!productImportCanCommit) {
            setProductImportFeedback('Fix every validation error and upload the corrected CSV again. Nothing has been imported.', 'error');
        } else {
            setProductImportFeedback('All rows passed validation. You can now import the products.', 'success');
        }
    };

    const previewProductImport = async (file) => {
        if (!file) return;
        const extension = String(file.name || '').split('.').pop().toLowerCase();
        if (extension !== 'csv') {
            resetProductImport();
            setProductImportFeedback('Only .csv files are allowed.', 'error');
            return;
        }
        if (file.size <= 0 || file.size > 5 * 1024 * 1024) {
            resetProductImport();
            setProductImportFeedback(file.size <= 0 ? 'The CSV file is empty.' : 'The CSV file is larger than 5 MB.', 'error');
            return;
        }

        const requestVersion = ++productImportRequestVersion;
        selectedProductImportFile = file;
        productImportCanCommit = false;
        productImportDropzone?.classList.add('file-selected');
        productImportModal?.setAttribute('aria-busy', 'true');
        if (productImportFileName) productImportFileName.textContent = file.name;
        if (productImportDropTitle) productImportDropTitle.textContent = 'Selected CSV file';
        if (productImportBrowseLabel) productImportBrowseLabel.textContent = 'Choose another file';
        if (productImportResults) productImportResults.hidden = true;
        if (productImportProgress) productImportProgress.hidden = false;
        if (confirmProductImport) confirmProductImport.disabled = true;
        setProductImportFeedback();

        const formData = new FormData();
        formData.append('file', file, file.name);
        try {
            const response = await fetch('api/products/import_preview.php', { method: 'POST', body: formData });
            const result = await response.json();
            if (requestVersion !== productImportRequestVersion) return;
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to validate the CSV file.');
            renderProductImportResult(result);
        } catch (error) {
            if (requestVersion !== productImportRequestVersion) return;
            selectedProductImportFile = null;
            setProductImportFeedback(error.message || 'Unable to validate the CSV file.', 'error');
        } finally {
            if (requestVersion === productImportRequestVersion) {
                if (productImportProgress) productImportProgress.hidden = true;
                productImportModal?.removeAttribute('aria-busy');
            }
        }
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

    const setSelectOptions = (select, names, placeholder, addAction = null) => {
        if (!select) return;
        const current = select.value;
        const isAddActionSelected = Boolean(addAction && current === addAction.value);
        const normalized = sortUniqueNames(names);
        if (current && !isAddActionSelected && !normalized.includes(current)) normalized.push(current);
        const finalNames = sortUniqueNames(normalized);
        select.innerHTML = '';
        const emptyOption = document.createElement('option');
        emptyOption.value = '';
        emptyOption.textContent = placeholder;
        select.appendChild(emptyOption);
        if (addAction) {
            const actionOption = document.createElement('option');
            actionOption.value = addAction.value;
            actionOption.textContent = addAction.label;
            select.appendChild(actionOption);
        }
        finalNames.forEach((name) => {
            const option = document.createElement('option');
            option.value = name;
            option.textContent = name;
            select.appendChild(option);
        });
        select.value = isAddActionSelected ? (select.dataset.lastValidValue || '') : (current || '');
        select.dataset.lastValidValue = select.value;
    };

    const refreshInventoryOptionDropdowns = () => {
        setSelectOptions(itemCategoryInput, getInventoryOptionNames('category'), 'Select category', {
            value: '__add_category__',
            label: '+ Add Category',
        });
        setSelectOptions(editItemCategoryInput, getInventoryOptionNames('category'), 'Select category');
        setSelectOptions(purchaseUnitInput, getInventoryOptionNames('unit'), 'Select purchase unit', {
            value: '__add_unit__',
            label: '+ Add Unit',
        });
        setSelectOptions(sellingUnitInput, getInventoryOptionNames('unit'), 'Select selling unit', {
            value: '__add_unit__',
            label: '+ Add Unit',
        });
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

    const renderInventoryOptions = (type = activeInventoryOptionsTab, { preserveLimit = false } = {}) => {
        const tableBody = getInventoryOptionTableBody(type);
        if (!tableBody) return;
        if (!preserveLimit) tableBody.closest('.inventory-options-table-wrap')?.scrollTo({ top: 0 });
        const rows = inventoryOptionsCache[type] || [];
        const query = (getInventoryOptionSearch(type)?.value || '').trim().toLowerCase();
        const filtered = rows.filter((row) => row.name.toLowerCase().includes(query));
        const batch = lazyTableSlice(`inventory-${type}`, filtered, preserveLimit);
        const isCategory = type === 'category';
        const isDirectory = isCategory || type === 'unit';
        const label = inventoryOptionLabel(type);
        const singularLabel = label.toLowerCase();
        const pluralLabel = inventoryOptionPlural(type);
        const optionIcon = isCategory ? 'icon-tags' : 'icon-ruler';
        const optionDescriptor = isCategory ? 'Inventory category' : 'Product unit';
        inventoryOptionsTabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.inventoryOptionsTab === type));

        if (isDirectory) {
            const usedCount = rows.filter((row) => Number(row.used_count || 0) > 0).length;
            const totalElement = isCategory ? categoryTotalCount : unitTotalCount;
            const usedElement = isCategory ? categoryUsedCount : unitUsedCount;
            const unusedElement = isCategory ? categoryUnusedCount : unitUnusedCount;
            const statusElement = isCategory ? categoryOptionsStatus : unitOptionsStatus;
            if (totalElement) totalElement.textContent = formatQuantity(rows.length);
            if (usedElement) usedElement.textContent = formatQuantity(usedCount);
            if (unusedElement) unusedElement.textContent = formatQuantity(Math.max(0, rows.length - usedCount));
            if (statusElement) {
                const resultLabel = filtered.length === 1 ? singularLabel : pluralLabel;
                statusElement.textContent = query
                    ? `Showing ${formatQuantity(filtered.length)} matching ${resultLabel}`
                    : `Showing ${formatQuantity(filtered.length)} ${resultLabel}`;
            }
        }

        const addLabel = openInventoryOptionModalButtons[type]?.querySelector('span');
        if (addLabel) addLabel.textContent = `Add ${label}`;

        if (!filtered.length) {
            tableBody.innerHTML = `<tr><td colspan="${isDirectory ? 4 : 3}" class="products-table-empty">No ${escapeHtml(pluralLabel)} found.</td></tr>`;
            return;
        }

        tableBody.innerHTML = batch.visibleRows.map((row) => isDirectory ? `
            <tr data-inventory-option-id="${escapeHtml(row.id)}">
                <td>
                    <div class="category-name-cell">
                        <span class="category-row-icon" aria-hidden="true"><svg><use href="#${optionIcon}"></use></svg></span>
                        <span><strong>${escapeHtml(row.name)}</strong><small>${optionDescriptor}</small></span>
                    </div>
                </td>
                <td><button type="button" class="inventory-option-products-link category-products-link" data-inventory-option-products="${escapeHtml(row.id)}"><strong>${Number(row.used_count || 0)}</strong><span>${Number(row.used_count || 0) === 1 ? 'product' : 'products'}</span></button></td>
                <td><span class="category-usage-status ${Number(row.used_count || 0) > 0 ? 'is-used' : 'is-unused'}">${Number(row.used_count || 0) > 0 ? 'In Use' : 'Unused'}</span></td>
                <td class="inventory-options-actions-cell category-actions-cell">
                    <div class="category-row-actions">
                        <button type="button" class="category-action-btn edit" data-inventory-option-action="edit" title="${Number(row.used_count || 0) > 0 ? `Rename ${singularLabel} \u00b7 its ${Number(row.used_count)} ${Number(row.used_count) === 1 ? 'product follows' : 'products follow'}` : `Rename ${singularLabel}`}"><svg aria-hidden="true"><use href="#icon-pencil"></use></svg><span>Edit</span></button>
                        <button type="button" class="category-action-btn delete" data-inventory-option-action="delete"${Number(row.used_count || 0) > 0 ? ` disabled title="Remove linked products before deleting this ${singularLabel}"` : ` title="Delete ${singularLabel}"`}><svg aria-hidden="true"><use href="#icon-trash"></use></svg><span>Delete</span></button>
                    </div>
                </td>
            </tr>
        ` : `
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
        `).join('') + (batch.hasMore ? lazyTableLoaderRow(isDirectory ? 4 : 3) : '');

        if (type === 'category') window.requestAnimationFrame(maybeLoadCategoriesFromPageScroll);
        if (type === 'unit') window.requestAnimationFrame(maybeLoadUnitsFromPageScroll);
    };

    const maybeLoadCategoriesFromPageScroll = () => {
        if (!document.body.classList.contains('inventory-categories-page-active')) return;
        const tableBody = inventoryOptionsTableBodies.category;
        const loaderRow = tableBody?.querySelector('.table-lazy-load-row');
        if (!loaderRow || loaderRow.getBoundingClientRect().top > window.innerHeight + 120) return;

        const query = (getInventoryOptionSearch('category')?.value || '').trim().toLowerCase();
        const totalRows = (inventoryOptionsCache.category || [])
            .filter((row) => row.name.toLowerCase().includes(query)).length;
        loadNextTableBatch('inventory-category', totalRows, () => renderInventoryOptions('category', { preserveLimit: true }));
    };

    const maybeLoadUnitsFromPageScroll = () => {
        if (!document.body.classList.contains('inventory-units-page-active')) return;
        const tableBody = inventoryOptionsTableBodies.unit;
        const loaderRow = tableBody?.querySelector('.table-lazy-load-row');
        if (!loaderRow || loaderRow.getBoundingClientRect().top > window.innerHeight + 120) return;

        const query = (getInventoryOptionSearch('unit')?.value || '').trim().toLowerCase();
        const totalRows = (inventoryOptionsCache.unit || [])
            .filter((row) => row.name.toLowerCase().includes(query)).length;
        loadNextTableBatch('inventory-unit', totalRows, () => renderInventoryOptions('unit', { preserveLimit: true }));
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
        const loadController = startLatestManagerLoad('inventory-options');
        try {
            const response = await fetch('api/inventory_options/list.php', {
                credentials: 'same-origin',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('inventory-options', loadController)) return;

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load inventory options.');
            }

            inventoryOptionsCache = {
                category: Array.isArray(result.categories) ? result.categories : [],
                unit: Array.isArray(result.units) ? result.units : [],
            };
        } catch (error) {
            if (isCancelledManagerLoad(error, 'inventory-options', loadController)) return;
            inventoryOptionsCache = {
                category: sortUniqueNames(fallbackInventoryOptionNames.category).map((name, index) => ({ id: `fallback-category-${index}`, name, used_count: 0 })),
                unit: sortUniqueNames(fallbackInventoryOptionNames.unit).map((name, index) => ({ id: `fallback-unit-${index}`, name, used_count: 0 })),
            };
        }

        if (!finishLatestManagerLoad('inventory-options', loadController)) return;

        if (!skipRender) {
            renderInventoryOptions();
        }
        refreshInventoryOptionDropdowns();
    };

    const closeInventoryOptionEditor = ({ preserveShortcut = false } = {}) => {
        if (inventoryOptionModal) {
            inventoryOptionModal.classList.remove('active');
            inventoryOptionModal.setAttribute('aria-hidden', 'true');
        }
        if (managerExpenseModal) {
            managerExpenseModal.classList.remove('active');
            managerExpenseModal.setAttribute('aria-hidden', 'true');
        }
        if (expenseVoidModal) {
            expenseVoidModal.classList.remove('active');
            expenseVoidModal.setAttribute('aria-hidden', 'true');
        }
        pendingVoidExpense = null;

        if (!preserveShortcut && inventoryOptionShortcut) {
            const { select, previousValue } = inventoryOptionShortcut;
            if (select) {
                select.value = previousValue || '';
                select.dataset.lastValidValue = select.value;
            }
            inventoryOptionShortcut = null;
            updateItemSummary();
        }
    };

    const openInventoryOptionEditor = (option = null) => {
        if (!inventoryOptionModal || !inventoryOptionForm) return;
        const label = inventoryOptionLabel(activeInventoryOptionsTab);
        const isUnit = activeInventoryOptionsTab === 'unit';
        const isEditing = Boolean(option);
        inventoryOptionForm.reset();
        if (inventoryOptionIdInput) inventoryOptionIdInput.value = option?.id || '';
        if (inventoryOptionTypeInput) inventoryOptionTypeInput.value = activeInventoryOptionsTab;
        if (inventoryOptionNameInput) {
            inventoryOptionNameInput.value = option?.name || '';
            inventoryOptionNameInput.placeholder = isUnit ? 'Example: Piece or Box' : 'Example: Electrical Supplies';
        }
        if (inventoryOptionModalTitle) inventoryOptionModalTitle.textContent = `${isEditing ? 'Edit' : 'Add'} ${label}`;
        if (inventoryOptionModalSubtitle) {
            inventoryOptionModalSubtitle.textContent = isEditing
                ? `Update this ${label.toLowerCase()}. Linked products will be updated automatically.`
                : isUnit
                    ? 'Create a unit used when purchasing or selling products.'
                    : 'Create a category to keep similar products together.';
        }
        if (inventoryOptionModalIcon) inventoryOptionModalIcon.setAttribute('href', isUnit ? '#icon-ruler' : '#icon-tags');
        if (inventoryOptionNameLabel) inventoryOptionNameLabel.textContent = `${label} Name`;
        if (inventoryOptionNameHelper) {
            inventoryOptionNameHelper.textContent = isUnit
                ? 'Use a short, singular name such as Piece, Box, or Meter.'
                : 'Use a clear name that staff can recognize quickly.';
        }
        if (saveInventoryOptionBtn) setIconButtonLabel(saveInventoryOptionBtn, isEditing ? 'Save Changes' : `Save ${label}`);
        setInventoryOptionFeedback();
        inventoryOptionModal.classList.add('active');
        inventoryOptionModal.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => inventoryOptionNameInput?.focus());
    };

    const handleInventoryOptionShortcut = (select, type, actionValue) => {
        if (!select) return;

        if (select.value !== actionValue) {
            select.dataset.lastValidValue = select.value;
            return;
        }

        const previousValue = select.dataset.lastValidValue || '';
        select.value = previousValue;
        inventoryOptionShortcut = { select, type, previousValue };
        activeInventoryOptionsTab = type;
        updateItemSummary();
        openInventoryOptionEditor();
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

        const isEditing = Boolean(payload.id);
        if (saveInventoryOptionBtn) {
            saveInventoryOptionBtn.disabled = true;
            setIconButtonLabel(saveInventoryOptionBtn, 'Saving...');
        }
        if (cancelInventoryOptionModal) cancelInventoryOptionModal.disabled = true;
        if (closeInventoryOptionModal) closeInventoryOptionModal.disabled = true;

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

            const shortcut = inventoryOptionShortcut;
            closeInventoryOptionEditor({ preserveShortcut: true });
            await loadInventoryOptions();

            // A rename rewrote the products, so the copy this page is holding is a
            // version behind: its rows still say the old name while the filters beside
            // them say the new one, and nothing matches. The server says how many it
            // moved, so there is no guessing whether this is needed.
            if (Number(result.products_updated || 0) > 0) {
                await loadProducts();
            }

            if (shortcut && shortcut.type === payload.option_type && shortcut.select) {
                const hasSavedOption = Array.from(shortcut.select.options)
                    .some((option) => option.value === payload.name);

                if (!hasSavedOption) {
                    const savedOption = document.createElement('option');
                    savedOption.value = payload.name;
                    savedOption.textContent = payload.name;
                    const addOption = Array.from(shortcut.select.options)
                        .find((option) => option.value.startsWith('__add_'));
                    shortcut.select.insertBefore(savedOption, addOption?.nextSibling || null);
                }

                shortcut.select.value = payload.name;
                shortcut.select.dataset.lastValidValue = payload.name;
                inventoryOptionShortcut = null;
                updateItemSummary();
            }

            showManagerToast(result.message || `${label} saved.`, 'success');
        } catch (error) {
            setInventoryOptionFeedback(error.message || `Failed to save ${label.toLowerCase()}.`, 'error');
        } finally {
            if (saveInventoryOptionBtn) {
                saveInventoryOptionBtn.disabled = false;
                setIconButtonLabel(saveInventoryOptionBtn, isEditing ? 'Save Changes' : `Save ${label}`);
            }
            if (cancelInventoryOptionModal) cancelInventoryOptionModal.disabled = false;
            if (closeInventoryOptionModal) closeInventoryOptionModal.disabled = false;
        }
    };

    const deleteInventoryOption = async (option) => {
        if (!option) return;
        const label = inventoryOptionLabel(activeInventoryOptionsTab);

        if (Number(option.used_count || 0) > 0) {
            showManagerToast(`Cannot delete ${label.toLowerCase()} because it is used by products.`, 'error');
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
            showManagerToast(`${label} deleted.`, 'success');
        } catch (error) {
            showManagerToast(error.message || `Failed to delete ${label.toLowerCase()}.`, 'error');
        }
    };

    const updateManagerHeaderDate = () => {
        if (!managerHeaderDate) return;

        managerHeaderDate.textContent = new Date().toLocaleString('en-PH', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const applyManagerTheme = (theme) => {
        const normalized = theme === 'light' ? 'light' : 'dark';
        document.body.classList.toggle('light-mode', normalized === 'light');
        localStorage.setItem('forgecastManagerTheme', normalized);

        if (managerThemeLabel) {
            managerThemeLabel.textContent = normalized === 'light' ? 'Light Mode' : 'Dark Mode';
        }

        managerThemeIcon?.setAttribute('href', normalized === 'light' ? '#icon-sun' : '#icon-moon');
        toggleManagerThemeBtn?.classList.toggle('active', normalized === 'light');
        toggleManagerThemeBtn?.setAttribute('aria-pressed', normalized === 'light' ? 'true' : 'false');
    };

    applyManagerTheme(localStorage.getItem('forgecastManagerTheme') || 'dark');

    const closeManagerUserDropdown = () => {
        if (!managerUserDropdown || !managerUserMenuBtn) return;

        managerUserDropdown.hidden = true;
        managerUserMenuBtn.setAttribute('aria-expanded', 'false');
        managerUserMenuBtn.closest('.manager-user-menu')?.classList.remove('is-open');
    };

    const toggleManagerUserDropdown = () => {
        if (!managerUserDropdown || !managerUserMenuBtn) return;

        const isOpen = !managerUserDropdown.hidden;
        managerUserDropdown.hidden = isOpen;
        managerUserMenuBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        managerUserMenuBtn.closest('.manager-user-menu')?.classList.toggle('is-open', !isOpen);
        if (!isOpen) {
            window.requestAnimationFrame(() => managerUserDropdown.querySelector('[role="menuitem"]')?.focus());
        }
    };

    let managerNotifications = [];
    let managerNotificationUnreadCount = 0;
    let managerNotificationsLoading = false;

    const updateNotificationBadge = () => {
        if (!managerNotificationBadge) return;
        managerNotificationBadge.hidden = managerNotificationUnreadCount <= 0;
        managerNotificationBadge.textContent = managerNotificationUnreadCount > 99 ? '99+' : String(managerNotificationUnreadCount);
        managerNotificationBtn?.setAttribute('aria-label', managerNotificationUnreadCount > 0
            ? `Notifications, ${managerNotificationUnreadCount} unread`
            : 'Notifications');
        if (markAllNotificationsRead) markAllNotificationsRead.disabled = managerNotificationUnreadCount <= 0;
        if (clearManagerNotifications) clearManagerNotifications.disabled = managerNotifications.length <= 0;
    };

    const renderManagerNotifications = () => {
        updateNotificationBadge();
        if (!managerNotificationList) return;

        if (!managerNotifications.length) {
            managerNotificationList.innerHTML = '<div class="manager-notification-empty">You have no notifications.</div>';
            return;
        }

        managerNotificationList.innerHTML = managerNotifications.map((notification) => `
            <button type="button" class="manager-notification-item${notification.is_read ? '' : ' unread'}" data-notification-id="${Number(notification.id)}">
                <span class="manager-notification-severity ${escapeHtml(notification.severity || 'info')}" aria-hidden="true"></span>
                <span class="manager-notification-copy">
                    <strong>${escapeHtml(notification.title || 'Notification')}</strong>
                    <span>${escapeHtml(notification.message || '')}</span>
                    <time datetime="${escapeHtml(notification.created_at || '')}">${escapeHtml(formatNotificationTime(notification.created_at))}</time>
                </span>
            </button>
        `).join('');
    };

    const loadManagerNotifications = async () => {
        if (managerNotificationsLoading || !managerNotificationList) return;
        managerNotificationsLoading = true;

        try {
            const response = await fetch('api/notifications/list.php?limit=20', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load notifications.');
            }

            managerNotifications = Array.isArray(result.notifications) ? result.notifications : [];
            managerNotificationUnreadCount = Math.max(0, Number(result.unread_count || 0));
            renderManagerNotifications();
        } catch (error) {
            if (!managerNotifications.length) {
                managerNotificationList.innerHTML = `<div class="manager-notification-empty manager-load-error"><span>${escapeHtml(error.message || 'Unable to load notifications.')}</span>${managerRetryButtonMarkup('notifications')}</div>`;
            }
        } finally {
            managerNotificationsLoading = false;
        }
    };

    const closeManagerNotificationDropdown = () => {
        if (!managerNotificationDropdown || !managerNotificationBtn) return;
        managerNotificationDropdown.hidden = true;
        managerNotificationBtn.setAttribute('aria-expanded', 'false');
    };

    const toggleManagerNotificationDropdown = () => {
        if (!managerNotificationDropdown || !managerNotificationBtn) return;
        const willOpen = managerNotificationDropdown.hidden;
        managerNotificationDropdown.hidden = !willOpen;
        managerNotificationBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (willOpen) {
            closeManagerUserDropdown();
            void loadManagerNotifications();
        }
    };

    const markNotificationRead = async (notificationId) => {
        const notification = managerNotifications.find((item) => Number(item.id) === Number(notificationId));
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
        managerNotificationUnreadCount = Math.max(0, managerNotificationUnreadCount - 1);
        renderManagerNotifications();
    };

    // The receiving table loads after the section opens, so the row will not
    // exist yet. Watch for it briefly instead of guessing at a delay.
    const revealReceivableOrder = (orderId) => {
        if (!orderId || !receivableOrdersTableBody) return;
        const deadline = Date.now() + 4000;

        const attempt = () => {
            const row = receivableOrdersTableBody
                .querySelector(`[data-receive-po="${orderId}"]`)?.closest('tr');
            if (!row) {
                if (Date.now() < deadline) window.setTimeout(attempt, 120);
                return;
            }
            row.scrollIntoView({ block: 'center', behavior: 'smooth' });
            row.classList.add('procurement-row-flagged');
            window.setTimeout(() => row.classList.remove('procurement-row-flagged'), 2600);
        };

        attempt();
    };

    const navigateFromNotification = (notification) => {
        closeManagerNotificationDropdown();

        if (notification.destination === 'stock-receiving') {
            document.querySelector('.menu-item[data-section="stock-receiving"]')?.click();
            revealReceivableOrder(Number(notification.entity_id || 0));
            return;
        }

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
        return role === 'manager' ? 'Manager' : 'Cashier';
    };

    const getProfileInitials = (name = '', username = '') => {
        const source = String(name || username || 'Manager').trim();
        const parts = source.split(/\s+/).filter(Boolean);

        if (parts.length >= 2) {
            return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
        }

        return source.slice(0, 2).toUpperCase();
    };

    const updateManagerIdentity = (profile = {}) => {
        const name = profile.full_name || profile.username || 'Manager';
        const initials = getProfileInitials(name, profile.username);
        const role = formatRoleLabel(profile.role || 'manager');
        const email = profile.email || `${profile.username || 'manager'}@forgecast.local`;

        currentManagerUser = { ...currentManagerUser, ...profile };
        if (managerAvatarInitial) managerAvatarInitial.textContent = initials;
        if (managerDropdownAvatarInitial) managerDropdownAvatarInitial.textContent = initials;
        if (managerProfileAvatarPreview) managerProfileAvatarPreview.textContent = initials;
        if (managerProfileName) managerProfileName.textContent = name;
        if (managerProfileRole) managerProfileRole.textContent = role;
        if (managerDropdownName) managerDropdownName.textContent = name;
        if (managerDropdownEmail) managerDropdownEmail.textContent = email;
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
        const profile = currentManagerUser || {};
        const email = String(profile.email || '').trim();
        const phone = String(profile.contact_number || '').trim();
        const verified = Boolean(profile.email_verified || profile.email_verified_at);

        if (settingsSecurityEmail) settingsSecurityEmail.textContent = email || 'No email address';
        if (settingsSecurityPhone) settingsSecurityPhone.textContent = phone || 'No phone number';
        if (settingsPasswordChanged) settingsPasswordChanged.textContent = `Last changed ${formatSecurityDate(profile.password_changed_at)}`;
        const mfaEnabled = Boolean(profile.mfa_enabled);
        const backupLeft = Number(profile.mfa_backup_codes_remaining || 0);
        if (settingsMfaBadge) {
            settingsMfaBadge.textContent = mfaEnabled ? 'On' : 'Off';
            settingsMfaBadge.classList.toggle('is-verified', mfaEnabled);
            settingsMfaBadge.classList.toggle('is-needed', !mfaEnabled);
        }
        if (settingsMfaStatus) {
            settingsMfaStatus.textContent = mfaEnabled
                ? `Sign-in asks for a code from your phone. ${backupLeft} backup ${backupLeft === 1 ? 'code' : 'codes'} left.`
                : 'Sign-in asks only for your password. Add a code from your phone for extra protection.';
        }
        if (setupSettingsMfaBtn) setupSettingsMfaBtn.hidden = mfaEnabled;
        [newSettingsMfaCodesBtn, settingsMfaDivider, disableSettingsMfaBtn].forEach((element) => { if (element) element.hidden = !mfaEnabled; });
        if (updateSettingsPhoneBtn) updateSettingsPhoneBtn.textContent = phone ? 'Update' : 'Add';
        if (verifySettingsEmailBtn) verifySettingsEmailBtn.hidden = verified || !email;
        if (settingsEmailVerificationBadge) {
            settingsEmailVerificationBadge.textContent = verified ? 'Verified' : 'Verification needed';
            settingsEmailVerificationBadge.classList.toggle('is-verified', verified);
            settingsEmailVerificationBadge.classList.toggle('is-needed', !verified);
        }
    }

    /**
     * Which areas each section is showing, so a sale does not reload the supplier
     * list. The names are the ones api/dashboard/changes.php reports.
     */
    const SECTION_SOURCES = {
        dashboard: ['sales', 'returns', 'expenses', 'products'],
        products: ['products'],
        'critical-item': ['products'],
        'movement-history': ['products'],
        'purchase-orders': ['purchase_orders'],
        'stock-receiving': ['purchase_orders', 'stock_receipts'],
        'sales-reports': ['sales', 'returns'],
        'wholesale-reports': ['sales', 'returns'],
        'return-reports': ['returns'],
        'purchase-reports': ['stock_receipts'],
        // a sale, a return or an expense all move the statement
        'financial-reports': ['sales', 'returns', 'expenses'],
        expenses: ['expenses'],
        customers: ['customers'],
        suppliers: ['suppliers'],
        accounts: ['users'],
        'inventory-categories': ['inventory_options', 'products'],
        'inventory-units': ['inventory_options', 'products'],
    };

    const SECTION_RELOADERS = {
        dashboard: () => { void loadDashboard(); },
        products: () => { void loadProducts(); },
        'critical-item': () => { void loadProducts(); },
        'movement-history': () => { loadMovementHistory(); },
        'purchase-orders': () => { void loadPurchaseOrders(); },
        'stock-receiving': () => { void loadPurchaseOrders({ unfiltered: true }); void loadReceivingReceiptCount(); },
        'sales-reports': () => { void loadSalesReport(); },
        'wholesale-reports': () => { void loadWholesaleReport(); },
        'return-reports': () => { void loadReturnReport(); },
        'purchase-reports': () => { void loadPurchaseReport(); },
        'financial-reports': () => { void loadFinancialReport(); },
        expenses: () => { void loadExpenses(); },
        customers: () => { void loadCustomers(); },
        suppliers: () => { void loadSuppliers(); },
        accounts: () => { void loadAccounts(); },
        'inventory-categories': () => { void loadInventoryOptions(); },
        'inventory-units': () => { void loadInventoryOptions(); },
    };

    let lastChangeMarkers = null;
    const staleSections = new Set();
    let changeWatchRunning = false;

    const openManagerSection = () => document.querySelector('.menu-item.active')?.dataset.section || '';

    /**
     * A reload rebuilds a table from its first page, which would throw away a
     * half-finished job: a dialog that is open, a row scrolled to well down a long
     * list, or a report paged past the first. The section is marked stale instead
     * and reloaded once the view is its own again.
     */
    const canReloadSectionNow = (section) => {
        if (document.hidden) return false;
        if (document.querySelector('.modal-overlay.active, .cashier-profile-overlay.active')) return false;
        // An open window already stopped this a line ago, so what is left to ask
        // about is the settings form, which is not in a window.
        if (hasUnsavedSettingsChanges()) return false;
        if ([...lazyTableLimits.values()].some((limit) => limit > stockBatchSize)) return false;
        const pages = {
            'sales-reports': salesReportPage,
            'wholesale-reports': wholesaleReportPage,
            'return-reports': returnReportPage,
            'purchase-reports': purchaseReportPage,
            'movement-history': movementHistoryPage,
        };
        if ((pages[section] || 1) > 1) return false;
        return true;
    };

    const reloadStaleSections = () => {
        const section = openManagerSection();
        if (!staleSections.has(section) || !canReloadSectionNow(section)) return;
        staleSections.delete(section);
        SECTION_RELOADERS[section]?.();
    };

    const watchForChanges = async () => {
        if (changeWatchRunning || document.hidden) return;
        changeWatchRunning = true;

        try {
            const response = await fetch('api/dashboard/changes.php', {
                credentials: 'same-origin',
                cache: 'no-store',
            });
            const result = await response.json();
            if (!response.ok || !result.success || typeof result.markers !== 'object') return;

            const markers = result.markers;
            if (lastChangeMarkers === null) {
                // the first answer is only a starting point; nothing is stale yet
                lastChangeMarkers = markers;
                return;
            }

            const moved = Object.keys(markers).filter((area) => markers[area] !== lastChangeMarkers[area]);
            lastChangeMarkers = markers;
            if (moved.length === 0) return;

            for (const [section, sources] of Object.entries(SECTION_SOURCES)) {
                if (sources.some((source) => moved.includes(source))) staleSections.add(section);
            }
            reloadStaleSections();
        } catch (error) {
            // the counter being unreachable for a moment is not worth saying;
            // the next tick tries again, and nothing on screen is wrong yet
        } finally {
            changeWatchRunning = false;
        }
    };

    const loadManagerProfile = async () => {
        try {
            const response = await fetch('api/users/profile.php', { cache: 'no-store' });
            const result = await response.json();

            if (response.ok && result.success && result.profile) {
                updateManagerIdentity(result.profile);
            }
        } catch (error) {
            if (currentManagerUser) updateManagerIdentity(currentManagerUser);
        }
    };

    const openManagerProfileModal = () => {
        if (!managerProfileModal) return;

        const profile = currentManagerUser || {};
        const name = profile.full_name || profile.username || 'Manager';

        if (managerProfileNameInput) managerProfileNameInput.value = name;
        if (managerProfileUsernameInput) managerProfileUsernameInput.value = profile.username || '';
        if (managerProfileFeedback) {
            managerProfileFeedback.textContent = '';
            managerProfileFeedback.className = 'form-feedback';
        }
        updateManagerIdentity(profile);
        closeManagerUserDropdown();
        managerProfileModal.classList.add('active');
        managerProfileModal.setAttribute('aria-hidden', 'false');
        window.setTimeout(() => managerProfileNameInput?.focus(), 80);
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
            select.innerHTML = '<option value="">Select supplier</option>' + addSupplierOption + suppliersCache
                .map((supplier) => `<option value="${escapeHtml(supplier.name)}">${escapeHtml(supplier.name)}</option>`)
                .join('');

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

    const renderSuppliers = ({ preserveLimit = false } = {}) => {
        if (!suppliersTableBody) return;
        if (!preserveLimit) suppliersTableWrap?.scrollTo({ top: 0 });
        const suppliers = filteredSuppliers();
        const batch = lazyTableSlice('suppliers', suppliers, preserveLimit);
        const totalCount = suppliersCache.length;
        const activeCount = suppliersCache.filter((supplier) => supplier.is_active).length;
        const linkedProductCount = suppliersCache.reduce((total, supplier) => total + Number(supplier.product_count || 0), 0);
        const setSupplierCount = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = formatQuantity(value); };
        setSupplierCount('supplierTotalCount', totalCount);
        setSupplierCount('supplierActiveCount', activeCount);
        setSupplierCount('supplierLinkedProductCount', linkedProductCount);
        closeSupplierActionMenus();

        if (!suppliers.length) {
            suppliersTableBody.innerHTML = '<tr><td colspan="7" class="products-table-empty">No suppliers found.</td></tr>';
        } else {
            suppliersTableBody.innerHTML = batch.visibleRows.map((supplier) => `
                <tr data-supplier-row="${supplier.id}">
                    <td><strong class="supplier-name-cell" title="${escapeHtml(supplier.name || '-')}">${escapeHtml(supplier.name || '-')}</strong></td>
                    <td>${truncateText(supplier.contact_person)}</td>
                    <td>${truncateText(supplier.contact_number)}</td>
                    <td>${truncateText(supplier.email)}</td>
                    <td><button type="button" class="supplier-products-cell" data-view-supplier="${supplier.id}" title="${escapeHtml(supplier.products || 'No linked products')}" aria-label="View ${Number(supplier.product_count || 0)} linked products">${Number(supplier.product_count || 0)}</button></td>
                    <td><span class="supplier-status-badge ${supplier.is_active ? 'active' : 'inactive'}">${supplier.is_active ? 'Active' : 'Inactive'}</span></td>
                    <td class="products-actions-cell supplier-actions-cell">
                        <div class="supplier-row-actions">
                            <button type="button" class="supplier-action-btn view" data-view-supplier="${supplier.id}"><svg><use href="#icon-search"></use></svg><span>Details</span></button>
                            <button type="button" class="supplier-action-btn edit" data-supplier-action="edit" data-supplier-id="${supplier.id}"><svg><use href="#icon-pencil"></use></svg><span>Edit</span></button>
                            <button type="button" class="supplier-action-btn delete" data-supplier-action="delete" data-supplier-id="${supplier.id}"><svg><use href="#icon-trash"></use></svg><span>Delete</span></button>
                        </div>
                    </td>
                </tr>
            `).join('') + (batch.hasMore ? lazyTableLoaderRow(7) : '');
        }

        if (suppliersStatus) {
            suppliersStatus.textContent = suppliers.length ? `Showing ${formatQuantity(suppliers.length)} ${suppliers.length === 1 ? 'supplier' : 'suppliers'}` : 'No suppliers found.';
        }

        window.requestAnimationFrame(maybeLoadSuppliersFromPageScroll);
    };

    const maybeLoadSuppliersFromPageScroll = () => {
        if (!document.body.classList.contains('suppliers-page-active') || !suppliersTableBody) return;
        const loaderRow = suppliersTableBody.querySelector('.table-lazy-load-row');
        if (!loaderRow || loaderRow.getBoundingClientRect().top > window.innerHeight + 120) return;
        loadNextTableBatch('suppliers', filteredSuppliers().length, () => renderSuppliers({ preserveLimit: true }));
    };

    const loadSuppliers = async () => {
        const loadController = startLatestManagerLoad('suppliers');
        if (suppliersTableBody) suppliersTableBody.innerHTML = managerTableLoadingMarkup(7, 'Loading suppliers...');
        if (suppliersStatus) {
            suppliersStatus.textContent = 'Loading suppliers...';
            suppliersStatus.className = 'products-status';
        }
        try {
            const response = await fetch('api/suppliers/list.php', {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('suppliers', loadController)) return;
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load suppliers.');
            }
            suppliersCache = Array.isArray(result.suppliers) ? result.suppliers : [];
            populateSupplierNameOptions();
            renderSuppliers();
        } catch (error) {
            if (isCancelledManagerLoad(error, 'suppliers', loadController)) return;
            suppliersCache = [];
            populateSupplierNameOptions();
            renderSuppliers();
            if (suppliersTableBody) suppliersTableBody.innerHTML = managerTableErrorMarkup(7, error.message || 'Failed to load suppliers.', 'suppliers');
            if (suppliersStatus) {
                suppliersStatus.textContent = error.message || 'Failed to load suppliers.';
                suppliersStatus.className = 'products-status error';
            }
        } finally {
            finishLatestManagerLoad('suppliers', loadController);
        }
    };

    const resetSupplierForm = () => {
        supplierForm?.reset();
        if (supplierIdInput) supplierIdInput.value = '';
        if (supplierModalTitle) supplierModalTitle.textContent = 'Add Supplier';
        if (supplierModalSubtitle) supplierModalSubtitle.textContent = 'Save the supplier details used for purchasing and stock receiving.';
        if (saveSupplierBtn) setIconButtonLabel(saveSupplierBtn, 'Save Supplier');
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
            if (supplierModalSubtitle) supplierModalSubtitle.textContent = 'Update this supplier. Linked products will keep the updated supplier name.';
            if (saveSupplierBtn) setIconButtonLabel(saveSupplierBtn, 'Save Changes');
            if (supplierIdInput) supplierIdInput.value = supplier.id || '';
            if (supplierNameInput) supplierNameInput.value = supplier.name || '';
            if (supplierContactPersonInput) supplierContactPersonInput.value = supplier.contact_person || '';
            if (supplierContactNumberInput) supplierContactNumberInput.value = supplier.contact_number || '';
            if (supplierEmailInput) supplierEmailInput.value = supplier.email || '';
            if (supplierAddressInput) supplierAddressInput.value = supplier.address || '';
            if (supplierNotesInput) supplierNotesInput.value = supplier.notes || '';
        } else if (isShortcut && supplierModalSubtitle) {
            supplierModalSubtitle.textContent = 'Create a supplier now, then continue adding the product.';
        }
        supplierModal.classList.add('active');
        supplierModal.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => supplierNameInput?.focus());
    };

    const closeSupplierForm = () => {
        if (supplierModal) {
            supplierModal.classList.remove('active', 'supplier-shortcut-mode');
            supplierModal.setAttribute('aria-hidden', 'true');
        }
        supplierShortcutTarget = null;
        resetSupplierForm();
        updateItemSummary();
    };

    const supplierLinkedProducts = (supplier) => {
        if (!supplier) return [];
        return productsCache.filter((product) => {
            if (product.is_archived) return false;
            const productSupplierId = product.supplier_id ? String(product.supplier_id) : '';
            return (productSupplierId && productSupplierId === String(supplier.id))
                || String(product.supplier || '').toLowerCase() === String(supplier.name || '').toLowerCase();
        });
    };

    const inventoryOptionLinkedProducts = (option, type) => {
        if (!option) return [];
        const optionName = String(option.name || '').toLowerCase();

        return productsCache.filter((product) => {
            if (product.is_archived) return false;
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
        supplierDetailsModal.setAttribute('aria-hidden', 'false');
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
        supplierDetailsModal.setAttribute('aria-hidden', 'false');
    };

    const customerTypeLabel = (type) => (type === 'CONTRACTOR' ? 'Contractor' : 'Regular');

    /**
     * What is wrong with this customer, in the order a person reads the form.
     *
     * A name reaches a printed receipt, a search box and an export: a string of
     * emoji reads as nothing on paper, cannot be searched for, and under this
     * database's collation matches every other emoji. So a name has to carry a
     * letter or a number, and only the marks a business name uses.
     */
    const CUSTOMER_NAME_ALLOWED = /^[\p{L}\p{M}\p{N} &.,'()/-]+$/u;
    const CUSTOMER_ADDRESS_ALLOWED = /^[\p{L}\p{M}\p{N} &.,'#()/-]+$/u;
    const CUSTOMER_NOTE_ALLOWED = /^[\p{L}\p{M}\p{N} &.,'#()/:;+@%!?"-]+$/u;
    const CUSTOMER_HAS_MEANING = /[\p{L}\p{N}]/u;

    const describeCustomerProblem = (payload) => {
        const name = String(payload.name || '').trim();
        if (name === '') return { field: 'customerName', message: 'Customer name is required.' };
        if (name.length < 2) return { field: 'customerName', message: 'Customer name must be at least 2 characters.' };
        if (!CUSTOMER_HAS_MEANING.test(name) || !CUSTOMER_NAME_ALLOWED.test(name)) {
            return {
                field: 'customerName',
                message: "Customer name must contain a letter or number, and may only use letters, numbers, spaces and & . , ' ( ) / -",
            };
        }

        const contactPerson = String(payload.contact_person || '').trim();
        if (contactPerson !== '' && (!CUSTOMER_HAS_MEANING.test(contactPerson) || !CUSTOMER_NAME_ALLOWED.test(contactPerson))) {
            return {
                field: 'customerContactPerson',
                message: "Contact person must contain a letter or number, and may only use letters, numbers, spaces and & . , ' ( ) / -",
            };
        }

        // brackets and plus signs pass any character rule and contain no number,
        // so what is counted is the digits underneath
        const phone = String(payload.contact_number || '').trim();
        if (phone !== '' && (!/^[0-9+()\- ]+$/.test(phone) || phone.replace(/\D/g, '').length !== 11)) {
            return {
                field: 'customerContactNumber',
                message: 'Phone number must contain exactly 11 digits, for example 0917 123 4567.',
            };
        }

        const email = String(payload.email || '').trim();
        if (email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            return { field: 'customerEmail', message: 'Please enter a valid email address.' };
        }

        const address = String(payload.address || '').trim();
        if (address !== '' && !CUSTOMER_ADDRESS_ALLOWED.test(address)) {
            return { field: 'customerAddress', message: "Address may only use letters, numbers, spaces and & . , # ' ( ) / -" };
        }

        const notes = String(payload.notes || '').trim();
        if (notes !== '' && !CUSTOMER_NOTE_ALLOWED.test(notes)) {
            return { field: 'customerNotes', message: 'Notes may not contain emoji or control characters.' };
        }

        return null;
    };

    const setCustomerFeedback = (message = '', type = '') => {
        if (!customerFeedback) return;
        customerFeedback.textContent = message;
        customerFeedback.className = 'form-feedback';
        if (type) customerFeedback.classList.add(type);
    };

    const filteredCustomers = () => {
        const searchValue = String(customersSearch?.value || '').trim().toLowerCase();
        const searchDigits = searchValue.replace(/[^0-9]/g, '');
        const typeValue = customersTypeFilter?.value || '';
        const statusValue = customersStatusFilter?.value || 'active';

        return customersCache.filter((customer) => {
            if (statusValue === 'active' && customer.is_archived) return false;
            if (statusValue === 'archived' && !customer.is_archived) return false;
            if (typeValue && customer.customer_type !== typeValue) return false;
            if (!searchValue) return true;
            const searchableText = [customer.name, customer.contact_person, customer.contact_number, customer.email]
                .join(' ')
                .toLowerCase();
            // Phone numbers are typed many ways (0917-123 4567, +63 917...), so digits match digits.
            const phoneDigits = String(customer.contact_number || '').replace(/[^0-9]/g, '');
            return searchableText.includes(searchValue) || (searchDigits.length >= 3 && phoneDigits.includes(searchDigits));
        });
    };

    const customerRowActions = (customer) => {
        const viewButton = `<button type="button" class="supplier-action-btn view" data-view-customer="${customer.id}"><svg><use href="#icon-search"></use></svg><span>Details</span></button>`;
        if (customer.is_archived) {
            return viewButton
                + `<button type="button" class="supplier-action-btn restore" data-customer-action="restore" data-customer-id="${customer.id}"><svg><use href="#icon-restore-bold"></use></svg><span>Restore</span></button>`;
        }

        return viewButton
            + `<button type="button" class="supplier-action-btn edit" data-customer-action="edit" data-customer-id="${customer.id}"><svg><use href="#icon-pencil"></use></svg><span>Edit</span></button>`
            + `<button type="button" class="supplier-action-btn archive" data-customer-action="archive" data-customer-id="${customer.id}"><svg><use href="#icon-archive"></use></svg><span>Archive</span></button>`;
    };

    const renderCustomers = ({ preserveLimit = false } = {}) => {
        if (!customersTableBody) return;
        if (!preserveLimit) customersTableWrap?.scrollTo({ top: 0 });
        const customers = filteredCustomers();
        const batch = lazyTableSlice('customers', customers, preserveLimit);
        const activeCustomers = customersCache.filter((customer) => !customer.is_archived);
        const setCustomerCount = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = formatQuantity(value); };
        setCustomerCount('customerTotalCount', activeCustomers.length);
        setCustomerCount('customerRegularCount', activeCustomers.filter((customer) => customer.customer_type !== 'CONTRACTOR').length);
        setCustomerCount('customerContractorCount', activeCustomers.filter((customer) => customer.customer_type === 'CONTRACTOR').length);

        if (!customers.length) {
            const emptyMessage = customersCache.length ? 'No customers match these filters.' : 'No customers yet. Add the first one.';
            customersTableBody.innerHTML = `<tr><td colspan="7" class="products-table-empty">${emptyMessage}</td></tr>`;
        } else {
            customersTableBody.innerHTML = batch.visibleRows.map((customer) => `
                <tr data-customer-row="${customer.id}"${customer.is_archived ? ' class="is-archived"' : ''}>
                    <td><strong class="customer-name-cell" title="${escapeHtml(customer.name)}">${escapeHtml(customer.name)}</strong>${customer.contact_person ? `<small class="customer-contact-person" title="${escapeHtml(customer.contact_person)}">${escapeHtml(customer.contact_person)}</small>` : ''}</td>
                    <td><span class="customer-type-badge ${customer.customer_type === 'CONTRACTOR' ? 'contractor' : 'regular'}">${customerTypeLabel(customer.customer_type)}</span></td>
                    <td>${truncateText(customer.contact_number)}</td>
                    <td class="customer-money-cell">${formatMoney(customer.total_purchases)}</td>
                    <td>${customer.last_purchase_at ? escapeHtml(formatDate(customer.last_purchase_at)) : '<span class="customer-muted">No purchases</span>'}</td>
                    <td><span class="supplier-status-badge ${customer.is_archived ? 'archived' : 'active'}">${customer.is_archived ? 'Archived' : 'Active'}</span></td>
                    <td class="products-actions-cell supplier-actions-cell">
                        <div class="supplier-row-actions">${customerRowActions(customer)}</div>
                    </td>
                </tr>
            `).join('') + (batch.hasMore ? lazyTableLoaderRow(7) : '');
        }

        if (customersStatus) {
            customersStatus.textContent = customers.length ? `Showing ${formatQuantity(customers.length)} ${customers.length === 1 ? 'customer' : 'customers'}` : 'No customers found.';
            customersStatus.className = 'products-status';
        }

        window.requestAnimationFrame(maybeLoadCustomersFromPageScroll);
    };

    const maybeLoadCustomersFromPageScroll = () => {
        if (!document.body.classList.contains('customers-page-active') || !customersTableBody) return;
        const loaderRow = customersTableBody.querySelector('.table-lazy-load-row');
        if (!loaderRow || loaderRow.getBoundingClientRect().top > window.innerHeight + 120) return;
        loadNextTableBatch('customers', filteredCustomers().length, () => renderCustomers({ preserveLimit: true }));
    };

    const loadCustomers = async () => {
        const loadController = startLatestManagerLoad('customers');
        if (customersTableBody) customersTableBody.innerHTML = managerTableLoadingMarkup(7, 'Loading customers...');
        if (customersStatus) {
            customersStatus.textContent = 'Loading customers...';
            customersStatus.className = 'products-status';
        }
        try {
            const response = await fetch('api/customers/list.php', {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('customers', loadController)) return;
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load customers.');
            }
            customersCache = Array.isArray(result.customers) ? result.customers : [];
            renderCustomers();
        } catch (error) {
            if (isCancelledManagerLoad(error, 'customers', loadController)) return;
            customersCache = [];
            renderCustomers();
            if (customersTableBody) customersTableBody.innerHTML = managerTableErrorMarkup(7, error.message || 'Failed to load customers.', 'customers');
            if (customersStatus) {
                customersStatus.textContent = error.message || 'Failed to load customers.';
                customersStatus.className = 'products-status error';
            }
        } finally {
            finishLatestManagerLoad('customers', loadController);
        }
    };

    const resetCustomerForm = () => {
        customerForm?.reset();
        if (customerIdInput) customerIdInput.value = '';
        if (customerModalTitle) customerModalTitle.textContent = 'Add Customer';
        if (customerModalSubtitle) customerModalSubtitle.textContent = 'Save a customer the cashier can pick at the counter.';
        if (saveCustomerBtn) setIconButtonLabel(saveCustomerBtn, 'Save Customer');
        setCustomerFeedback();
    };

    const openCustomerForm = (customer = null) => {
        if (!customerModal || !customerForm) return;
        resetCustomerForm();
        if (customer) {
            if (customerModalTitle) customerModalTitle.textContent = 'Edit Customer';
            if (customerModalSubtitle) customerModalSubtitle.textContent = 'Update this customer. Their past sales stay linked.';
            if (saveCustomerBtn) setIconButtonLabel(saveCustomerBtn, 'Save Changes');
            if (customerIdInput) customerIdInput.value = customer.id || '';
            if (customerNameInput) customerNameInput.value = customer.name || '';
            if (customerTypeInput) customerTypeInput.value = customer.customer_type === 'CONTRACTOR' ? 'CONTRACTOR' : 'REGULAR';
            if (customerContactPersonInput) customerContactPersonInput.value = customer.contact_person || '';
            if (customerContactNumberInput) customerContactNumberInput.value = customer.contact_number || '';
            if (customerEmailInput) customerEmailInput.value = customer.email || '';
            if (customerAddressInput) customerAddressInput.value = customer.address || '';
            if (customerNotesInput) customerNotesInput.value = customer.notes || '';
        }
        customerModal.classList.add('active');
        customerModal.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => customerNameInput?.focus());
    };

    const closeCustomerForm = () => {
        if (customerIsSaving) return;
        if (customerModal) {
            customerModal.classList.remove('active');
            customerModal.setAttribute('aria-hidden', 'true');
        }
        resetCustomerForm();
    };

    const setCustomerStatus = async (customer, action) => {
        if (!customer || !['archive', 'restore'].includes(action)) return;

        const isArchive = action === 'archive';
        const confirmed = await showAccountConfirmDialog({
            title: isArchive ? 'Archive customer?' : 'Restore customer?',
            message: isArchive
                ? `${customer.name} will no longer come up when the cashier looks for a customer. Their past sales stay on record.`
                : `${customer.name} will come up again when the cashier looks for a customer.`,
            confirmText: isArchive ? 'Archive' : 'Restore',
            variant: isArchive ? 'neutral' : 'success',
        });

        if (!confirmed) return;

        try {
            const response = await fetch('api/customers/set_status.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: customer.id, action }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to update customer.');
            }

            await loadCustomers();
            showManagerToast(result.message || 'Customer updated successfully.', 'success');
        } catch (error) {
            if (customersStatus) {
                customersStatus.textContent = error.message || 'Failed to update customer.';
                customersStatus.className = 'products-status error';
            }
        }
    };

    const customerDetailRow = (label, value) => `<div><dt>${escapeHtml(label)}</dt><dd>${value ? escapeHtml(value) : '<span class="customer-muted">Not set</span>'}</dd></div>`;

    const openCustomerDetails = async (customer) => {
        if (!customerDetailsModal || !customer) return;
        const requestId = ++customerDetailsRequestId;

        if (customerDetailsTitle) customerDetailsTitle.textContent = customer.name;
        if (customerDetailsSubtitle) customerDetailsSubtitle.textContent = `${customerTypeLabel(customer.customer_type)}${customer.is_archived ? ' \u00b7 Archived' : ''}`;
        if (customerDetailsStats) {
            customerDetailsStats.innerHTML = `
                <div><span>Purchases</span><strong>${formatQuantity(customer.sale_count)}</strong></div>
                <div><span>Total purchases</span><strong>${formatMoney(customer.total_purchases)}</strong></div>
                <div><span>Last purchase</span><strong>${customer.last_purchase_at ? escapeHtml(formatDate(customer.last_purchase_at)) : 'None yet'}</strong></div>`;
        }
        if (customerDetailsContact) {
            customerDetailsContact.innerHTML = [
                customerDetailRow('Contact person', customer.contact_person),
                customerDetailRow('Phone', customer.contact_number),
                customerDetailRow('Email', customer.email),
                customerDetailRow('Address', customer.address),
                customerDetailRow('Notes', customer.notes),
            ].join('');
        }
        if (customerHistoryBody) customerHistoryBody.innerHTML = managerTableLoadingMarkup(5, 'Loading purchase history...');
        customerDetailsModal.classList.add('active');
        customerDetailsModal.setAttribute('aria-hidden', 'false');

        try {
            const response = await fetch(`api/customers/history.php?id=${encodeURIComponent(customer.id)}`, { cache: 'no-store' });
            const result = await response.json();
            if (requestId !== customerDetailsRequestId) return;
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load purchase history.');
            }
            const sales = Array.isArray(result.sales) ? result.sales : [];
            if (customerHistoryBody) {
                customerHistoryBody.innerHTML = sales.length ? sales.map((sale) => `
                    <tr>
                        <td><strong class="product-name-cell" title="${escapeHtml(sale.receipt_no)}">${escapeHtml(sale.receipt_no)}</strong></td>
                        <td>${escapeHtml(formatDateTime(sale.sold_at))}</td>
                        <td class="customer-money-cell">${formatQuantity(sale.item_count)}</td>
                        <td class="customer-money-cell">${formatMoney(sale.total_amount)}</td>
                        <td>${truncateText(sale.cashier_name)}</td>
                    </tr>
                `).join('') : '<tr><td colspan="5" class="products-table-empty">No purchases recorded for this customer yet.</td></tr>';
            }
        } catch (error) {
            if (requestId !== customerDetailsRequestId) return;
            if (customerHistoryBody) {
                customerHistoryBody.innerHTML = `<tr><td colspan="5" class="products-table-empty manager-load-error"><span>${escapeHtml(error.message || 'Failed to load purchase history.')}</span></td></tr>`;
            }
        }
    };

    const productStockStatus = (product) => {
        const stock = Number(product.stock || 0);
        const targetStock = Number(product.target_stock || 0);

        if (stock <= 0) {
            return { key: 'out-of-stock', label: 'Out of Stock', percentage: targetStock > 0 ? 0 : null };
        }

        if (targetStock <= 0) {
            return { key: 'normal', label: 'Enough Stock', percentage: null };
        }

        const percentage = (stock / targetStock) * 100;

        const lowStockThreshold = Number(getManagerSettings().lowStockThreshold || 30);
        if (percentage <= lowStockThreshold) {
            return { key: 'low-stock', label: 'Low Stock', percentage };
        }

        return { key: 'normal', label: 'Enough Stock', percentage };
    };

    const renderDashboardStockAlerts = () => {
        if (!dashboardStockAlertList) return;

        const stockAlerts = productsCache
            .filter((product) => product.is_active && !product.is_archived)
            .map((product) => ({ product, status: productStockStatus(product) }))
            .filter((row) => row.status.key === 'low-stock' || row.status.key === 'out-of-stock')
            .sort((a, b) => {
                const rank = { 'out-of-stock': 0, 'low-stock': 1 };
                return rank[a.status.key] - rank[b.status.key]
                    || Number(a.product.stock || 0) - Number(b.product.stock || 0);
            })
            .slice(0, 6);

        // The list scrolls inside a fixed box, so a shop with six problems showed
        // four and looked like it had four. The header carries the count.
        const summary = document.getElementById('dashboardStockAlertSummary');
        if (summary) {
            summary.hidden = !stockAlerts.length;
            summary.textContent = stockAlerts.length === 1
                ? '1 product needs attention'
                : `${stockAlerts.length} products need attention`;
        }

        if (!stockAlerts.length) {
            dashboardStockAlertList.innerHTML = '<div class="dashboard-empty-state">No stock alerts.</div>';
            return;
        }

        dashboardStockAlertList.innerHTML = stockAlerts.map(({ product, status }) => `
            <button type="button" class="dashboard-stock-alert-row ${status.key}" data-dashboard-action="stock">
                <div>
                    <strong title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong>
                    <small>${escapeHtml(formatQuantityWithUnit(product.stock, product.selling_unit || ''))}</small>
                </div>
                <span class="stock-status-label ${status.key}">${status.label}</span>
            </button>
        `).join('');
    };

    const shortChartDate = (dateValue) => {
        const date = new Date(`${dateValue}T00:00:00`);
        if (Number.isNaN(date.getTime())) return dateValue;
        return date.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' });
    };

    const dayAfter = (dateValue) => {
        const date = new Date(`${dateValue}T00:00:00`);
        if (Number.isNaN(date.getTime())) return '';
        date.setDate(date.getDate() + 1);
        // Local parts, not toISOString: the date was built at local midnight, and in
        // UTC+8 that serialises back to the previous day.
        const pad = (value) => String(value).padStart(2, '0');
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
    };

    const fullChartDate = (dateValue) => {
        const date = new Date(`${dateValue}T00:00:00`);
        if (Number.isNaN(date.getTime())) return dateValue;
        return date.toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' });
    };

    const hideDashboardChartTooltip = () => {
        dashboardSalesChart?.querySelector('.dashboard-trend-active-point')?.classList.remove('active', 'forecast');
        if (dashboardChartTooltip) {
            dashboardChartTooltip.hidden = true;
            dashboardChartTooltip.classList.remove('active');
        }
    };

    const dashboardChartLabelIndexes = (count, maximum = 7) => {
        if (count <= 0) return [];
        if (count <= maximum) return Array.from({ length: count }, (_, index) => index);
        return [...new Set(Array.from({ length: maximum }, (_, index) => (
            Math.round((index * (count - 1)) / (maximum - 1))
        )))];
    };

    /* ---------------------------------------------------------------- today's charts
     * Three charts, all of today, all one measure each - so each is a single series
     * and every bar wears the one accent. Colouring bars darker-where-bigger would
     * spend the only free channel restating the bar's own length, and a rank-coloured
     * palette would repaint the survivors whenever the ranking moved.
     *
     * Values sit outside the bar end rather than inside it: a short bar cannot hold a
     * label, and clipping one is worse than the space a right gutter costs.
     */
    const TODAY_CHART = {
        width: 360,         // close to the card's own width, so the type renders true size
        rowHeight: 24,
        barGap: 2,          // the gap is surface, not a border drawn around the mark
        nameWidth: 128,
        valueWidth: 38,
        topPadding: 6,
        axisBand: 18,       // room for the tick labels, so the card needs no inner scroll
        radius: 4,
        nameLimit: 17,      // the rest of the name is in the tooltip and the table
    };

    /**
     * The hidden IDL attribute does not reflect on an SVG element the way it does on
     * an HTML one: assigning svg.hidden = false leaves hidden="" on the tag, CSS keeps
     * display:none, and the chart is drawn into something nobody can see. Measured in
     * Chrome: hidden property false, hidden attribute still present, display none,
     * width 0, with ten bars inside it. The attribute has to go by name.
     */
    const showTodayChart = (svg) => {
        if (svg) svg.removeAttribute('hidden');
    };

    /**
     * SVG text has no ellipsis and no overflow, so a long name has to be cut here.
     * truncateText is not usable for this: it returns a <span> with a title, which is
     * markup an SVG <text> would render literally and let run off the left edge.
     */
    const svgLabel = (value, limit) => {
        const text = String(value ?? '').trim();
        return text.length > limit ? `${text.slice(0, limit - 1).trimEnd()}…` : text;
    };

    /** A bar with only its value end rounded, so the baseline end stays square. */
    const todayBarPath = (x, y, width, height, radius) => {
        const r = Math.max(0, Math.min(radius, width, height / 2));
        if (r === 0 || width <= 0) return `M${x} ${y}h${Math.max(0, width)}v${height}h${-Math.max(0, width)}z`;
        return `M${x} ${y}h${width - r}a${r} ${r} 0 0 1 ${r} ${r}v${height - (2 * r)}`
            + `a${r} ${r} 0 0 1 ${-r} ${r}h${-(width - r)}z`;
    };

    /** The same, stood on end: the top corners round, the baseline end square. */
    const todayColumnPath = (x, y, width, height, radius) => {
        const r = Math.max(0, Math.min(radius, width / 2, height));
        if (r === 0 || height <= 0) return `M${x} ${y}h${width}v${Math.max(0, height)}h${-width}z`;
        return `M${x} ${y + r}a${r} ${r} 0 0 1 ${r} ${-r}h${width - (2 * r)}`
            + `a${r} ${r} 0 0 1 ${r} ${r}v${height - r}h${-width}z`;
    };

    const todayChartTooltip = (section) => {
        let tip = section.querySelector('.dashboard-chart-hint');
        if (!tip) {
            tip = document.createElement('div');
            tip.className = 'dashboard-chart-hint';
            tip.hidden = true;
            section.appendChild(tip);
        }
        return tip;
    };

    /** Hover on the whole band, not on the bar: a 2px bar must still be reachable. */
    const attachTodayChartHover = (svg) => {
        const section = svg.closest('.dashboard-chart-section');
        if (!section) return;
        const tip = todayChartTooltip(section);

        const hide = () => { tip.hidden = true; tip.classList.remove('active'); };
        svg.onpointerleave = hide;
        svg.onpointermove = (event) => {
            const band = event.target.closest('[data-chart-hit]');
            if (!band) { hide(); return; }
            tip.innerHTML = `<strong>${escapeHtml(band.dataset.name || '')}</strong><span>${escapeHtml(band.dataset.detail || '')}</span>`;
            tip.hidden = false;
            tip.classList.add('active');
            const bounds = section.getBoundingClientRect();
            const limit = bounds.width - tip.offsetWidth - 8;
            tip.style.left = `${Math.min(Math.max(8, limit), Math.max(8, event.clientX - bounds.left + 12))}px`;
            tip.style.top = `${Math.max(8, event.clientY - bounds.top - 28)}px`;
        };
    };

    /**
     * The ten steps of blue the pie's slices are cut from, lightest share to darkest.
     * A pie ordered by size puts neighbouring ranks next to each other, so one hue
     * stepped by lightness reads around the circle as the ranking it is - and it keeps
     * the dashboard's single accent, where ten categorical hues would need a palette
     * this product does not have and could not be told apart under colour blindness
     * anyway.
     *
     * Colour here shows rank, never identity: every slice carries its own label and
     * a legend entry, so nothing depends on telling two blues apart.
     */
    const TODAY_PIE_STEPS = [
        '#93c5fd', '#7cb2fb', '#60a5fa', '#4a92f8', '#3b82f6',
        '#2f74ef', '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a',
    ];

    /** A slice of a circle, as a path: out to the rim, round it, and back to the middle. */
    const todayPieSlice = (cx, cy, radius, startAngle, endAngle) => {
        const point = (angle) => [
            cx + (radius * Math.cos(angle - (Math.PI / 2))),
            cy + (radius * Math.sin(angle - (Math.PI / 2))),
        ];
        const [x1, y1] = point(startAngle);
        const [x2, y2] = point(endAngle);
        const wide = endAngle - startAngle > Math.PI ? 1 : 0;
        // a whole circle cannot be drawn as one arc: its ends are the same point
        if (endAngle - startAngle >= (Math.PI * 2) - 0.0001) {
            return `M${cx} ${cy - radius}A${radius} ${radius} 0 1 1 ${cx - 0.01} ${cy - radius}Z`;
        }
        return `M${cx} ${cy}L${x1.toFixed(2)} ${y1.toFixed(2)}`
            + `A${radius} ${radius} 0 ${wide} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}Z`;
    };

    /**
     * The pie: ten slices, largest first, clockwise from the top. The slices are
     * separated by a gap of the surface rather than by a drawn border, each is
     * labelled with its share, and the legend beside it names all ten - so the chart
     * is read by its labels and the colour only says where in the ranking a slice sits.
     */
    const renderTodayPieChart = (svg, rows, { name, value, detail }) => {
        if (!svg) return;
        const size = 220;
        const radius = 88;
        const centre = size / 2;
        const total = rows.reduce((sum, row) => sum + (Number(value(row)) || 0), 0);
        if (total <= 0) return;

        let angle = 0;
        const slices = rows.map((row, index) => {
            const amount = Number(value(row)) || 0;
            const share = amount / total;
            const start = angle;
            angle += share * Math.PI * 2;
            const middle = (start + angle) / 2;
            const labelRadius = radius * 0.66;
            const x = centre + (labelRadius * Math.cos(middle - (Math.PI / 2)));
            const y = centre + (labelRadius * Math.sin(middle - (Math.PI / 2)));
            // a share too thin to hold a label is left to the legend and the tooltip
            const label = share >= 0.06
                ? `<text class="dashboard-pie-share" x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle">${Math.round(share * 100)}%</text>`
                : '';
            return `
                <g data-chart-hit data-name="${escapeHtml(String(name(row)))}" data-detail="${escapeHtml(detail(row))}">
                    <path class="dashboard-pie-slice" d="${todayPieSlice(centre, centre, radius, start, angle)}" fill="${TODAY_PIE_STEPS[index % TODAY_PIE_STEPS.length]}"></path>
                    ${label}
                </g>
            `;
        }).join('');

        svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
        svg.style.height = `${size}px`;
        svg.innerHTML = slices;
        showTodayChart(svg);
        attachTodayChartHover(svg);
    };

    /** The legend does the naming, so no slice has to be identified by its blue. */
    /**
     * A ranked horizontal bar chart. Rows are already in order; the name gutter is on
     * the left, the value outside the bar end on the right.
     */
    const renderTodayBarChart = (svg, rows, { name, value, detail }) => {
        if (!svg) return;
        const { width, rowHeight, barGap, nameWidth, valueWidth, topPadding, axisBand, radius } = TODAY_CHART;
        const plotWidth = width - nameWidth - valueWidth;
        const height = topPadding + (rows.length * rowHeight) + axisBand;
        const highest = Math.max(...rows.map((row) => Number(value(row)) || 0), 0);
        const ceiling = niceChartCeiling(highest);
        const scale = ceiling > 0 ? plotWidth / ceiling : 0;

        // 0, half and the top of the scale: enough to read a length against, no more
        const ticks = [0, 0.5, 1].map((ratio) => ({ ratio, at: nameWidth + (plotWidth * ratio) }));
        const grid = ticks.map(({ ratio, at }) => `
            <line class="dashboard-chart-rule${ratio === 0 ? ' is-baseline' : ''}" x1="${at}" y1="${topPadding}" x2="${at}" y2="${topPadding + (rows.length * rowHeight)}"></line>
            <text class="dashboard-chart-tick" x="${at}" y="${height - 6}" text-anchor="${ratio === 0 ? 'start' : (ratio === 1 ? 'end' : 'middle')}">${escapeHtml(formatCompactNumber(ceiling * ratio))}</text>
        `).join('');

        const bars = rows.map((row, index) => {
            const amount = Number(value(row)) || 0;
            const barWidth = Math.max(amount > 0 ? 2 : 0, amount * scale);
            const top = topPadding + (index * rowHeight);
            const barTop = top + (barGap / 2);
            const barHeight = rowHeight - barGap;
            const label = String(name(row));
            return `
                <g data-chart-hit data-name="${escapeHtml(label)}" data-detail="${escapeHtml(detail(row))}">
                    <rect x="0" y="${top}" width="${width}" height="${rowHeight}" fill="transparent"></rect>
                    <text class="dashboard-chart-name" x="${nameWidth - 10}" y="${top + (rowHeight / 2) + 4}" text-anchor="end">${escapeHtml(svgLabel(label, TODAY_CHART.nameLimit))}</text>
                    <path class="dashboard-chart-bar" d="${todayBarPath(nameWidth, barTop, barWidth, barHeight, radius)}"></path>
                    <text class="dashboard-chart-value" x="${nameWidth + barWidth + 8}" y="${top + (rowHeight / 2) + 4}">${escapeHtml(formatCompactNumber(amount))}</text>
                </g>
            `;
        }).join('');

        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        svg.style.height = `${height}px`;
        svg.innerHTML = grid + bars;
        showTodayChart(svg);
        attachTodayChartHover(svg);
    };

    /** Two columns side by side: one measure, two kinds of sale. */
    const renderTodayColumnChart = (svg, rows, { name, value, detail }) => {
        if (!svg) return;
        const width = 300;
        const height = 210;
        const padding = { top: 30, right: 16, bottom: 34, left: 40 };
        const innerWidth = width - padding.left - padding.right;
        const innerHeight = height - padding.top - padding.bottom;
        const highest = Math.max(...rows.map((row) => Number(value(row)) || 0), 1);
        const ceiling = niceChartCeiling(highest);
        const columnWidth = Math.min(64, (innerWidth / rows.length) - 24);

        const grid = [0, 0.5, 1].map((ratio) => {
            const y = padding.top + (innerHeight * (1 - ratio));
            return `
                <line class="dashboard-chart-rule${ratio === 0 ? ' is-baseline' : ''}" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line>
                <text class="dashboard-chart-tick" x="${padding.left - 8}" y="${y + 4}" text-anchor="end">${escapeHtml(formatCompactNumber(ceiling * ratio))}</text>
            `;
        }).join('');

        const columns = rows.map((row, index) => {
            const amount = Number(value(row)) || 0;
            const columnHeight = Math.max(amount > 0 ? 2 : 0, (amount / ceiling) * innerHeight);
            const centre = padding.left + ((innerWidth / rows.length) * (index + 0.5));
            const left = centre - (columnWidth / 2);
            const top = padding.top + innerHeight - columnHeight;
            return `
                <g data-chart-hit data-name="${escapeHtml(String(name(row)))}" data-detail="${escapeHtml(detail(row))}">
                    <rect x="${left - 12}" y="${padding.top}" width="${columnWidth + 24}" height="${innerHeight}" fill="transparent"></rect>
                    <path class="dashboard-chart-bar" d="${todayColumnPath(left, top, columnWidth, columnHeight, TODAY_CHART.radius)}"></path>
                    <text class="dashboard-chart-value is-above" x="${centre}" y="${top - 9}" text-anchor="middle">${escapeHtml(formatCompactNumber(amount))}</text>
                    <text class="dashboard-chart-name" x="${centre}" y="${height - 12}" text-anchor="middle">${escapeHtml(String(name(row)))}</text>
                </g>
            `;
        }).join('');

        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        svg.style.height = `${height}px`;
        svg.innerHTML = grid + columns;
        showTodayChart(svg);
        attachTodayChartHover(svg);
    };

    /** A round number at or above the highest value, so ticks land somewhere sayable.
        Without it an axis of 29 sales is labelled 0 / 14.50 / 29. */
    const niceChartCeiling = (value) => {
        if (value <= 0) return 1;
        const roughStep = value / 4;
        const magnitude = 10 ** Math.floor(Math.log10(roughStep));
        const normalized = roughStep / magnitude;
        const multiplier = [1, 1.25, 2, 2.5, 5, 10]
            .find((candidate) => candidate >= normalized) || 10;
        const step = multiplier * magnitude;
        const ceiling = Math.max(step, Math.ceil(value / step) * step);
        return ceiling <= value * 1.02 ? ceiling + step : ceiling;
    };

    /** Counts read as counts; quantities keep their two decimals only when they have them. */
    const formatCompactNumber = (value) => {
        const number = Number(value) || 0;
        return Number.isInteger(number)
            ? number.toLocaleString('en-PH')
            : number.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    const setTodayChartState = (stateId, svg, message) => {
        const state = document.getElementById(stateId);
        if (state) {
            state.textContent = message;
            state.hidden = !message;
        }
        if (svg && message) {
            svg.setAttribute('hidden', '');
            svg.innerHTML = '';
        }
    };

    const chartsEmptyCopy = (what) => {
        const when = {
            today: 'yet today',
            '7_days': 'in the last 7 days',
            '30_days': 'in the last 30 days',
            all_time: 'at all',
        }[dashboardChartsPeriod?.value || 'today'] || 'in this period';
        return `No ${what} ${when}.`;
    };

    const loadDashboardTodayCharts = async () => {
        // one section per chart, each standing on its own the way the rest of the
        // dashboard does; they share a request because they answer one question
        // about one set of days, and three calls could land on three different sets
        const sections = [...document.querySelectorAll('.dashboard-today-charts, .dashboard-chart-section')];
        if (!sections.length) return;

        const itemsChart = document.getElementById('dashboardTodayItemsChart');
        const categoriesChart = document.getElementById('dashboardTodayCategoriesChart');
        const saleTypesChart = document.getElementById('dashboardTodaySaleTypesChart');

        // a refresh holds the previous render rather than flashing a skeleton
        sections.forEach((section) => {
            section.setAttribute('aria-busy', 'true');
            section.classList.add('is-refreshing');
        });

        try {
            const params = new URLSearchParams({
                period: dashboardChartsPeriod?.value || 'today',
                mode: dashboardChartsMode?.value || 'all',
            });
            const response = await fetch(`api/dashboard/today_charts.php?${params.toString()}`,
                { credentials: 'same-origin', cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load the sales mix charts.');

            // The third chart is the comparison, so narrowing it to one side would
            // leave a single bar with nothing to read it against. It keeps both, and
            // says so rather than looking as though the filter had failed.
            const caption = document.getElementById('dashboardSaleTypesCaption');
            if (caption) {
                caption.textContent = (result.mode && result.mode !== 'all')
                    ? 'Number of sales rung up · always both'
                    : 'Number of sales rung up';
            }

            const items = Array.isArray(result.items) ? result.items : [];
            const itemShape = {
                name: (row) => row.product_name || row.product_code || '-',
                value: (row) => row.quantity,
                detail: (row) => `${formatCompactNumber(row.quantity)} ${row.selling_unit || 'sold'}`,
            };
            if (items.length) {
                setTodayChartState('dashboardTodayItemsState', null, '');
                // Ten products are read against each other, and a bar's length
                // compares where ten slices of one ring do not.
                renderTodayBarChart(itemsChart, items, itemShape);
            } else {
                setTodayChartState('dashboardTodayItemsState', itemsChart, chartsEmptyCopy('products sold'));
            }
            renderTodayChartTable('dashboardTodayItemsTable', items, (row) => [
                row.rank, row.product_name || row.product_code || '-', formatCompactNumber(row.quantity), formatMoney(row.sales),
            ]);

            const categories = Array.isArray(result.categories) ? result.categories : [];
            if (categories.length) {
                setTodayChartState('dashboardTodayCategoriesState', null, '');
                renderTodayBarChart(categoriesChart, categories, {
                    name: (row) => row.category || 'Uncategorised',
                    value: (row) => row.quantity,
                    detail: (row) => `${formatCompactNumber(row.quantity)} items · ${formatMoney(row.sales)} · ${row.product_count} product(s)`,
                });
            } else {
                setTodayChartState('dashboardTodayCategoriesState', categoriesChart, chartsEmptyCopy('categories sold'));
            }
            renderTodayChartTable('dashboardTodayCategoriesTable', categories, (row) => [
                row.rank, row.category || 'Uncategorised', formatCompactNumber(row.quantity), formatMoney(row.sales),
            ]);

            const saleTypes = Array.isArray(result.sale_types) ? result.sale_types : [];
            const anySales = saleTypes.some((row) => Number(row.sale_count || 0) > 0);
            if (anySales) {
                setTodayChartState('dashboardTodaySaleTypesState', null, '');
                // Two parts of one whole: the question is what share of the day
                // each took, which is what a ring answers.
                renderTodayPieChart(saleTypesChart, saleTypes, {
                    name: (row) => row.label || row.mode,
                    value: (row) => row.sale_count,
                    detail: (row) => `${formatCompactNumber(row.sale_count)} sale(s) · ${formatCompactNumber(row.quantity)} items · ${formatMoney(row.sales)}`,
                });
            } else {
                setTodayChartState('dashboardTodaySaleTypesState', saleTypesChart, chartsEmptyCopy('sales rung up'));
            }
            renderTodayChartTable('dashboardTodaySaleTypesTable', saleTypes, (row) => [
                row.label || row.mode, formatCompactNumber(row.sale_count), formatCompactNumber(row.quantity), formatMoney(row.sales),
            ]);
        } catch (error) {
            const message = error.message || 'Unable to load today\'s charts.';
            setTodayChartState('dashboardTodayItemsState', itemsChart, message);
            setTodayChartState('dashboardTodayCategoriesState', categoriesChart, message);
            setTodayChartState('dashboardTodaySaleTypesState', saleTypesChart, message);
        } finally {
            sections.forEach((section) => {
                section.setAttribute('aria-busy', 'false');
                section.classList.remove('is-refreshing');
            });
        }
    };

    /** The table twin every chart carries, so no value is reachable only by hovering. */
    const renderTodayChartTable = (tableId, rows, cells) => {
        const body = document.getElementById(tableId);
        if (!body) return;
        if (!rows.length) {
            body.innerHTML = '<tr><td colspan="4" class="dashboard-chart-table-empty">Nothing recorded today.</td></tr>';
            return;
        }
        body.innerHTML = rows.map((row) => `<tr>${cells(row)
            .map((cell, index) => `<td${index >= 2 ? ' class="is-num"' : ''}>${escapeHtml(String(cell))}</td>`)
            .join('')}</tr>`).join('');
    };

    const attachDashboardTrendHover = () => {
        if (!dashboardSalesChart || !dashboardChartTooltip || !dashboardTrendChartWrap) return;
        dashboardTrendChartWrap.onpointerleave = hideDashboardChartTooltip;
        const activePoint = dashboardSalesChart.querySelector('.dashboard-trend-active-point');
        const activeLine = activePoint?.querySelector('line');
        const activeCircle = activePoint?.querySelector('circle');
        dashboardSalesChart.querySelectorAll('.dashboard-trend-hit-point').forEach((point) => {
            point.addEventListener('mouseenter', () => {
                const x = Number(point.dataset.x || 0);
                const y = Number(point.dataset.y || 0);
                if (activePoint && activeLine && activeCircle) {
                    activeLine.setAttribute('x1', String(x));
                    activeLine.setAttribute('x2', String(x));
                    activeCircle.setAttribute('cx', String(x));
                    activeCircle.setAttribute('cy', String(y));
                    activePoint.classList.toggle('forecast', point.dataset.kind === 'forecast');
                    activePoint.classList.add('active');
                }
                dashboardChartTooltip.innerHTML = `
                    <strong>${point.dataset.date || '—'}</strong>
                    <span>${point.dataset.label || 'Amount'}: ${point.dataset.value || formatMoney(0)}</span>
                `;
                dashboardChartTooltip.hidden = false;
                dashboardChartTooltip.classList.add('active');
            });
            point.addEventListener('mousemove', (event) => {
                const rect = dashboardTrendChartWrap.getBoundingClientRect();
                const maximumLeft = Math.max(8, rect.width - 180);
                dashboardChartTooltip.style.left = `${Math.min(maximumLeft, Math.max(8, event.clientX - rect.left + 12))}px`;
                dashboardChartTooltip.style.top = `${Math.max(8, event.clientY - rect.top - 24)}px`;
            });
        });
    };

    const renderDashboardTrendChart = () => {
        if (!dashboardSalesChart || !dashboardTrendChartWrap) return;

        const metric = dashboardTrendMetric?.value || 'sales';
        const metricLabel = metric === 'gross_profit' ? 'Gross Profit' : 'Actual Sales';
        const actualRows = dashboardTrendData.actual.map((row) => ({
            date: row.date,
            kind: 'actual',
            value: Number(row[metric] || 0),
            label: metricLabel,
        }));
        // The classifier predicts a kind of day, so the line is drawn at that class's
        // median takings - the same figure the model folds into the history when it
        // rolls the horizon forward, not a number invented for the picture.
        const classMedians = dashboardTrendData.meta?.class_medians || {};
        // The forecast begins the day after the model's anchor - the last day the
        // books record - which is not always the day this chart ends on. Laid end to
        // end regardless, the axis once read Sep 29 then Mar 16, drawing a six-month
        // gap as a single step. The dashed line is only spliced on when it genuinely
        // continues the solid one; the day-kind tiles carry the forecast otherwise.
        const lastActualDate = actualRows.length ? actualRows[actualRows.length - 1].date : '';
        const forecastContinues = Boolean(lastActualDate)
            && dashboardTrendData.forecast.length > 0
            && dashboardTrendData.forecast[0].date === dayAfter(lastActualDate);
        const forecastRows = metric === 'sales' && forecastContinues
            ? dashboardTrendData.forecast.map((row) => ({
                date: row.date,
                kind: 'forecast',
                value: Number(classMedians[row.class] ?? 0),
                label: `${FORECAST_CLASS_WORDS[row.class] || row.class} day (typical)`,
            }))
            : [];
        const rows = [...actualRows, ...forecastRows];

        if (!actualRows.length) {
            dashboardSalesChart.innerHTML = '';
            dashboardTrendChartWrap.hidden = true;
            if (dashboardTrendLegend) dashboardTrendLegend.hidden = true;
            return;
        }

        const width = 920;
        const height = 300;
        const padding = { top: 38, right: 34, bottom: 48, left: 82 };
        const innerWidth = width - padding.left - padding.right;
        const innerHeight = height - padding.top - padding.bottom;
        const values = rows.map((row) => row.value);
        const minimumValue = Math.min(0, ...values);
        const rawMaximumValue = Math.max(0, ...values);
        const maximumValue = niceChartCeiling(rawMaximumValue);
        const valueRange = Math.max(1, maximumValue - minimumValue);
        const xStep = rows.length > 1 ? innerWidth / (rows.length - 1) : innerWidth;
        const pointX = (index) => padding.left + (index * xStep);
        const pointY = (value) => padding.top + innerHeight - (((Number(value || 0) - minimumValue) / valueRange) * innerHeight);

        const actualPoints = actualRows.map((row, index) => `${pointX(index)},${pointY(row.value)}`).join(' ');
        const forecastPoints = forecastRows.length
            ? [
                `${pointX(actualRows.length - 1)},${pointY(actualRows[actualRows.length - 1].value)}`,
                ...forecastRows.map((row, index) => `${pointX(actualRows.length + index)},${pointY(row.value)}`),
            ].join(' ')
            : '';
        // The line between recorded and projected is only 'today' while the model
        // stands on today. With the books stopping in March it is the last day they
        // record, and calling that Today was the same lie the axis used to tell.
        const dividerLabel = dashboardTrendData.meta?.forecast_is_current === false
            ? 'Last sale'
            : 'Today';
        const dividerX = forecastRows.length
            ? (pointX(actualRows.length - 1) + pointX(actualRows.length)) / 2
            : 0;

        const grid = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = padding.top + (innerHeight * ratio);
            const value = maximumValue - (valueRange * ratio);
            return `
                <line class="dashboard-chart-grid" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line>
                <text class="dashboard-chart-axis" x="${padding.left - 12}" y="${y + 4}" text-anchor="end">${escapeHtml(formatMoney(value).replace('.00', ''))}</text>
            `;
        }).join('');

        const labels = dashboardChartLabelIndexes(rows.length).map((index) => `
            <text class="dashboard-chart-axis" x="${pointX(index)}" y="${height - 14}" text-anchor="middle">${escapeHtml(shortChartDate(rows[index].date))}</text>
        `).join('');
        const hitWidth = Math.max(2, Math.min(40, xStep));
        const hoverPoints = rows.map((row, index) => `
            <g class="dashboard-trend-hit-point" data-kind="${row.kind}" data-x="${pointX(index)}" data-y="${pointY(row.value)}" data-date="${escapeHtml(fullChartDate(row.date))}" data-label="${escapeHtml(row.label)}" data-value="${escapeHtml(formatMoney(row.value))}">
                <rect x="${pointX(index) - (hitWidth / 2)}" y="${padding.top}" width="${hitWidth}" height="${innerHeight}" fill="transparent"></rect>
            </g>
        `).join('');
        const actualLegend = metric === 'gross_profit' ? 'Gross Profit' : 'Actual Sales';
        const actualStroke = metric === 'gross_profit' ? '#22c55e' : '#0ea5e9';

        // Out of the SVG and onto the row above it, beside the two selects that
        // decide what these series are. Inside the viewBox it was pinned to a
        // hard-coded x that scaled with the chart and lined up with nothing.
        if (dashboardTrendLegend) {
            const key = (label, stroke, dashed) =>
                `<span><svg aria-hidden="true" viewBox="0 0 26 2" width="26" height="2">`
                + `<line x1="0" y1="1" x2="26" y2="1" stroke="${stroke}" stroke-width="2"`
                + `${dashed ? ' stroke-dasharray="8 6"' : ''}></line></svg>`
                + `${escapeHtml(label)}</span>`;
            dashboardTrendLegend.hidden = false;
            dashboardTrendLegend.innerHTML = key(actualLegend, actualStroke, false)
                + (forecastRows.length ? key('Expected', '#38bdf8', true) : '');
        }

        dashboardSalesChart.setAttribute('aria-label', forecastRows.length
            ? `${actualLegend} and projected sales chart`
            : `${actualLegend} chart`);
        dashboardSalesChart.innerHTML = `
            ${grid}
            ${labels}
            ${forecastRows.length ? `<line class="dashboard-today-marker" x1="${dividerX}" y1="${padding.top}" x2="${dividerX}" y2="${padding.top + innerHeight}" fill="none" stroke="#7dd3fc"></line><text class="dashboard-today-label" x="${dividerX + 7}" y="${padding.top + 12}">${escapeHtml(dividerLabel)}</text>` : ''}
            <polyline class="dashboard-trend-line dashboard-trend-line-actual${metric === 'gross_profit' ? ' profit' : ''}" points="${actualPoints}" fill="none" stroke="${actualStroke}"></polyline>
            ${forecastRows.length ? `<polyline class="dashboard-trend-line dashboard-trend-line-forecast" points="${forecastPoints}" fill="none" stroke="#38bdf8" stroke-dasharray="8 6"></polyline>` : ''}
            <g class="dashboard-trend-active-point" aria-hidden="true">
                <line x1="0" y1="${padding.top}" x2="0" y2="${padding.top + innerHeight}" class="dashboard-chart-hover-line"></line>
                <circle cx="0" cy="0" r="4.5"></circle>
            </g>
            ${hoverPoints}
        `;
        dashboardTrendChartWrap.hidden = false;
        attachDashboardTrendHover();
    };

    const setDashboardTrendStatus = (message = '', type = '', actionMarkup = '') => {
        if (!dashboardTrendStatus) return;
        dashboardTrendStatus.hidden = message === '';
        dashboardTrendStatus.className = `dashboard-trend-status${type ? ` ${type}` : ''}`;
        dashboardTrendStatus.innerHTML = type === 'loading'
            ? `<span class="table-loading-spinner" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`
            : `<span>${escapeHtml(message)}</span>`
              + (type === 'error' ? managerRetryButtonMarkup('dashboard-trend') : actionMarkup);
    };

    // An empty window is not a failure, and the shop may well have sales further
    // back. The panel says which days it looked at, which day last had a sale, and
    // offers that window rather than sliding there unasked.
    const dashboardEmptyRangeMarkup = (label) => `
        <button type="button" class="manager-retry-btn" data-trend-anchor="last_sale">
            <svg aria-hidden="true"><use href="#icon-activity"></use></svg>
            <span>${escapeHtml(label)}</span>
        </button>`;

    const updateDashboardTrendDescription = (result = dashboardTrendData.meta) => {
        if (!dashboardTrendDescription) return;
        const metric = dashboardTrendMetric?.value === 'gross_profit' ? 'gross profit' : 'sales';
        // When the window had to slide to find any sales at all, the heading names
        // the days actually drawn rather than the ones that were asked for.
        const periodCopy = result?.range?.shifted
            ? `${shortChartDate(result.range.start_date)} to ${shortChartDate(result.range.end_date)},`
              + ' the most recent days with sales'
            : {
                week: 'the last 7 days',
                month: 'the last 30 days',
                year: 'the last 12 months',
                custom: result?.range
                    ? `${shortChartDate(result.range.start_date)} to ${shortChartDate(result.range.end_date)}`
                    : 'the custom range',
            }[dashboardTrendPeriod] || 'the selected period';
        const hasForecast = metric === 'sales' && result?.forecast_status === 'ready';
        dashboardTrendDescription.textContent = hasForecast
            ? `Actual and projected sales for ${periodCopy}.`
            : `${metric === 'sales' ? 'Sales' : 'Gross profit'} trend for ${periodCopy}.`;
    };

    const renderDashboardForecastSummary = (result = dashboardTrendData.meta) => {
        const metricIsSales = (dashboardTrendMetric?.value || 'sales') === 'sales';
        const forecastReady = metricIsSales && result?.forecast_status === 'ready';

        if (dashboardForecastSummary) dashboardForecastSummary.hidden = !forecastReady;
        if (dashboardForecastTrend) {
            dashboardForecastTrend.textContent = '—';
            dashboardForecastTrend.className = '';
        }

        if (forecastReady) {
            const horizon = Number(result.forecast_horizon_days || 0);
            const days = Array.isArray(result.forecast) ? result.forecast : [];
            const tomorrow = days[0];

            // "Tomorrow" is only true while the model stands on today. When the books
            // stop earlier it stands there instead, and the tiles say which day.
            const standsOnToday = result.forecast_is_current !== false;
            if (dashboardForecastTotalLabel) {
                dashboardForecastTotalLabel.textContent = standsOnToday || !tomorrow
                    ? 'Tomorrow'
                    : formatDate(tomorrow.date);
            }
            if (dashboardForecastTotal) {
                dashboardForecastTotal.textContent = tomorrow
                    ? `${FORECAST_CLASS_WORDS[tomorrow.class] || tomorrow.class} day`
                    : '—';
                dashboardForecastTotal.className = tomorrow ? `dashboard-forecast-class-${tomorrow.class}` : '';
            }

            // the mix over the horizon, slowest kind last so it reads high to low
            if (dashboardForecastAverageLabel) {
                dashboardForecastAverageLabel.textContent = standsOnToday
                    ? `Next ${horizon} Days`
                    : `${horizon} Days From ${formatDate(result.forecast_from)}`;
            }
            if (dashboardForecastAverage) {
                const tally = FORECAST_CLASS_ORDER
                    .map((name) => ({ name, count: days.filter((day) => day.class === name).length }))
                    .filter((entry) => entry.count > 0)
                    .map((entry) => `${entry.count} ${FORECAST_CLASS_WORDS[entry.name].toLowerCase()}`);
                dashboardForecastAverage.textContent = tally.length ? tally.join(' · ') : '—';
            }

            // A classifier that loses to always naming the commonest class is not a
            // prediction, and the tile says so rather than showing a bare percentage
            // that reads as confidence.
            if (dashboardForecastTrend) {
                const accuracy = Number(result.accuracy || 0);
                const baseline = Number(result.baseline_accuracy || 0);
                const beats = result.beats_baseline === true;
                dashboardForecastTrend.textContent = beats
                    ? `${(accuracy * 100).toFixed(0)}%`
                    : `${(accuracy * 100).toFixed(0)}% — below baseline`;
                dashboardForecastTrend.className = beats
                    ? 'dashboard-forecast-trend-increasing'
                    : 'dashboard-forecast-trend-decreasing';
                // The measure is whichever one ran, not the one that used to.
                const measure = String(result.accuracy_measure || 'cross-validation');
                dashboardForecastTrend.title = `${measure}: ${Number(result.accuracy_correct || 0)}`
                    + ` of ${Number(result.accuracy_total || 0)} days. Always naming the commonest kind of day`
                    + ` would score ${(baseline * 100).toFixed(0)}%.`;

                // The baseline comparison was asked off the card. It still decides
                // whether the tile reads "below baseline" above, and the hover still
                // carries the number.
                const basis = document.getElementById('dashboardForecastAccuracyBasis');
                if (basis) {
                    basis.hidden = true;
                    basis.textContent = '';
                }
            }

            // The API has always reported which day the model stands on, with a
            // comment saying the dashboard would say so when it is not today. It
            // never did, and the chart was left to imply otherwise.
            if (dashboardForecastNote) {
                const shifted = result?.range?.shifted === true;
                if (!standsOnToday) {
                    dashboardForecastNote.hidden = false;
                    // Anchored here on purpose, so the note is also the way back.
                    dashboardForecastNote.innerHTML = shifted
                        ? `<span>Showing the days to ${escapeHtml(formatDate(result.range.end_date))},`
                          + ' the last with a recorded sale. The forecast continues from there,'
                          + ' not from today.</span>'
                          + '<button type="button" class="manager-retry-btn" data-trend-anchor="today">'
                          + '<svg aria-hidden="true"><use href="#icon-rotate-ccw"></use></svg>'
                          + '<span>Back to today</span></button>'
                        : `<span>The forecast stands on ${escapeHtml(formatDate(result.forecast_from))},`
                          + ' the last day with a recorded sale, not on today.</span>';
                } else {
                    dashboardForecastNote.hidden = true;
                    dashboardForecastNote.textContent = '';
                }
            }
            return;
        }

        if (!dashboardForecastNote) return;
        const selectedHorizon = Number(dashboardForecastHorizon?.value || 0);
        if (!metricIsSales) {
            dashboardForecastNote.textContent = 'Forecast is available for Sales only.';
            dashboardForecastNote.hidden = false;
        } else if (selectedHorizon === 0) {
            dashboardForecastNote.hidden = true;
            dashboardForecastNote.textContent = '';
        } else if (result?.forecast_status === 'historical_range') {
            dashboardForecastNote.textContent = result.message || 'Forecast is available when the selected range ends today.';
            dashboardForecastNote.hidden = false;
        } else if (result?.forecast_status === 'insufficient_data') {
            dashboardForecastNote.textContent = result.message
                || `Not enough recorded trading days to classify a day yet: ${Number(result.active_sales_days || 0)} so far.`;
            dashboardForecastNote.hidden = false;
        } else {
            dashboardForecastNote.hidden = true;
            dashboardForecastNote.textContent = '';
        }
    };

    const updateDashboardTrendControls = () => {
        dashboardTrendPeriodButtons.forEach((button) => {
            const active = button.dataset.dashboardTrendPeriod === dashboardTrendPeriod;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        if (dashboardTrendCustomRange) dashboardTrendCustomRange.hidden = dashboardTrendPeriod !== 'custom';
        const metricIsProfit = dashboardTrendMetric?.value === 'gross_profit';
        if (dashboardForecastHorizon) dashboardForecastHorizon.disabled = metricIsProfit;
        dashboardForecastHorizonField?.classList.toggle('disabled', metricIsProfit);
    };

    const loadDashboardSalesTrend = async () => {
        if (!dashboardSalesTrendPanel) return;

        const requestId = ++dashboardTrendRequestId;
        const params = new URLSearchParams({
            anchor: dashboardTrendAnchor,
            period: dashboardTrendPeriod,
            // on or off; the range decides how far
            forecast_days: dashboardForecastHorizon?.value || '1',
        });
        if (dashboardTrendPeriod === 'custom') {
            params.set('start_date', dashboardTrendStartDate?.value || '');
            params.set('end_date', dashboardTrendEndDate?.value || '');
        }

        dashboardSalesTrendPanel.setAttribute('aria-busy', 'true');
        // A refresh updates the chart that is already drawn, the way today's charts
        // do. The 160px status block sits above the chart, so showing it on a refresh
        // pushed the chart down and left the spinner stranded at the top of the card.
        // It belongs only to a panel with nothing in it yet.
        if (!dashboardTrendChartWrap || dashboardTrendChartWrap.hidden) {
            setDashboardTrendStatus('Loading sales trend...', 'loading');
        }
        hideDashboardChartTooltip();

        try {
            const response = await fetch(`api/dashboard/sales_forecast.php?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();
            if (requestId !== dashboardTrendRequestId) return;
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load the sales trend.');

            dashboardTrendData = {
                actual: Array.isArray(result.actual) ? result.actual : [],
                forecast: Array.isArray(result.forecast) ? result.forecast : [],
                meta: result,
            };
            renderDashboardTrendChart();
            renderDashboardForecastSummary(result);
            updateDashboardTrendDescription(result);

            // Every day in the window came back empty. Drawing a flat line and a
            // forecast about some other month would be worse than saying so.
            const days = Array.isArray(result.actual) ? result.actual : [];
            const sellsNothing = (dashboardTrendMetric?.value || 'sales') === 'sales'
                && days.length > 0
                && days.every((day) => Number(day.sales || 0) === 0);
            const elsewhere = result.last_sale_date
                && result.last_sale_date < (result.range?.start_date || '');

            if (sellsNothing && elsewhere && dashboardTrendPeriod !== 'custom') {
                if (dashboardTrendChartWrap) dashboardTrendChartWrap.hidden = true;
                if (dashboardTrendLegend) dashboardTrendLegend.hidden = true;
                if (dashboardForecastSummary) dashboardForecastSummary.hidden = true;
                if (dashboardForecastNote) {
                    dashboardForecastNote.hidden = true;
                    dashboardForecastNote.textContent = '';
                }
                setDashboardTrendStatus(
                    `No sales between ${formatDate(result.range.start_date)} and`
                    + ` ${formatDate(result.range.end_date)}.`
                    + ` The last recorded sale was ${formatDate(result.last_sale_date)}.`,
                    'empty',
                    dashboardEmptyRangeMarkup(`Show the ${days.length} days to `
                        + `${shortChartDate(result.last_sale_date)}`),
                );
            } else {
                setDashboardTrendStatus();
            }
        } catch (error) {
            if (requestId !== dashboardTrendRequestId) return;
            setDashboardTrendStatus(error.message || 'Sales trend is temporarily unavailable.', 'error');
            if (!dashboardTrendData.actual.length && dashboardTrendChartWrap) {
                dashboardTrendChartWrap.hidden = true;
                if (dashboardTrendLegend) dashboardTrendLegend.hidden = true;
            }
        } finally {
            if (requestId === dashboardTrendRequestId) {
                dashboardSalesTrendPanel.setAttribute('aria-busy', 'false');
            }
        }
    };

    // Pressing a period is a question about now, so it starts from today again.
    dashboardTrendPeriodButtons.forEach((button) => {
        button.addEventListener('click', () => {
            dashboardTrendPeriod = button.dataset.dashboardTrendPeriod || 'month';
            dashboardTrendAnchor = 'today';
            updateDashboardTrendControls();
            if (dashboardTrendPeriod !== 'custom') loadDashboardSalesTrend();
        });
    });

    dashboardTrendMetric?.addEventListener('change', () => {
        updateDashboardTrendControls();
        renderDashboardTrendChart();
        renderDashboardForecastSummary();
        updateDashboardTrendDescription();
    });
    dashboardForecastHorizon?.addEventListener('change', loadDashboardSalesTrend);
    dashboardTrendCustomRange?.addEventListener('submit', (event) => {
        event.preventDefault();
        loadDashboardSalesTrend();
    });

    if (dashboardTrendStartDate && dashboardTrendEndDate) {
        const today = new Date();
        const start = new Date(today);
        start.setDate(start.getDate() - 29);
        dashboardTrendStartDate.value = dateInputValue(start);
        dashboardTrendEndDate.value = dateInputValue(today);
        dashboardTrendStartDate.max = dateInputValue(today);
        dashboardTrendEndDate.max = dateInputValue(today);
    }
    updateDashboardTrendControls();

    const loadDashboard = async () => {
        if (!dashboardPanel) return;

        renderDashboardStockAlerts();
        loadDashboardSalesTrend();
        void loadDashboardTodayCharts();

        const today = todayInputValue();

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
            if (dashboardTransactions) dashboardTransactions.textContent = formatQuantity(summary.total_transactions || 0);
            if (dashboardItemsSold) dashboardItemsSold.textContent = formatQuantity(summary.items_sold);
        } catch (error) {
            if (dashboardTodaySales) dashboardTodaySales.textContent = formatMoney(0);
            if (dashboardGrossProfit) dashboardGrossProfit.textContent = formatMoney(0);
            if (dashboardTransactions) dashboardTransactions.textContent = '0';
            if (dashboardItemsSold) dashboardItemsSold.textContent = '0';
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

    // Either price can be the one under water: retail is measured per selling
    // unit, wholesale per purchase unit. list.php works both out from the stored
    // cost and sends them as flags.
    const isBelowCost = (product) => Boolean(product.below_cost || product.wholesale_below_cost);

    const filteredProducts = () => {
        const searchValue = String(productsSearch?.value || '').trim().toLowerCase();
        const categoryValue = productsCategoryFilter?.value || '';
        const statusValue = productsStatusFilter?.value || 'active';

        return productsCache.filter((product) => {
            const searchableText = [
                product.product_code,
                product.name,
                product.category,
                product.supplier,
                product.barcode,
                product.selling_unit,
            ].join(' ').toLowerCase();

            const matchesStatus = statusValue === 'all'
                || (statusValue === 'below-cost' ? isBelowCost(product) && product.status !== 'archived' : product.status === statusValue);

            return (!searchValue || searchableText.includes(searchValue))
                && (!categoryValue || product.category === categoryValue)
                && matchesStatus;
        });
    };

    const closeProductActionMenus = () => {
        document.querySelectorAll('.product-status-menu.active').forEach((menu) => {
            menu.classList.remove('active');
            menu.classList.remove('opens-up');
            menu.style.top = '';
            menu.style.left = '';
            menu.style.right = '';
            menu.style.bottom = '';
        });
        document.querySelectorAll('[data-product-status-menu][aria-expanded="true"]').forEach((button) => {
            button.setAttribute('aria-expanded', 'false');
        });
    };

    const positionProductActionMenu = (menu, triggerButton) => {
        if (!menu || !triggerButton) return;

        menu.classList.remove('opens-up');
        menu.style.top = '';
        menu.style.left = '';
        menu.style.right = '';
        menu.style.bottom = '';
        const triggerRect = triggerButton.getBoundingClientRect();
        const menuRect = menu.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
        const viewportPadding = 12;
        const openUp = triggerRect.bottom + menuRect.height + viewportPadding > viewportHeight;
        const top = openUp
            ? Math.max(viewportPadding, triggerRect.top - menuRect.height - 8)
            : Math.min(viewportHeight - menuRect.height - viewportPadding, triggerRect.bottom + 8);
        const left = Math.min(
            viewportWidth - menuRect.width - viewportPadding,
            Math.max(viewportPadding, triggerRect.right - menuRect.width)
        );

        menu.classList.toggle('opens-up', openUp);
        menu.style.top = `${top}px`;
        menu.style.left = `${left}px`;
        menu.style.right = 'auto';
    };

    const closeSupplierActionMenus = () => {
        document.querySelectorAll('.supplier-action-menu.active').forEach((menu) => {
            menu.classList.remove('active');
            menu.classList.remove('opens-up');
            menu.style.top = '';
            menu.style.left = '';
            menu.style.right = '';
        });
        document.querySelectorAll('[data-supplier-menu][aria-expanded="true"]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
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

    const renderProducts = ({ preserveLimit = false } = {}) => {
        if (!productsTableBody) return;
        if (!preserveLimit) productsTableWrap?.scrollTo({ top: 0 });

        const totalCount = productsCache.length;
        const activeCount = productsCache.filter((product) => product.status === 'active').length;
        const inactiveCount = productsCache.filter((product) => product.status === 'inactive').length;
        const archivedCount = productsCache.filter((product) => product.status === 'archived').length;
        if (productsTotalCount) productsTotalCount.textContent = formatQuantity(totalCount);
        if (productsActiveCount) productsActiveCount.textContent = formatQuantity(activeCount);
        if (productsInactiveCount) productsInactiveCount.textContent = formatQuantity(inactiveCount);
        if (productsArchivedCount) productsArchivedCount.textContent = formatQuantity(archivedCount);

        const products = filteredProducts();
        const batch = lazyTableSlice('products', products, preserveLimit);
        const visibleProducts = batch.visibleRows;
        closeProductActionMenus();

        if (!visibleProducts.length) {
            productsTableBody.innerHTML = '<tr><td colspan="7" class="products-table-empty">No products match your search or filters.</td></tr>';
        } else {
            productsTableBody.innerHTML = visibleProducts.map((product) => {
                const status = product.status || (product.is_archived ? 'archived' : (product.is_active ? 'active' : 'inactive'));
                const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
                const actionButtons = status === 'archived'
                    ? `<div class="product-row-actions archived-actions">
                            <button type="button" class="product-row-action view" data-product-action="view" data-product-id="${product.id}" aria-label="Details for ${escapeHtml(product.name || 'product')}"><svg aria-hidden="true"><use href="#icon-search"></use></svg><span>Details</span></button>
                            <button type="button" class="product-row-action restore" data-product-action="restore" data-product-id="${product.id}" aria-label="Restore ${escapeHtml(product.name || 'product')}"><svg aria-hidden="true"><use href="#icon-restore-bold"></use></svg><span>Restore</span></button>
                            <button type="button" class="product-row-action delete" data-product-action="delete" data-product-id="${product.id}" aria-label="Delete ${escapeHtml(product.name || 'product')}"><svg aria-hidden="true"><use href="#icon-trash"></use></svg><span>Delete</span></button>
                        </div>`
                    : `<div class="product-row-actions">
                            <button type="button" class="product-row-action view" data-product-action="view" data-product-id="${product.id}" aria-label="Details for ${escapeHtml(product.name || 'product')}"><svg aria-hidden="true"><use href="#icon-search"></use></svg><span>Details</span></button>
                            <button type="button" class="product-row-action edit" data-product-action="edit" data-product-id="${product.id}" aria-label="Edit ${escapeHtml(product.name || 'product')}"><svg aria-hidden="true"><use href="#icon-pencil"></use></svg><span>Edit</span></button>
                            <button type="button" class="product-row-action archive" data-product-action="archive" data-product-id="${product.id}" aria-label="Archive ${escapeHtml(product.name || 'product')}"><svg aria-hidden="true"><use href="#icon-archive"></use></svg><span>Archive</span></button>
                        </div>`;
                const belowCostBadge = (unit) => `<span class="product-below-cost" title="This price is at or below the ${escapeHtml(unit)} cost. Raise it so each sale earns something.">Below cost</span>`;
                const retailPrice = formatMoney(product.price) + (product.below_cost ? belowCostBadge(product.selling_unit || 'selling unit') : '');
                const wholesalePrice = Number(product.wholesale_price || 0) > 0
                    ? formatMoney(product.wholesale_price) + (product.wholesale_below_cost ? belowCostBadge(product.purchase_unit || 'purchase unit') : '')
                    : '<span class="product-price-not-set">Not set</span>';
                const statusControl = status === 'archived'
                    ? `<span class="product-lifecycle-badge archived">Archived</span>`
                    : `
                        <button type="button" class="product-lifecycle-badge product-status-trigger ${status}" data-product-status-menu="${product.id}" aria-haspopup="menu" aria-expanded="false">
                            <span>${statusLabel}</span>
                            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 8 4 4 4-4"></path></svg>
                        </button>
                        <div class="product-status-menu" data-product-status-menu-panel="${product.id}" role="menu">
                            <button type="button" data-product-action="activate" data-product-id="${product.id}" role="menuitem" ${status === 'active' ? 'disabled aria-current="true"' : ''}>Activate</button>
                            <button type="button" data-product-action="deactivate" data-product-id="${product.id}" role="menuitem" ${status === 'inactive' ? 'disabled aria-current="true"' : ''}>Deactivate</button>
                        </div>
                    `;
                return `
                    <tr class="product-row-${status}">
                        <td>
                            <span class="product-item-copy">
                                <strong class="product-name-cell" title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong>
                                <small class="product-code-cell" title="${escapeHtml(product.product_code || '-')}">${escapeHtml(product.product_code || '-')}</small>
                            </span>
                        </td>
                        <td>${truncateText(product.category)}</td>
                        <td>${truncateText(product.supplier)}</td>
                        <td class="product-price-cell">${retailPrice}</td>
                        <td class="product-price-cell product-wholesale-price-cell">${wholesalePrice}</td>
                        <td class="product-status-cell">${statusControl}</td>
                        <td class="products-actions-cell">
                            ${actionButtons}
                        </td>
                    </tr>
                `;
            }).join('') + (batch.hasMore ? lazyTableLoaderRow(7) : '');
        }

        if (productsStatus) {
            const productLabel = products.length === 1 ? 'product' : 'products';
            productsStatus.textContent = products.length
                ? `Showing ${formatQuantity(visibleProducts.length)} of ${formatQuantity(products.length)} ${productLabel}`
                : 'No products match your search or filters.';
            productsStatus.className = 'products-status';
        }

        window.requestAnimationFrame(maybeLoadProductsFromPageScroll);
    };

    const populateCriticalCategoryFilter = () => {
        if (!criticalCategoryFilter) return;

        const selectedValue = criticalCategoryFilter.value;
        const categories = [...new Set(productsCache.filter((product) => !product.is_archived).map((product) => product.category).filter(Boolean))]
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
            if (product.is_archived) return false;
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

    const renderCriticalStock = ({ preserveLimit = false } = {}) => {
        if (!criticalTableBody) return;

        const filtered = criticalProducts();
        const countedProducts = productsCache
            .filter((product) => !product.is_archived)
            .map((product) => ({ product, status: productStockStatus(product) }));

        if (!preserveLimit) criticalVisibleLimit = stockBatchSize;

        if (stockTotalCount) {
            stockTotalCount.textContent = formatQuantity(countedProducts.length);
        }

        if (normalStockCount) {
            normalStockCount.textContent = formatQuantity(countedProducts.filter((row) => row.status.key === 'normal').length);
        }

        if (criticalOutCount) {
            criticalOutCount.textContent = formatQuantity(countedProducts.filter((row) => row.status.key === 'out-of-stock').length);
        }

        if (lowStockCount) {
            lowStockCount.textContent = formatQuantity(countedProducts.filter((row) => row.status.key === 'low-stock').length);
        }

        stockSummaryFilters.forEach((button) => {
            const isActive = (button.dataset.stockSummaryFilter || '') === (criticalStatusFilter?.value || '');
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });

        const visibleProducts = filtered.slice(0, criticalVisibleLimit);

        if (!filtered.length) {
            criticalTableBody.innerHTML = '<tr><td colspan="6" class="products-table-empty">No stock records found.</td></tr>';
        } else {
            criticalTableBody.innerHTML = visibleProducts.map((product) => {
                const status = productStockStatus(product);
                const stock = Number(product.stock || 0);
                const targetStock = Number(product.target_stock || 0);
                const stockLevel = targetStock > 0
                    ? Math.min(100, Math.max(0, Math.round((stock / targetStock) * 100)))
                    : (stock > 0 ? 100 : 0);
                const unit = product.selling_unit || '';

                return `
                    <tr class="${product.is_active ? '' : 'stock-row-inactive'}">
                        <td>
                            <span class="stock-product-copy">
                                <span class="stock-product-name-line">
                                    <strong class="product-name-cell" title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong>
                                    ${product.is_active ? '' : '<span class="stock-product-inactive-label">Inactive</span>'}
                                </span>
                                <small class="product-code-cell">${escapeHtml(product.product_code || 'No product code')}</small>
                            </span>
                        </td>
                        <td>${truncateText(product.category)}</td>
                        <td>
                            <span class="stock-quantity-cell">
                                <strong>${escapeHtml(formatQuantityWithUnit(stock, unit))}</strong>
                                <span class="stock-level-track" aria-hidden="true"><span class="${status.key}" data-stock-level="${stockLevel}"></span></span>
                            </span>
                        </td>
                        <td class="stock-restock-value">${targetStock > 0 ? escapeHtml(formatQuantityWithUnit(targetStock, unit)) : '<span class="stock-value-not-set">Not set</span>'}</td>
                        <td><span class="stock-status-label ${status.key}">${status.label}</span></td>
                        <td class="stock-action-cell">
                            <button type="button" class="stock-restock-btn stock-adjustment-btn" data-adjust-stock-product-id="${product.id}" aria-label="Adjust stock for ${escapeHtml(product.name || 'product')}" title="Adjust stock">
                                <svg aria-hidden="true"><use href="#icon-sliders-horizontal"></use></svg>
                                <span>Update Stock</span>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('') + (visibleProducts.length < filtered.length
                ? '<tr class="table-lazy-load-row"><td colspan="6"><span class="table-loading-spinner" aria-hidden="true"></span><span>Scroll to load more</span></td></tr>'
                : '');
            // Set via the CSSOM (not baked into the innerHTML string above) so
            // this dynamic value works under a style-src CSP without
            // 'unsafe-inline'.
            criticalTableBody.querySelectorAll('[data-stock-level]').forEach((bar) => {
                bar.style.width = `${bar.dataset.stockLevel}%`;
            });
        }

        if (stockRecordsStatus) {
            const productLabel = filtered.length === 1 ? 'product' : 'products';
            stockRecordsStatus.textContent = filtered.length
                ? `Showing ${formatQuantity(visibleProducts.length)} of ${formatQuantity(filtered.length)} ${productLabel}`
                : 'No stock records match your search or filter.';
        }

        window.requestAnimationFrame(maybeLoadStockFromPageScroll);
    };

    const maybeLoadProductsFromPageScroll = () => {
        if (!document.body.classList.contains('products-page-active') || !productsTableBody) return;
        const loaderRow = productsTableBody.querySelector('.table-lazy-load-row');
        if (!loaderRow || loaderRow.getBoundingClientRect().top > window.innerHeight + 120) return;
        loadNextTableBatch('products', filteredProducts().length, () => renderProducts({ preserveLimit: true }));
    };

    const maybeLoadStockFromPageScroll = () => {
        if (document.body.classList.contains('stock-monitoring-page-active')) {
            const loaderRow = criticalTableBody?.querySelector('.table-lazy-load-row');
            if (!loaderRow || loaderRow.getBoundingClientRect().top > window.innerHeight + 120) return;
            if (criticalLoadScheduled || criticalVisibleLimit >= criticalProducts().length) return;

            criticalLoadScheduled = true;
            window.requestAnimationFrame(() => {
                criticalVisibleLimit += stockBatchSize;
                renderCriticalStock({ preserveLimit: true });
                criticalLoadScheduled = false;
            });
            return;
        }

        if (!document.body.classList.contains('inventory-movements-page-active') || movementHistoryLoading) return;
        if (movementHistoryPage >= movementHistoryTotalPages) return;
        if (movementHistoryTableWrap?.getBoundingClientRect().bottom <= window.innerHeight + 120) {
            void renderMovementHistory({ reset: false });
        }
    };

    const renderSalesReport = ({ showLoader = false } = {}) => {
        if (!salesReportTableBody) return;

        const visibleRows = salesReportRows;

        if (!visibleRows.length) {
            const searching = Boolean(salesReportSearch?.value.trim());
            salesReportTableBody.innerHTML = `<tr class="sales-report-empty-row"><td colspan="7" class="products-table-empty">${searching ? 'No sales match this search in the date range.' : 'No sales found for this date range.'}</td></tr>`;
        } else {
            salesReportTableBody.innerHTML = visibleRows.map((sale) => `
                <tr>
                    <td class="sales-date-cell">${escapeHtml(formatDateTime(sale.sold_at))}</td>
                    <td><strong class="sales-receipt-cell">${truncateText(sale.receipt_no)}</strong></td>
                    <td>${truncateText(sale.cashier_name, 'Cashier')}</td>
                    <td class="sales-number-cell">${formatQuantity(sale.quantity_sold)}</td>
                    <td class="sales-money-cell sales-total-cell">${formatMoney(sale.total_amount)}</td>
                    <td class="sales-payment-cell">${escapeHtml(sale.payment_method_label || 'Cash')}${sale.payment_reference ? `<small>${escapeHtml(sale.payment_reference)}</small>` : ''}</td>
                    <td class="sales-report-actions-cell"><button type="button" class="po-view-btn icon-text-btn" data-sale-details="${sale.sale_id}"><svg aria-hidden="true"><use href="#icon-search"></use></svg><span>Details</span></button></td>
                </tr>
            `).join('') + (showLoader ? lazyTableLoaderRow(7) : '');
        }

    };

    // One receipt, in full: what was sold, what was paid, and what came back
    // afterwards. Both reports share it; the rows already carry everything, so
    // opening this asks the server for nothing.
    const saleDetailsRows = () => [...salesReportRows, ...wholesaleReportRows];

    const saleReturnsMarkup = (sale) => {
        const returns = Array.isArray(sale.returns) ? sale.returns : [];
        if (!returns.length) {
            return `<section class="po-view-items"><div class="procurement-detail-section-heading"><div><h3>Returns</h3><p>Nothing from this receipt has been returned.</p></div></div></section>`;
        }

        return `<section class="po-view-items"><div class="procurement-detail-section-heading"><div><h3>Returns</h3><p>${returns.length === 1 ? 'One return' : `${formatQuantity(returns.length)} returns`} against this receipt, worth ${formatMoney(sale.returned_amount)}.</p></div></div>
            ${returns.map((entry) => `
                <div class="sale-return-block">
                    <div class="sale-return-head"><strong>${escapeHtml(entry.return_no || '-')}</strong><span>${escapeHtml(formatDateTime(entry.returned_at))} &middot; ${escapeHtml(entry.cashier_name || 'Cashier')}</span><strong class="sale-return-amount">${formatMoney(entry.total_return_amount)}</strong></div>
                    <div class="procurement-lines-wrap"><table class="products-table procurement-lines-table"><thead><tr><th>Product</th><th>Qty</th><th>Price</th><th>Amount</th><th>Reason</th><th>Back to stock</th></tr></thead><tbody>
                        ${(entry.items || []).map((item) => `<tr><td><strong>${escapeHtml(item.product_name || '-')}</strong><small>${escapeHtml(item.product_code || '')}</small></td><td>${escapeHtml(formatQuantityWithUnit(item.quantity, item.selling_unit || ''))}</td><td>${formatMoney(item.selling_price)}</td><td><strong>${formatMoney(item.subtotal)}</strong></td><td>${escapeHtml(item.reason || '-')}</td><td>${item.returned_to_stock ? 'Yes' : 'No'}</td></tr>`).join('')}
                    </tbody></table></div>
                </div>`).join('')}
        </section>`;
    };

    const openSaleDetails = (saleId) => {
        const sale = saleDetailsRows().find((row) => String(row.sale_id) === String(saleId));
        if (!sale || !saleDetailsModal || !saleDetailsBody) return;

        const returned = Number(sale.returned_amount || 0);
        if (saleDetailsTitle) saleDetailsTitle.textContent = sale.receipt_no || 'Receipt';
        if (saleDetailsSubtitle) saleDetailsSubtitle.textContent = `${formatDateTime(sale.sold_at)} · ${sale.cashier_name || 'Cashier'}`;
        if (saleDetailsBadge) saleDetailsBadge.innerHTML = returned > 0 ? `<span class="procurement-status partially-received">Returned ${formatMoney(sale.returned_amount)}</span>` : '';

        saleDetailsBody.innerHTML = `
            <section class="po-view-overview">
                <div class="procurement-detail-hero">
                    <div><span>Customer</span><strong>${escapeHtml(sale.customer_name || 'Walk-in')}</strong><small>${Number(sale.total_items || 0)} product ${Number(sale.total_items || 0) === 1 ? 'line' : 'lines'}</small></div>
                    <div class="po-view-total"><span>${returned > 0 ? 'Net of returns' : 'Total'}</span><strong>${formatMoney(returned > 0 ? sale.net_amount : sale.total_amount)}</strong></div>
                </div>
                <div class="procurement-detail-grid">
                    <div><span>Subtotal</span><strong>${formatMoney(sale.subtotal_amount)}</strong></div>
                    <div><span>Discount</span><strong>${formatMoney(sale.discount_amount)}</strong></div>
                    <div><span>Total</span><strong>${formatMoney(sale.total_amount)}</strong></div>
                    <div><span>Paid via</span><strong>${escapeHtml(sale.payment_method_label || 'Cash')}${sale.payment_reference ? ` · ${escapeHtml(sale.payment_reference)}` : ''}</strong></div>
                    ${(sale.payment_method || 'cash') === 'cash' ? `<div><span>Cash</span><strong>${formatMoney(sale.cash_received)}</strong></div>
                    <div><span>Change</span><strong>${formatMoney(sale.change_amount)}</strong></div>` : ''}
                    <div><span>Gross profit</span><strong>${formatMoney(sale.gross_profit)}</strong></div>
                </div>
            </section>
            <section class="po-view-items">
                <div class="procurement-detail-section-heading"><div><h3>Items Sold</h3><p>Prices and profit as they stood at the sale.</p></div></div>
                <div class="procurement-lines-wrap"><table class="products-table procurement-lines-table"><thead><tr><th>Product</th><th>Qty</th><th>Price</th><th>Discount</th><th>Amount</th><th>Profit</th></tr></thead><tbody>
                    ${(sale.items || []).map((item) => `<tr><td><strong>${escapeHtml(item.product_name || '-')}</strong><small>${escapeHtml(item.product_code || '')}</small></td><td>${escapeHtml(formatQuantityWithUnit(item.quantity, item.selling_unit || ''))}</td><td>${formatMoney(item.selling_price)}</td><td>${formatMoney(item.discount_amount)}</td><td><strong>${formatMoney(item.net_subtotal)}</strong></td><td class="${Number(item.profit) < 0 ? 'sales-profit-cell is-loss' : ''}">${formatMoney(item.profit)}</td></tr>`).join('')}
                </tbody></table></div>
            </section>
            ${sale.discount_reason ? `<div class="procurement-detail-note"><span>Discount Reason</span><p>${escapeHtml(sale.discount_reason)}</p></div>` : ''}
            ${saleReturnsMarkup(sale)}`;

        setProcurementModal(saleDetailsModal, true);
    };

    const closeSaleDetails = () => setProcurementModal(saleDetailsModal, false);

    const renderSalesReportSummary = (summary = {}) => {
        if (salesReportTotalSales) {
            salesReportTotalSales.textContent = formatMoney(summary.total_sales);
            salesReportTotalSales.title = formatMoney(summary.total_sales);
        }
        if (salesReportTransactions) {
            salesReportTransactions.textContent = formatQuantity(summary.total_transactions || 0);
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

    const loadSalesReport = async ({ append = false } = {}) => {
        if (!salesReportTableBody || (append && salesReportLoading)) return;
        if (append && salesReportPage >= salesReportTotalPages) return;
        const loadController = startLatestManagerLoad('sales-report');
        if (!append) salesReportTableWrap?.scrollTo({ top: 0 });

        if (!salesReportStartDate?.value || !salesReportEndDate?.value) {
            applySalesReportRange('today', false);
        }

        const today = todayInputValue();

        if (salesReportStatus && !append) {
            salesReportStatus.textContent = 'Loading sales report...';
            salesReportStatus.className = 'products-status';
        }
        if (!append) salesReportTableBody.innerHTML = managerTableLoadingMarkup(7, 'Loading sales report...');

        const targetPage = append ? salesReportPage + 1 : 1;
        salesReportLoading = true;
        if (append) renderSalesReport({ showLoader: true });

        const params = new URLSearchParams({
            start_date: salesReportStartDate?.value || today,
            end_date: salesReportEndDate?.value || today,
            mode: 'retail',
            page: String(targetPage),
            limit: String(reportBatchSize),
        });
        // The report is paged on the server, so the search has to go with it -
        // filtering the rows already on screen would only search the first page.
        const salesSearch = salesReportSearch?.value.trim() || '';
        if (salesSearch) params.set('search', salesSearch);

        try {
            const response = await fetch(`api/reports/sales.php?${params.toString()}`, {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('sales-report', loadController)) return;

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load sales report.');
            }

            const nextRows = Array.isArray(result.sales) ? result.sales : [];
            salesReportRows = append ? [...salesReportRows, ...nextRows] : nextRows;
            salesReportPage = Math.max(1, Number(result.pagination?.page || targetPage));
            salesReportTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            renderSalesReportSummary(result.summary || {});
            renderSalesReport();
            renderSalesReportPrintArea(result.summary || {});

            if (salesReportStatus) {
                const transactionCount = Number(result.pagination?.total_records || 0);
                salesReportStatus.textContent = transactionCount
                    ? `Showing ${formatQuantity(transactionCount)} ${transactionCount === 1 ? 'transaction' : 'transactions'}`
                    : 'Showing 0 transactions';
            }
        } catch (error) {
            if (isCancelledManagerLoad(error, 'sales-report', loadController)) return;
            if (!append) {
                salesReportRows = [];
                renderSalesReportSummary();
                renderSalesReportPrintArea();
            }
            renderSalesReport();

            if (salesReportStatus) {
                setManagerLoadError(salesReportStatus, error.message || 'Failed to load sales report.', 'sales-report');
            }
        } finally {
            if (finishLatestManagerLoad('sales-report', loadController)) {
                salesReportLoading = false;
                window.requestAnimationFrame(maybeLoadSalesReportFromPageScroll);
            }
        }
    };

    const maybeLoadSalesReportFromPageScroll = () => {
        if (!document.body.classList.contains('sales-reports-page-active')) return;
        if (salesReportLoading || salesReportPage >= salesReportTotalPages || !salesReportTableWrap) return;
        if (salesReportTableWrap.getBoundingClientRect().bottom <= window.innerHeight + 120) {
            void loadSalesReport({ append: true });
        }
    };

    const renderSalesReportPrintArea = (summary = {}) => {
        if (!salesReportPrintArea) return;

        const startDate = salesReportStartDate?.value || todayInputValue();
        const endDate = salesReportEndDate?.value || startDate;

        salesReportPrintArea.innerHTML = `
            <div class="sales-report-print-header">
                <div class="sales-report-print-brand">
                    <img src="assets/images/forgecast-mark-transparent.png" alt="FORGECAST logo">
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
                        <th>Subtotal</th>
                        <th>Discount</th>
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
                            <td>${formatMoney(sale.subtotal_amount)}</td>
                            <td>${formatMoney(sale.discount_amount)}</td>
                            <td>${formatMoney(sale.total_amount)}</td>
                            <td>${formatMoney(sale.total_cost)}</td>
                            <td>${formatMoney(sale.gross_profit)}</td>
                        </tr>
                    `).join('') : '<tr><td colspan="9">No sales found.</td></tr>'}
                </tbody>
            </table>
        `;
    };

    // A real number is written bare so the spreadsheet reads it as a number.
    // Everything else stays quoted, which keeps a product code like 0012
    // intact instead of letting the leading zero be parsed away.
    const csvCell = (value) => {
        if (typeof value === 'number' && Number.isFinite(value)) {
            return String(value);
        }
        const text = String(value ?? '').replace(/\r?\n|\r/g, ' ').trim();
        return `"${text.replace(/"/g, '""')}"`;
    };

    // SpreadsheetML rather than CSV: a comma-separated file has nowhere to put
    // column widths, so every column opened at the default width and had to be
    // dragged out by hand. This is still plain text - no archive, no library -
    // but it can carry widths, per-cell types, a header style and a frozen
    // header row. Excel may note that the extension and format differ; that is
    // expected for this format and the workbook opens normally.
    const XLS_NS = 'urn:schemas-microsoft-com:office:spreadsheet';

    const xlsEscape = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    // MySQL hands back 'YYYY-MM-DD HH:MM:SS' or 'YYYY-MM-DD'. Excel wants
    // 'YYYY-MM-DDTHH:MM:SS.mmm', so reshape the text rather than routing it
    // through Date, which would shift the wall clock by the viewer's timezone.
    const xlsDateTime = (value) => {
        const match = String(value ?? '').trim()
            .match(/^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2})(:\d{2})?)?/);
        if (!match) return null;
        return `${match[1]}T${match[2] || '00:00'}${match[3] || ':00'}.000`;
    };

    // A column type makes Excel treat the value as a figure rather than as the
    // text that happened to be on screen: money sums, dates sort, quantities
    // compare. Without one the cell falls back to the old behaviour.
    const xlsCell = (value, styleId = '', type = '') => {
        const cell = (styleOverride, dataType, text) => {
            const attr = styleOverride ? ` ss:StyleID="${styleOverride}"` : '';
            return `<Cell${attr}><Data ss:Type="${dataType}">${text}</Data></Cell>`;
        };

        if (type === 'money' || type === 'number') {
            const numeric = Number(value);
            if (value !== '' && value !== null && Number.isFinite(numeric)) {
                return cell(styleId || type, 'Number', numeric);
            }
        }

        if (type === 'date' || type === 'datetime') {
            const stamp = xlsDateTime(value);
            if (stamp) return cell(styleId || type, 'DateTime', stamp);
        }

        const style = styleId ? ` ss:StyleID="${styleId}"` : '';
        if (!type && typeof value === 'number' && Number.isFinite(value)) {
            return `<Cell${style}><Data ss:Type="Number">${value}</Data></Cell>`;
        }
        return `<Cell${style}><Data ss:Type="String">${xlsEscape(value)}</Data></Cell>`;
    };

    // Roughly a character width, clamped so one long product name cannot push
    // a column off the screen. A typed column is measured by how Excel will
    // render it, not by the raw value: a timestamp is stored as 23 characters
    // but shown as about 21, and money gains a sign and separators.
    const XLS_TYPE_MIN_WIDTH = { money: 14, number: 11, date: 15, datetime: 23 };

    const xlsColumnWidth = (header, values, type = '') => {
        const longest = values.reduce(
            (widest, value) => Math.max(widest, String(value ?? '').length),
            String(header).length,
        );
        const floor = XLS_TYPE_MIN_WIDTH[type] || 9;
        return Math.round(Math.min(46, Math.max(floor, longest + 2)) * 5.6);
    };

    const xlsWorksheet = ({ name, headers, rows, types = [] }) => {
        const columns = headers
            .map((header, index) => `<Column ss:AutoFitWidth="0" ss:Width="${xlsColumnWidth(header, rows.map((row) => row[index]), types[index])}"/>`)
            .join('');
        const headerRow = `<Row>${headers.map((header) => xlsCell(header, 'head')).join('')}</Row>`;
        const bodyRows = rows
            .map((row) => `<Row>${row.map((value, index) => xlsCell(value, '', types[index])).join('')}</Row>`)
            .join('');

        return `<Worksheet ss:Name="${xlsEscape(name)}">
<Table>${columns}${headerRow}${bodyRows}</Table>
<WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">
<FreezePanes/><FrozenNoSplit/><SplitHorizontal>1</SplitHorizontal><TopRowBottomPane>1</TopRowBottomPane><ActivePane>2</ActivePane>
</WorksheetOptions>
<AutoFilter x:Range="R1C1:R${rows.length + 1}C${headers.length}" xmlns:x="urn:schemas-microsoft-com:office:excel"/>
</Worksheet>`;
    };

    const buildWorkbook = (sheets) => `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="${XLS_NS}" xmlns:ss="${XLS_NS}">
<Styles>
<Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="11"/></Style>
<Style ss:ID="head"><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#1F3864" ss:Pattern="Solid"/><Alignment ss:Vertical="Center"/></Style>
<Style ss:ID="money"><NumberFormat ss:Format="&quot;₱&quot;#,##0.00"/><Alignment ss:Vertical="Center"/></Style>
<Style ss:ID="number"><NumberFormat ss:Format="#,##0.##"/><Alignment ss:Vertical="Center"/></Style>
<Style ss:ID="date"><NumberFormat ss:Format="mmm d, yyyy"/><Alignment ss:Vertical="Center"/></Style>
<Style ss:ID="datetime"><NumberFormat ss:Format="mmm d, yyyy h:mm AM/PM"/><Alignment ss:Vertical="Center"/></Style>
</Styles>
${sheets.map(xlsWorksheet).join('')}
</Workbook>`;

    const buildSpreadsheetMl = (sheetName, headers, rows, types) =>
        buildWorkbook([{ name: sheetName, headers, rows, types }]);

    // The report header and totals cannot share a sheet with the table:
    // one column would have to be both a receipt number and a peso figure.
    // They get their own sheet, and the table keeps its column types.
    // These figures are the on-screen readouts, which cover the whole
    // period rather than only the exported rows, so they stay as shown.
    const reportSummarySheet = (title, startDate, endDate, figures) => ({
        name: 'Summary',
        headers: ['Figure', 'Value'],
        types: ['text', 'text'],
        rows: [['Report', title], ['Period', `${startDate} to ${endDate}`], ...figures],
    });

    const downloadWorkbook = (xml, filename) => {
        const blob = new Blob(['\ufeff', xml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    };

    const exportStockToWorkbook = () => {
        const rows = criticalProducts();
        if (!rows.length) {
            showManagerToast('No stock records to export.', 'error');
            return;
        }

        const headers = ['Product Code', 'Product Name', 'Category', 'Available Stock', 'Unit', 'Restock At', 'Status'];
        const body = rows.map((product) => [
            product.product_code || '',
            product.name || '',
            product.category || '',
            Number(product.stock || 0),
            product.selling_unit || '',
            Number(product.target_stock || 0) > 0 ? Number(product.target_stock) : 'Not set',
            productStockStatus(product).label,
        ]);

        const date = new Date().toISOString().slice(0, 10);
        downloadWorkbook(buildSpreadsheetMl('Stock', headers, body), `FORGECAST_Stock_${date}.xls`);
        showManagerToast(`${rows.length} stock record(s) exported.`, 'success');
    };

    const fetchCompleteReport = async (endpoint, params) => {
        const query = new URLSearchParams(params);
        query.set('all', '1');
        const response = await fetch(`${endpoint}?${query.toString()}`, { cache: 'no-store' });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load the complete report.');
        return result;
    };

    const exportSalesReportToExcel = (rows = salesReportRows) => {
        if (!rows.length) {
            showManagerToast('No sales report data to export.', 'error');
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

        downloadWorkbook(buildWorkbook([
            {
                name: 'Sales',
                headers: ['Date', 'Receipt', 'Cashier', 'Items Sold', 'Subtotal', 'Discount', 'Total Sales', 'Cost', 'Profit'],
                types: ['datetime', 'text', 'text', 'number', 'money', 'money', 'money', 'money', 'money'],
                rows: rows.map((sale) => [
                    sale.sold_at,
                    sale.receipt_no,
                    sale.cashier_name || 'Cashier',
                    sale.quantity_sold,
                    sale.subtotal_amount,
                    sale.discount_amount,
                    sale.total_amount,
                    sale.total_cost,
                    sale.gross_profit,
                ]),
            },
            reportSummarySheet('FORGECAST Sales Report', startDate, endDate, [
                ['Total Sales', summary.totalSales],
                ['Transactions', summary.transactions],
                ['Items Sold', summary.itemsSold],
                ['Gross Profit', summary.grossProfit],
            ]),
        ]), `FORGECAST_Sales_Report_${startDate}_to_${endDate}.xls`);
    };

    const renderWholesaleReport = ({ showLoader = false } = {}) => {
        if (!wholesaleReportTableBody) return;

        if (!wholesaleReportRows.length) {
            wholesaleReportTableBody.innerHTML = '';
            if (wholesaleReportEmptyState) {
                wholesaleReportEmptyState.textContent = wholesaleReportSearch?.value.trim()
                    ? 'No wholesale sales match this search in the date range.'
                    : 'No wholesale sales found for this date range.';
                wholesaleReportEmptyState.hidden = false;
            }
            return;
        }

        if (wholesaleReportEmptyState) wholesaleReportEmptyState.hidden = true;

        wholesaleReportTableBody.innerHTML = wholesaleReportRows.map((sale) => `
            <tr>
                <td class="sales-date-cell">${escapeHtml(formatDateTime(sale.sold_at))}</td>
                <td><strong class="sales-receipt-cell">${truncateText(sale.receipt_no)}</strong></td>
                <td>${truncateText(sale.cashier_name, 'Cashier')}</td>
                <td class="sales-number-cell">${formatQuantity(sale.quantity_sold)}</td>
                <td class="sales-money-cell sales-total-cell">${formatMoney(sale.total_amount)}</td>
                <td class="sales-payment-cell">${escapeHtml(sale.payment_method_label || 'Cash')}${sale.payment_reference ? `<small>${escapeHtml(sale.payment_reference)}</small>` : ''}</td>
                <td class="sales-report-actions-cell"><button type="button" class="po-view-btn icon-text-btn" data-sale-details="${sale.sale_id}"><svg aria-hidden="true"><use href="#icon-search"></use></svg><span>Details</span></button></td>
            </tr>
        `).join('') + (showLoader ? lazyTableLoaderRow(7) : '');
    };

    const renderWholesaleReportSummary = (summary = {}) => {
        if (wholesaleReportTotalSales) wholesaleReportTotalSales.textContent = formatMoney(summary.total_sales);
        if (wholesaleReportTransactions) wholesaleReportTransactions.textContent = formatQuantity(summary.total_transactions || 0);
        if (wholesaleReportItemsSold) wholesaleReportItemsSold.textContent = formatQuantity(summary.items_sold);
        if (wholesaleReportGrossProfit) wholesaleReportGrossProfit.textContent = formatMoney(summary.gross_profit);
    };

    const setWholesaleReportRangeActive = (range) => {
        wholesaleReportRangeButtons.forEach((button) => {
            button.classList.toggle('active', button.dataset.wholesaleRange === range);
        });
    };

    const applyWholesaleReportRange = (range = 'today', shouldLoad = true) => {
        if (range !== 'custom') {
            const dates = salesReportDateRange(range);
            if (wholesaleReportStartDate) wholesaleReportStartDate.value = dates.startDate;
            if (wholesaleReportEndDate) wholesaleReportEndDate.value = dates.endDate;
        }
        setWholesaleReportRangeActive(range);
        if (shouldLoad) loadWholesaleReport();
    };

    const loadWholesaleReport = async ({ append = false } = {}) => {
        if (!wholesaleReportTableBody || (append && wholesaleReportLoading)) return;
        if (append && wholesaleReportPage >= wholesaleReportTotalPages) return;
        const loadController = startLatestManagerLoad('wholesale-report');
        if (!append) wholesaleReportTableWrap?.scrollTo({ top: 0 });

        if (!wholesaleReportStartDate?.value || !wholesaleReportEndDate?.value) {
            applyWholesaleReportRange('today', false);
        }

        if (wholesaleReportStatus && !append) {
            wholesaleReportStatus.textContent = 'Loading wholesale report...';
            wholesaleReportStatus.className = 'products-status';
        }
        if (!append) wholesaleReportTableBody.innerHTML = managerTableLoadingMarkup(7, 'Loading wholesale report...');

        const targetPage = append ? wholesaleReportPage + 1 : 1;
        wholesaleReportLoading = true;
        if (append) renderWholesaleReport({ showLoader: true });

        const params = new URLSearchParams({
            start_date: wholesaleReportStartDate?.value || todayInputValue(),
            end_date: wholesaleReportEndDate?.value || todayInputValue(),
            mode: 'wholesale',
            page: String(targetPage),
            limit: String(reportBatchSize),
        });
        const wholesaleSearch = wholesaleReportSearch?.value.trim() || '';
        if (wholesaleSearch) params.set('search', wholesaleSearch);

        try {
            const response = await fetch(`api/reports/sales.php?${params.toString()}`, {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('wholesale-report', loadController)) return;
            if (!response.ok || !result.success) throw new Error(result.message || 'Failed to load wholesale report.');

            const nextRows = Array.isArray(result.sales) ? result.sales : [];
            wholesaleReportRows = append ? [...wholesaleReportRows, ...nextRows] : nextRows;
            wholesaleReportPage = Math.max(1, Number(result.pagination?.page || targetPage));
            wholesaleReportTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            renderWholesaleReportSummary(result.summary || {});
            renderWholesaleReport();
            renderWholesaleReportPrintArea(result.summary || {});

            if (wholesaleReportStatus) {
                const transactionCount = Number(result.pagination?.total_records || 0);
                wholesaleReportStatus.textContent = transactionCount
                    ? `Showing ${formatQuantity(transactionCount)} wholesale ${transactionCount === 1 ? 'transaction' : 'transactions'}`
                    : 'Showing 0 wholesale transactions';
            }
        } catch (error) {
            if (isCancelledManagerLoad(error, 'wholesale-report', loadController)) return;
            if (!append) {
                wholesaleReportRows = [];
                renderWholesaleReportSummary();
                renderWholesaleReportPrintArea();
            }
            renderWholesaleReport();
            if (wholesaleReportStatus) {
                setManagerLoadError(wholesaleReportStatus, error.message || 'Failed to load wholesale report.', 'wholesale-report');
            }
        } finally {
            if (finishLatestManagerLoad('wholesale-report', loadController)) {
                wholesaleReportLoading = false;
                window.requestAnimationFrame(maybeLoadWholesaleReportFromPageScroll);
            }
        }
    };

    const maybeLoadWholesaleReportFromPageScroll = () => {
        if (!document.body.classList.contains('wholesale-reports-page-active')) return;
        if (wholesaleReportLoading || wholesaleReportPage >= wholesaleReportTotalPages || !wholesaleReportTableWrap) return;
        if (wholesaleReportTableWrap.getBoundingClientRect().bottom <= window.innerHeight + 120) {
            void loadWholesaleReport({ append: true });
        }
    };

    const renderWholesaleReportPrintArea = (summary = {}) => {
        if (!wholesaleReportPrintArea) return;
        const startDate = wholesaleReportStartDate?.value || todayInputValue();
        const endDate = wholesaleReportEndDate?.value || startDate;

        wholesaleReportPrintArea.innerHTML = `
            <div class="sales-report-print-header">
                <div class="sales-report-print-brand"><img src="assets/images/forgecast-mark-transparent.png" alt="FORGECAST logo"><div><strong>FORGECAST</strong><span>Wholesale Sales Report</span></div></div>
                <div class="sales-report-print-meta"><span>Period: ${escapeHtml(startDate)} to ${escapeHtml(endDate)}</span><span>Generated: ${escapeHtml(formatDateTime(new Date().toISOString()))}</span></div>
            </div>
            <div class="sales-report-print-summary">
                <div><span>Total Wholesale Sales</span><strong>${formatMoney(summary.total_sales)}</strong></div>
                <div><span>Transactions</span><strong>${summary.total_transactions || 0}</strong></div>
                <div><span>Items Sold</span><strong>${formatQuantity(summary.items_sold)}</strong></div>
                <div><span>Gross Profit</span><strong>${formatMoney(summary.gross_profit)}</strong></div>
            </div>
            <table class="sales-report-print-table"><thead><tr><th>Receipt No.</th><th>Date / Time</th><th>Cashier</th><th>Items</th><th>Subtotal</th><th>Discount</th><th>Total Sales</th><th>Cost</th><th>Profit</th></tr></thead><tbody>
                ${wholesaleReportRows.length ? wholesaleReportRows.map((sale) => `<tr><td>${escapeHtml(sale.receipt_no || '')}</td><td>${escapeHtml(formatDateTime(sale.sold_at))}</td><td>${escapeHtml(sale.cashier_name || 'Cashier')}</td><td>${formatQuantity(sale.quantity_sold)}</td><td>${formatMoney(sale.subtotal_amount)}</td><td>${formatMoney(sale.discount_amount)}</td><td>${formatMoney(sale.total_amount)}</td><td>${formatMoney(sale.total_cost)}</td><td>${formatMoney(sale.gross_profit)}</td></tr>`).join('') : '<tr><td colspan="9">No wholesale sales found.</td></tr>'}
            </tbody></table>
        `;
    };

    const exportWholesaleReportToExcel = (rows = wholesaleReportRows) => {
        if (!rows.length) {
            showManagerToast('No wholesale report data to export.', 'error');
            return;
        }
        const startDate = wholesaleReportStartDate?.value || todayInputValue();
        const endDate = wholesaleReportEndDate?.value || startDate;
        const summary = {
            totalSales: wholesaleReportTotalSales?.textContent || formatMoney(0),
            transactions: wholesaleReportTransactions?.textContent || '0',
            itemsSold: wholesaleReportItemsSold?.textContent || '0',
            grossProfit: wholesaleReportGrossProfit?.textContent || formatMoney(0),
        };
        downloadWorkbook(buildWorkbook([
            {
                name: 'Wholesale Sales',
                headers: ['Date', 'Receipt', 'Cashier', 'Items Sold', 'Subtotal', 'Discount', 'Total Sales', 'Cost', 'Profit'],
                types: ['datetime', 'text', 'text', 'number', 'money', 'money', 'money', 'money', 'money'],
                rows: rows.map((sale) => [
                    sale.sold_at,
                    sale.receipt_no,
                    sale.cashier_name || 'Cashier',
                    sale.quantity_sold,
                    sale.subtotal_amount,
                    sale.discount_amount,
                    sale.total_amount,
                    sale.total_cost,
                    sale.gross_profit,
                ]),
            },
            reportSummarySheet('FORGECAST Wholesale Sales Report', startDate, endDate, [
                ['Total Wholesale Sales', summary.totalSales],
                ['Transactions', summary.transactions],
                ['Items Sold', summary.itemsSold],
                ['Gross Profit', summary.grossProfit],
            ]),
        ]), `FORGECAST_Wholesale_Report_${startDate}_to_${endDate}.xls`);
    };

    const renderReturnReport = ({ showLoader = false } = {}) => {
        if (!returnReportTableBody) return;

        const visibleRows = returnReportRows;

        if (!visibleRows.length) {
            returnReportTableBody.innerHTML = '';
            if (returnReportEmptyState) returnReportEmptyState.hidden = false;
        } else {
            if (returnReportEmptyState) returnReportEmptyState.hidden = true;
            returnReportTableBody.innerHTML = visibleRows.map((row) => `
                <tr>
                    <td>
                        <span class="return-reference-copy">
                            <strong class="return-number-cell" title="${escapeHtml(row.return_no || '-')}">${escapeHtml(row.return_no || '-')}</strong>
                            <small title="${escapeHtml(row.receipt_no || '-')}">${escapeHtml(row.receipt_no || '-')}</small>
                        </span>
                    </td>
                    <td>
                        <span class="return-processed-copy">
                            <strong class="return-date-cell">${escapeHtml(formatDateTime(row.returned_at))}</strong>
                            <small title="${escapeHtml(row.cashier_name || 'Cashier')}">${escapeHtml(row.cashier_name || 'Cashier')}</small>
                        </span>
                    </td>
                    <td>
                        <span class="return-product-copy">
                            <strong class="product-name-cell" title="${escapeHtml(row.product_name || '-')}">${escapeHtml(row.product_name || '-')}</strong>
                            <small class="product-unit-cell" title="${escapeHtml(row.product_code || '-')}">${escapeHtml(row.product_code || '-')}</small>
                        </span>
                    </td>
                    <td class="return-number-cell-value">${escapeHtml(formatQuantityWithUnit(row.quantity, row.selling_unit || ''))}</td>
                    <td>${truncateText(row.reason)}</td>
                    <td><span class="return-stock-pill ${row.return_to_stock ? 'yes' : 'no'}">${row.return_to_stock ? 'Yes' : 'No'}</span></td>
                    <td class="return-money-cell">${formatMoney(row.subtotal)}</td>
                </tr>
            `).join('') + (showLoader ? lazyTableLoaderRow(7) : '');
        }

    };

    const renderReturnReportSummary = (summary = {}) => {
        if (returnReportTotalAmount) {
            returnReportTotalAmount.textContent = formatMoney(summary.total_return_amount);
            returnReportTotalAmount.title = formatMoney(summary.total_return_amount);
        }
        if (returnReportRecords) {
            returnReportRecords.textContent = formatQuantity(summary.return_records || 0);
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
                    <img src="assets/images/forgecast-mark-transparent.png" alt="FORGECAST logo">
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
                            <td>${escapeHtml(formatQuantityWithUnit(row.quantity, row.selling_unit || ''))}</td>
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

    const exportReturnReportToExcel = (rows = returnReportRows) => {
        if (!rows.length) {
            showManagerToast('No return report data to export.', 'error');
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

        downloadWorkbook(buildWorkbook([
            {
                name: 'Returns',
                headers: ['Return No.', 'Receipt No.', 'Date', 'Product', 'Product Code', 'Quantity', 'Unit', 'Reason', 'Returned to Stock', 'Amount', 'Cashier'],
                types: ['text', 'text', 'datetime', 'text', 'text', 'number', 'text', 'text', 'text', 'money', 'text'],
                rows: rows.map((row) => [
                    row.return_no || '',
                    row.receipt_no || '',
                    row.returned_at,
                    row.product_name || '-',
                    row.product_code || '-',
                    row.quantity,
                    row.selling_unit || '',
                    row.reason || '-',
                    row.return_to_stock ? 'Yes' : 'No',
                    row.subtotal,
                    row.cashier_name || 'Cashier',
                ]),
            },
            reportSummarySheet('FORGECAST Return Report', startDate, endDate, [
                ['Total Return Amount', summary.totalReturnAmount],
                ['Return Records', summary.returnRecords],
                ['Items Returned', summary.itemsReturned],
                ['Returned Stock', summary.returnedStock],
            ]),
        ]), `FORGECAST_Return_Report_${startDate}_to_${endDate}.xls`);
    };

    const loadReturnReport = async ({ append = false } = {}) => {
        if (!returnReportTableBody || (append && returnReportLoading)) return;
        if (append && returnReportPage >= returnReportTotalPages) return;
        const loadController = startLatestManagerLoad('return-report');
        if (!append) returnReportTableWrap?.scrollTo({ top: 0 });

        if (!returnReportStartDate?.value || !returnReportEndDate?.value) {
            applyReturnReportRange('today', false);
        }

        const today = todayInputValue();

        if (returnReportStatus && !append) {
            returnReportStatus.textContent = 'Loading return report...';
            returnReportStatus.className = 'products-status';
        }
        if (!append) returnReportTableBody.innerHTML = managerTableLoadingMarkup(7, 'Loading return report...');

        const targetPage = append ? returnReportPage + 1 : 1;
        returnReportLoading = true;
        if (append) renderReturnReport({ showLoader: true });

        const params = new URLSearchParams({
            start_date: returnReportStartDate?.value || today,
            end_date: returnReportEndDate?.value || today,
            page: String(targetPage),
            limit: String(reportBatchSize),
        });

        const search = returnReportSearch?.value.trim() || '';
        if (search) params.set('search', search);

        try {
            const response = await fetch(`api/reports/returns.php?${params.toString()}`, {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('return-report', loadController)) return;

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load return report.');
            }

            const nextRows = Array.isArray(result.returns) ? result.returns : [];
            returnReportRows = append ? [...returnReportRows, ...nextRows] : nextRows;
            returnReportPage = Math.max(1, Number(result.pagination?.page || targetPage));
            returnReportTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            renderReturnReportSummary(result.summary || {});
            renderReturnReport();
            renderReturnReportPrintArea(result.summary || {});

            if (returnReportStatus) {
                const returnedItemCount = Number(result.pagination?.total_records || 0);
                returnReportStatus.textContent = returnedItemCount
                    ? `Showing ${formatQuantity(returnedItemCount)} returned ${returnedItemCount === 1 ? 'item' : 'items'}`
                    : 'Showing 0 returned items';
            }
        } catch (error) {
            if (isCancelledManagerLoad(error, 'return-report', loadController)) return;
            if (!append) {
                returnReportRows = [];
                renderReturnReportSummary();
                renderReturnReportPrintArea();
            }
            renderReturnReport();

            if (returnReportStatus) {
                setManagerLoadError(returnReportStatus, error.message || 'Failed to load return report.', 'return-report');
            }
        } finally {
            if (finishLatestManagerLoad('return-report', loadController)) {
                returnReportLoading = false;
                window.requestAnimationFrame(maybeLoadReturnReportFromPageScroll);
            }
        }
    };

    const maybeLoadReturnReportFromPageScroll = () => {
        if (!document.body.classList.contains('return-reports-page-active')) return;
        if (returnReportLoading || returnReportPage >= returnReportTotalPages || !returnReportTableWrap) return;
        if (returnReportTableWrap.getBoundingClientRect().bottom <= window.innerHeight + 120) {
            void loadReturnReport({ append: true });
        }
    };


    const populatePurchaseReportSuppliers = (suppliers = []) => {
        if (!purchaseReportSupplierFilter) return;
        const selected = purchaseReportSupplierFilter.value;
        purchaseReportSupplierFilter.innerHTML = '<option value="">All Suppliers</option>' + suppliers
            .filter((supplier) => supplier?.id && supplier?.name)
            .map((supplier) => `<option value="${escapeHtml(supplier.id)}">${escapeHtml(supplier.name)}</option>`)
            .join('');
        if (Array.from(purchaseReportSupplierFilter.options).some((option) => option.value === selected)) {
            purchaseReportSupplierFilter.value = selected;
        }
    };

    const renderPurchaseReportSummary = (summary = {}) => {
        if (purchaseReportTotalCost) purchaseReportTotalCost.textContent = formatMoney(summary.total_purchase_cost);
        if (purchaseReportRecordCount) purchaseReportRecordCount.textContent = formatQuantity(summary.receiving_records || 0);
        if (purchaseReportUnitsReceived) purchaseReportUnitsReceived.textContent = formatQuantity(summary.units_received || 0);
        if (purchaseReportSupplierCount) purchaseReportSupplierCount.textContent = formatQuantity(summary.supplier_count || 0);
    };

    const renderPurchaseReport = ({ showLoader = false } = {}) => {
        if (!purchaseReportTableBody) return;
        if (!purchaseReportRows.length) {
            purchaseReportTableBody.innerHTML = '<tr><td colspan="6" class="products-table-empty">No received purchases found for this date range.</td></tr>';
            return;
        }

        purchaseReportTableBody.innerHTML = purchaseReportRows.map((receipt) => `
            <tr>
                <td class="purchase-report-reference-cell"><strong>${escapeHtml(receipt.receipt_no || '-')}</strong><small>${escapeHtml(receipt.po_number || '-')}</small></td>
                <td class="purchase-report-supplier-cell" title="${escapeHtml(receipt.supplier || '')}">${escapeHtml(receipt.supplier || '-')}</td>
                <td class="purchase-report-meta-cell"><strong>${escapeHtml(formatDate(receipt.received_date))}</strong><small>${escapeHtml(receipt.received_by_name || 'System')}</small></td>
                <td class="purchase-report-received-cell"><strong>${escapeHtml(formatQuantityWithUnit(receipt.total_stock_added || 0, 'unit'))}</strong><small>${Number(receipt.total_items || 0)} ${Number(receipt.total_items || 0) === 1 ? 'product line' : 'product lines'}</small></td>
                <td class="purchase-report-cost-cell"><strong>${formatMoney(receipt.total_purchase_cost)}</strong></td>
                <td class="purchase-report-action-cell"><button type="button" class="receiving-view-btn icon-text-btn" data-view-stock-receipt="${receipt.id}"><svg><use href="#icon-search"></use></svg><span>Details</span></button></td>
            </tr>
        `).join('') + (showLoader ? lazyTableLoaderRow(6) : '');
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
        if (shouldLoad) void loadPurchaseReport();
    };

    const purchaseReportRequestParams = (page = 1) => {
        const params = {
            start_date: purchaseReportStartDate?.value || '',
            end_date: purchaseReportEndDate?.value || '',
            page: String(page),
            limit: String(reportBatchSize),
        };
        if (purchaseReportSearch?.value.trim()) params.search = purchaseReportSearch.value.trim();
        if (purchaseReportSupplierFilter?.value) params.supplier_id = purchaseReportSupplierFilter.value;
        return params;
    };

    const renderPurchaseReportPrintArea = (summary = {}) => {
        if (!purchaseReportPrintArea) return;
        const startDate = purchaseReportStartDate?.value || '';
        const endDate = purchaseReportEndDate?.value || startDate;
        purchaseReportPrintArea.innerHTML = `
            <div class="sales-report-print-header">
                <div class="sales-report-print-brand"><img src="assets/images/forgecast-mark-transparent.png" alt="FORGECAST logo"><div><strong>FORGECAST</strong><span>Purchase Report</span></div></div>
                <div class="sales-report-print-meta"><span>Period: ${escapeHtml(startDate)} to ${escapeHtml(endDate)}</span><span>Generated: ${escapeHtml(formatDateTime(new Date().toISOString()))}</span></div>
            </div>
            <div class="sales-report-print-summary">
                <div><span>Actual Purchase Cost</span><strong>${formatMoney(summary.total_purchase_cost)}</strong></div>
                <div><span>Receiving Records</span><strong>${Number(summary.receiving_records || 0)}</strong></div>
                <div><span>Units Received</span><strong>${formatQuantity(summary.units_received || 0)}</strong></div>
                <div><span>Suppliers</span><strong>${Number(summary.supplier_count || 0)}</strong></div>
            </div>
            <table class="sales-report-print-table"><thead><tr><th>Receipt</th><th>PO Number</th><th>Supplier</th><th>Date Received</th><th>Product Lines</th><th>Units Received</th><th>Actual Cost</th><th>Received By</th></tr></thead><tbody>
                ${purchaseReportRows.length ? purchaseReportRows.map((receipt) => `<tr><td>${escapeHtml(receipt.receipt_no || '-')}</td><td>${escapeHtml(receipt.po_number || '-')}</td><td>${escapeHtml(receipt.supplier || '-')}</td><td>${escapeHtml(formatDate(receipt.received_date))}</td><td>${Number(receipt.total_items || 0)}</td><td>${formatQuantity(receipt.total_stock_added || 0)}</td><td>${formatMoney(receipt.total_purchase_cost)}</td><td>${escapeHtml(receipt.received_by_name || 'System')}</td></tr>`).join('') : '<tr><td colspan="8">No received purchases found.</td></tr>'}
            </tbody></table>
        `;
    };

    const loadPurchaseReport = async ({ append = false } = {}) => {
        if (!purchaseReportTableBody || (append && purchaseReportLoading)) return;
        if (append && purchaseReportPage >= purchaseReportTotalPages) return;
        const loadController = startLatestManagerLoad('purchase-report');
        if (!append) purchaseReportTableWrap?.scrollTo({ top: 0, left: 0 });
        if (!purchaseReportStartDate?.value || !purchaseReportEndDate?.value) {
            applyPurchaseReportRange('today', false);
        }

        if (purchaseReportStatus && !append) {
            purchaseReportStatus.textContent = 'Loading purchase report...';
            purchaseReportStatus.className = 'products-status';
        }
        if (!append) purchaseReportTableBody.innerHTML = managerTableLoadingMarkup(6, 'Loading purchase report...');

        const targetPage = append ? purchaseReportPage + 1 : 1;
        purchaseReportLoading = true;
        if (append) renderPurchaseReport({ showLoader: true });

        try {
            const params = new URLSearchParams(purchaseReportRequestParams(targetPage));
            const response = await fetch(`api/stock_receiving/list.php?${params.toString()}`, {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('purchase-report', loadController)) return;
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load purchase report.');

            const nextRows = Array.isArray(result.receipts) ? result.receipts : [];
            purchaseReportRows = append ? [...purchaseReportRows, ...nextRows] : nextRows;
            purchaseReportPage = Math.max(1, Number(result.pagination?.page || targetPage));
            purchaseReportTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            populatePurchaseReportSuppliers(result.filters?.suppliers || []);
            renderPurchaseReportSummary(result.summary || {});
            renderPurchaseReport();
            renderPurchaseReportPrintArea(result.summary || {});

            if (purchaseReportStatus) {
                const totalRecords = Number(result.pagination?.total_records || 0);
                purchaseReportStatus.textContent = `Showing ${formatQuantity(totalRecords)} receiving ${totalRecords === 1 ? 'record' : 'records'}`;
            }
        } catch (error) {
            if (isCancelledManagerLoad(error, 'purchase-report', loadController)) return;
            if (!append) {
                purchaseReportRows = [];
                renderPurchaseReportSummary();
                renderPurchaseReportPrintArea();
            }
            renderPurchaseReport();
            if (purchaseReportStatus) {
                setManagerLoadError(purchaseReportStatus, error.message || 'Unable to load purchase report.', 'purchase-report');
            }
        } finally {
            if (finishLatestManagerLoad('purchase-report', loadController)) {
                purchaseReportLoading = false;
                window.requestAnimationFrame(maybeLoadPurchaseReportFromPageScroll);
            }
        }
    };

    const maybeLoadPurchaseReportFromPageScroll = () => {
        if (!document.body.classList.contains('purchase-reports-page-active')) return;
        if (purchaseReportLoading || purchaseReportPage >= purchaseReportTotalPages || !purchaseReportTableWrap) return;
        if (purchaseReportTableWrap.getBoundingClientRect().bottom <= window.innerHeight + 120) {
            void loadPurchaseReport({ append: true });
        }
    };

    const exportPurchaseReportToExcel = (rows = purchaseReportRows) => {
        if (!rows.length) {
            showManagerToast('No purchase report data to export.', 'error');
            return;
        }
        const startDate = purchaseReportStartDate?.value || todayInputValue();
        const endDate = purchaseReportEndDate?.value || startDate;
        downloadWorkbook(buildWorkbook([
            {
                name: 'Purchases',
                headers: ['Receipt', 'PO Number', 'Supplier', 'Date Received', 'Product Lines', 'Units Received', 'Actual Cost', 'Received By'],
                types: ['text', 'text', 'text', 'date', 'number', 'number', 'money', 'text'],
                rows: rows.map((receipt) => [
                    receipt.receipt_no || '',
                    receipt.po_number || '',
                    receipt.supplier || '',
                    receipt.received_date,
                    receipt.total_items || 0,
                    receipt.total_stock_added || 0,
                    receipt.total_purchase_cost,
                    receipt.received_by_name || 'System',
                ]),
            },
            reportSummarySheet('FORGECAST Purchase Report', startDate, endDate, [
                ['Actual Purchase Cost', purchaseReportTotalCost?.textContent || formatMoney(0)],
                ['Receiving Records', purchaseReportRecordCount?.textContent || '0'],
                ['Units Received', purchaseReportUnitsReceived?.textContent || '0'],
                ['Suppliers', purchaseReportSupplierCount?.textContent || '0'],
            ]),
        ]), `FORGECAST_Purchase_Report_${startDate}_to_${endDate}.xls`);
    };

    const loadReceivingReceiptCount = async () => {
        const count = document.getElementById('receivingReceiptCount');
        if (!count) return;
        try {
            const response = await fetch('api/stock_receiving/list.php?page=1&limit=5', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error();
            count.textContent = formatQuantity(result.summary?.receiving_records || 0);
        } catch (error) {
            count.textContent = '0';
        }
    };


    const loadProducts = async () => {
        if (!productsStatus) return;
        const loadController = startLatestManagerLoad('products');

        productsStatus.textContent = 'Loading products...';
        productsStatus.className = 'products-status';
        if (productsTableBody) productsTableBody.innerHTML = managerTableLoadingMarkup(7, 'Loading products...');
        if (stockRecordsStatus && criticalStockPanel?.classList.contains('active')) {
            stockRecordsStatus.textContent = 'Loading stock records...';
            stockRecordsStatus.className = 'products-status stock-records-status';
            if (criticalTableBody) criticalTableBody.innerHTML = managerTableLoadingMarkup(6, 'Loading stock records...');
        }

        try {
            const response = await fetch('api/products/list.php?view=management', {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('products', loadController)) return;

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
            if (isCancelledManagerLoad(error, 'products', loadController)) return;
            productsCache = [];
            renderProducts();
            renderCriticalStock();
            if (productsTableBody) productsTableBody.innerHTML = managerTableErrorMarkup(7, error.message || 'Failed to load products.', 'products');
            productsStatus.textContent = error.message || 'Failed to load products.';
            productsStatus.className = 'products-status error';
            if (stockRecordsStatus && criticalStockPanel?.classList.contains('active')) {
                if (criticalTableBody) criticalTableBody.innerHTML = managerTableErrorMarkup(6, error.message || 'Failed to load stock records.', 'products');
                stockRecordsStatus.textContent = error.message || 'Failed to load stock records.';
                stockRecordsStatus.className = 'products-status stock-records-status error';
            }
            if (dashboardPanel?.classList.contains('active') && dashboardStockAlertList) {
                dashboardStockAlertList.innerHTML = `<div class="dashboard-empty-state manager-load-error"><span>Stock alerts are temporarily unavailable.</span>${managerRetryButtonMarkup('products')}</div>`;
            }
        } finally {
            finishLatestManagerLoad('products', loadController);
        }
    };

    const formatRole = (role) => {
        return String(role || '').replace(/^./, (character) => character.toUpperCase());
    };

    const isOwnAccount = (account) => (
        Boolean(account?.id && currentManagerUser?.id)
        && String(account.id) === String(currentManagerUser.id)
    );

    const sanitizeAccountName = (value) => String(value || '')
        .replace(/[^\p{L}\p{M} .'-]/gu, '')
        .replace(/\s{2,}/g, ' ');

    const isValidAccountName = (value) => {
        const name = String(value || '').trim();
        return name.length <= 100
            && /\p{L}/u.test(name)
            && /^[\p{L}\p{M} .'-]+$/u.test(name);
    };

    cashierFullNameInput?.addEventListener('input', () => {
        const sanitizedName = sanitizeAccountName(cashierFullNameInput.value);
        if (cashierFullNameInput.value !== sanitizedName) cashierFullNameInput.value = sanitizedName;
    });

    managerProfileNameInput?.addEventListener('input', () => {
        const sanitizedName = sanitizeAccountName(managerProfileNameInput.value);
        if (managerProfileNameInput.value !== sanitizedName) managerProfileNameInput.value = sanitizedName;
    });

    cashierContactNumberInput?.addEventListener('input', () => {
        const digits = cashierContactNumberInput.value.replace(/\D/g, '').slice(0, 11);
        if (cashierContactNumberInput.value !== digits) cashierContactNumberInput.value = digits;
    });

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

    const renderAccountsSummary = (summary = {}) => {
        if (accountsTotalCount) accountsTotalCount.textContent = formatQuantity(summary.total_count || 0);
        if (accountsActiveCount) accountsActiveCount.textContent = formatQuantity(summary.active_count || 0);
        if (accountsDisabledCount) accountsDisabledCount.textContent = formatQuantity(summary.disabled_count || 0);
        if (accountsArchivedCount) accountsArchivedCount.textContent = formatQuantity(summary.archived_count || 0);
    };

    const renderAccounts = (accounts = filteredAccounts(), { preserveLimit = false } = {}) => {
        if (!accountsTableBody) return;
        if (!preserveLimit) accountsTableWrap?.scrollTo({ top: 0 });

        closeAccountActionMenus();
        if (!accounts.length) {
            const emptyMessages = {
                archived: 'No archived accounts found.',
                disabled: 'No disabled accounts found.',
            };
            const emptyMessage = emptyMessages[accountsCurrentView] || 'No accounts found.';
            accountsTableBody.innerHTML = '';
            if (accountsEmptyState) {
                accountsEmptyState.textContent = emptyMessage;
                accountsEmptyState.hidden = false;
            }
            if (accountsStatus) accountsStatus.textContent = 'Showing 0 users';
            return;
        }

        if (accountsEmptyState) accountsEmptyState.hidden = true;

        const batch = lazyTableSlice('accounts', accounts, preserveLimit);

        accountsTableBody.innerHTML = batch.visibleRows.map((account) => {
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
                    <button type="button" class="account-row-action edit" data-account-action="edit" data-account-id="${account.id}" aria-label="Edit your account" title="Edit account">
                        <svg aria-hidden="true"><use href="#icon-pencil"></use></svg><span>Edit</span>
                    </button>
                ` : (isArchived ? `
                    <button type="button" class="account-row-action restore" data-account-action="restore" data-account-id="${account.id}" aria-label="Unarchive ${escapeHtml(account.full_name || 'user')}" title="Unarchive account">
                        <svg aria-hidden="true"><use href="#icon-restore-bold"></use></svg><span>Unarchive</span>
                    </button>
                ` : (isDisabled ? `
                    <button type="button" class="account-row-action archive" data-account-action="archive" data-account-id="${account.id}" aria-label="Archive ${escapeHtml(account.full_name || 'user')}" title="Archive account">
                        <svg aria-hidden="true"><use href="#icon-archive"></use></svg><span>Archive</span>
                    </button>
                ` : `
                    <button type="button" class="account-row-action edit" data-account-action="edit" data-account-id="${account.id}" aria-label="Edit ${escapeHtml(account.full_name || 'user')}" title="Edit account">
                        <svg aria-hidden="true"><use href="#icon-pencil"></use></svg><span>Edit</span>
                    </button>
                    <button type="button" class="account-row-action reset" data-account-action="reset-password" data-account-id="${account.id}" aria-label="Reset password for ${escapeHtml(account.full_name || 'user')}" title="Reset password">
                        <svg aria-hidden="true"><use href="#icon-rotate-ccw"></use></svg><span>Reset</span>
                    </button>
                    <button type="button" class="account-row-action archive" data-account-action="archive" data-account-id="${account.id}" aria-label="Archive ${escapeHtml(account.full_name || 'user')}" title="Archive account">
                        <svg aria-hidden="true"><use href="#icon-archive"></use></svg><span>Archive</span>
                    </button>
                `));

            return `
                <tr class="${rowClass}">
                    <td>
                        <span class="account-name-primary">
                            <strong title="${escapeHtml(account.full_name || '-')}">${escapeHtml(account.full_name || '-')}</strong>
                            ${isCurrentUser ? '<span class="account-you-badge">You</span>' : ''}
                            ${(account.role || 'cashier') !== 'cashier'
                                ? `<span class="account-role-badge ${escapeHtml(account.role)}">${escapeHtml(formatRole(account.role))}</span>`
                                : ''}
                        </span>
                    </td>
                    <td><span class="account-username" title="${escapeHtml(account.username || '-')}">@${escapeHtml(account.username || '-')}</span></td>
                    <td>
                        <div class="account-contact-cell account-contact-stack">
                            <span class="account-email-line"><strong title="${escapeHtml(account.email || '-')}">${escapeHtml(account.email || '-')}</strong></span>
                            <small title="${escapeHtml(account.contact_number || '-')}">${escapeHtml(account.contact_number || '-')}</small>
                        </div>
                    </td>
                    <td>${statusControl}</td>
                    <td class="account-actions-cell">
                        <div class="account-row-actions" aria-label="Actions for ${escapeHtml(account.full_name || 'user')}">
                            ${actionButtons}
                        </div>
                    </td>
                </tr>
            `;
        }).join('') + (batch.hasMore ? lazyTableLoaderRow(5) : '');

        if (accountsStatus) accountsStatus.textContent = `Showing ${formatQuantity(accounts.length)} ${accounts.length === 1 ? 'user' : 'users'}`;

        window.requestAnimationFrame(maybeLoadAccountsFromPageScroll);
    };

    const maybeLoadAccountsFromPageScroll = () => {
        if (!document.body.classList.contains('accounts-page-active') || !accountsTableBody) return;
        const loaderRow = accountsTableBody.querySelector('.table-lazy-load-row');
        if (!loaderRow || loaderRow.getBoundingClientRect().top > window.innerHeight + 120) return;
        loadNextTableBatch(
            'accounts',
            filteredAccounts().length,
            () => renderAccounts(filteredAccounts(), { preserveLimit: true })
        );
    };

    const applyDefaultExpenseRange = () => {
        const dates = salesReportDateRange('month');
        if (expenseStartDate && !expenseStartDate.value) expenseStartDate.value = dates.startDate;
        if (expenseEndDate && !expenseEndDate.value) expenseEndDate.value = dates.endDate;
    };

    const expenseQuery = (page = expenseCurrentPage) => {
        const params = new URLSearchParams({
            page: String(page),
            limit: String(stockBatchSize),
        });
        if (expenseStartDate?.value) params.set('start_date', expenseStartDate.value);
        if (expenseEndDate?.value) params.set('end_date', expenseEndDate.value);
        if (expenseSearch?.value.trim()) params.set('search', expenseSearch.value.trim());
        if (expenseCategoryFilter?.value) params.set('category', expenseCategoryFilter.value);
        params.set('status', expenseStatusFilter?.value || 'all');
        return params.toString();
    };

    const renderExpenseSummary = (summary = {}) => {
        if (expenseTotalAmount) expenseTotalAmount.textContent = formatMoney(summary.total_expenses || 0);
        if (expenseRecordedCount) expenseRecordedCount.textContent = formatQuantity(summary.recorded_count || 0);
        if (expenseVoidedCount) expenseVoidedCount.textContent = formatQuantity(summary.voided_count || 0);
        if (expenseAverageAmount) expenseAverageAmount.textContent = formatMoney(summary.average_expense || 0);
    };

    const renderExpenseRows = ({ showLoader = false, preserveScroll = false } = {}) => {
        if (!expenseTableBody) return;
        if (!expenseRows.length) {
            expenseTableBody.innerHTML = '';
            if (expenseEmptyState) expenseEmptyState.hidden = false;
        } else {
            if (expenseEmptyState) expenseEmptyState.hidden = true;
            expenseTableBody.innerHTML = expenseRows.map((expense) => {
                const isVoided = expense.status === 'voided';
                const statusDetails = isVoided && expense.deleted_at
                    ? ` title="Voided ${escapeHtml(formatDateTime(expense.deleted_at))}${expense.voided_by ? ` by ${escapeHtml(expense.voided_by)}` : ''}${expense.delete_reason ? ` — ${escapeHtml(expense.delete_reason)}` : ''}"`
                    : '';
                const description = String(expense.description || '').trim() || 'Expense';
                const payee = String(expense.payee || '').trim() || 'No payee';
                const paymentMethod = String(expense.payment_method || '').trim() || 'Not specified';
                const reference = String(expense.reference_no || '').trim();
                const lockedTitle = `Older than ${expenseLockDays} days. It can no longer be ${isVoided ? 'restored' : 'voided'}, so totals already reported stay the same.`;
                return `
                <tr class="${isVoided ? 'expense-row-voided' : ''}">
                    <td class="expense-date-cell">${escapeHtml(formatDate(expense.expense_date))}</td>
                    <td><span class="expense-cell-copy"><strong title="${escapeHtml(description)}">${escapeHtml(description)}</strong><small title="${escapeHtml(payee)}">${escapeHtml(payee)}</small></span></td>
                    <td><span class="expense-category-label">${escapeHtml(expense.category)}</span></td>
                    <td><span class="expense-cell-copy expense-payment-copy"><strong title="${escapeHtml(paymentMethod)}">${escapeHtml(paymentMethod)}</strong><small title="${escapeHtml(reference || 'No reference')}">${reference ? `Ref: ${escapeHtml(reference)}` : 'No reference'}</small></span></td>
                    <td class="expense-amount-cell">${formatMoney(expense.amount)}</td>
                    <td><span class="expense-status-badge ${isVoided ? 'voided' : 'recorded'}"${statusDetails}>${isVoided ? 'Voided' : 'Recorded'}</span></td>
                    <td class="expense-action-cell">${expense.is_locked
                        ? `<span class="expense-locked" title="${escapeHtml(lockedTitle)}"><svg aria-hidden="true"><use href="#icon-lock"></use></svg><span>Locked</span><span class="sr-only"> ${escapeHtml(lockedTitle)}</span></span>`
                        : isVoided
                        ? `<button type="button" class="expense-restore-btn" data-restore-expense="${expense.id}"><svg aria-hidden="true"><use href="#icon-restore-bold"></use></svg><span>Restore</span></button>`
                        : `<button type="button" class="expense-void-btn" data-void-expense="${expense.id}"><svg aria-hidden="true"><use href="#icon-circle-slash-bold"></use></svg><span>Void</span></button>`}</td>
                </tr>`;
            }).join('') + (showLoader ? lazyTableLoaderRow(7) : '');
        }
        const tableWrap = expenseTableBody.closest('.expense-table-wrap');
        if (tableWrap && !preserveScroll) tableWrap.scrollTop = 0;
    };

    const loadExpenses = async ({ append = false } = {}) => {
        if (!expenseTableBody || (append && expenseLoading)) return;
        if (append && expenseCurrentPage >= expenseTotalPages) return;
        const loadController = startLatestManagerLoad('expenses');
        const targetPage = append ? expenseCurrentPage + 1 : 1;
        expenseLoading = true;
        if (!append && expenseEmptyState) expenseEmptyState.hidden = true;
        if (expenseStatus) {
            expenseStatus.textContent = append ? '' : 'Loading expenses...';
            expenseStatus.className = 'products-status';
        }
        if (!append) expenseTableBody.innerHTML = managerTableLoadingMarkup(7, 'Loading expenses...');
        if (append) renderExpenseRows({ showLoader: true, preserveScroll: true });
        try {
            const response = await fetch(`api/expenses/list.php?${expenseQuery(targetPage)}`, {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('expenses', loadController)) return;
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load expenses.');
            const nextRows = Array.isArray(result.expenses) ? result.expenses : [];
            expenseRows = append ? [...expenseRows, ...nextRows] : nextRows;
            expenseTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            expenseCurrentPage = Math.min(Math.max(1, Number(result.pagination?.page || targetPage)), expenseTotalPages);
            expenseLockDays = Math.max(1, Number(result.lock_days || expenseLockDays));
            renderExpenseSummary(result.summary || {});
            renderExpenseRows({ preserveScroll: append });
            if (expenseStatus) {
                const totalRecords = Number(result.pagination?.total_records || expenseRows.length);
                expenseStatus.textContent = `Showing ${formatQuantity(totalRecords)} expense ${totalRecords === 1 ? 'record' : 'records'} \u00b7 Expenses older than ${expenseLockDays} days are locked.`;
            }
        } catch (error) {
            if (isCancelledManagerLoad(error, 'expenses', loadController)) return;
            if (!append) expenseRows = [];
            renderExpenseRows({ preserveScroll: append });
            if (expenseStatus) {
                setManagerLoadError(expenseStatus, error.message || 'Unable to load expenses.', 'expenses');
            }
        } finally {
            if (finishLatestManagerLoad('expenses', loadController)) {
                expenseLoading = false;
                window.requestAnimationFrame(maybeLoadExpensesFromPageScroll);
            }
        }
    };

    const maybeLoadExpensesFromPageScroll = () => {
        if (!document.body.classList.contains('expenses-page-active')) return;
        if (expenseLoading || expenseCurrentPage >= expenseTotalPages || !expenseTableWrap) return;
        if (expenseTableWrap.getBoundingClientRect().bottom <= window.innerHeight + 120) {
            void loadExpenses({ append: true });
        }
    };

    const openManagerExpenseForm = () => {
        managerExpenseForm?.reset();
        const dateInput = document.getElementById('managerExpenseDate');
        if (dateInput) {
            dateInput.value = todayInputValue();
            dateInput.max = todayInputValue();
        }
        if (managerExpenseFeedback) {
            managerExpenseFeedback.textContent = '';
            managerExpenseFeedback.className = 'form-feedback';
        }
        managerExpenseModal?.classList.add('active');
        managerExpenseModal?.setAttribute('aria-hidden', 'false');
    };

    const closeExpenseVoidModal = () => {
        expenseVoidModal?.classList.remove('active');
        expenseVoidModal?.setAttribute('aria-hidden', 'true');
        expenseVoidForm?.reset();
        pendingVoidExpense = null;
        if (expenseVoidFeedback) {
            expenseVoidFeedback.textContent = '';
            expenseVoidFeedback.className = 'form-feedback';
        }
    };

    const openExpenseVoidModal = (expense) => {
        if (!expense || expense.status === 'voided' || expense.is_locked) return;
        pendingVoidExpense = expense;
        expenseVoidForm?.reset();
        if (expenseVoidSummary) {
            expenseVoidSummary.textContent = `${expense.description} \u00b7 ${formatMoney(expense.amount)}`;
        }
        if (expenseVoidFeedback) {
            expenseVoidFeedback.textContent = '';
            expenseVoidFeedback.className = 'form-feedback';
        }
        expenseVoidModal?.classList.add('active');
        expenseVoidModal?.setAttribute('aria-hidden', 'false');
        window.setTimeout(() => expenseVoidReason?.focus(), 0);
    };

    const closeExpenseRestoreModal = () => {
        expenseRestoreModal?.classList.remove('active');
        expenseRestoreModal?.setAttribute('aria-hidden', 'true');
        expenseRestoreForm?.reset();
        pendingRestoreExpense = null;
        if (expenseRestoreFeedback) {
            expenseRestoreFeedback.textContent = '';
            expenseRestoreFeedback.className = 'form-feedback';
        }
    };

    const openExpenseRestoreModal = (expense) => {
        if (!expense || expense.status !== 'voided' || expense.is_locked) return;
        pendingRestoreExpense = expense;
        expenseRestoreForm?.reset();
        if (expenseRestoreSummary) {
            expenseRestoreSummary.textContent = `${expense.description} · ${formatMoney(expense.amount)}`;
        }
        if (expenseRestoreFeedback) {
            expenseRestoreFeedback.textContent = '';
            expenseRestoreFeedback.className = 'form-feedback';
        }
        expenseRestoreModal?.classList.add('active');
        expenseRestoreModal?.setAttribute('aria-hidden', 'false');
        window.setTimeout(() => expenseRestoreReason?.focus(), 0);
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

        const dialogVariants = {
            danger: { icon: '#icon-trash' },
            warning: { icon: '#icon-alert-triangle' },
            success: { icon: '#icon-check' },
            neutral: { icon: '#icon-archive' },
            default: { icon: '#icon-info' },
        };
        const activeVariant = dialogVariants[variant] ? variant : 'default';
        const variantDetails = dialogVariants[activeVariant];

        if (accountConfirmTitle) accountConfirmTitle.textContent = title || 'Confirm Action';
        if (accountConfirmMessage) accountConfirmMessage.textContent = message || 'Are you sure you want to continue?';
        accountConfirmIconUse?.setAttribute('href', variantDetails.icon);
        confirmAccountActionBtn.textContent = confirmText || 'Continue';
        if (accountConfirmWindow) accountConfirmWindow.dataset.variant = activeVariant;
        accountConfirmDialog.classList.add('active');
        accountConfirmDialog.setAttribute('aria-hidden', 'false');

        const previouslyFocusedElement = document.activeElement;
        window.setTimeout(() => cancelAccountConfirmBtn?.focus(), 0);

        return new Promise((resolve) => {
            const cleanup = (confirmed) => {
                closeAccountConfirmDialog();
                confirmAccountActionBtn.removeEventListener('click', confirmHandler);
                cancelAccountConfirmBtn?.removeEventListener('click', cancelHandler);
                closeAccountConfirmBtn?.removeEventListener('click', cancelHandler);
                accountConfirmDialog.removeEventListener('click', overlayHandler);
                document.removeEventListener('keydown', escapeHandler);
                if (!confirmed && previouslyFocusedElement instanceof HTMLElement) previouslyFocusedElement.focus();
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
            closeAccountConfirmBtn?.addEventListener('click', cancelHandler);
            accountConfirmDialog.addEventListener('click', overlayHandler);
            document.addEventListener('keydown', escapeHandler);
        });
    };

    // --- the income statement ----------------------------------------------------
    const financialStatementBody = document.getElementById('financialStatementBody');
    const financialCoverageNote = document.getElementById('financialCoverageNote');
    const financialPrintArea = document.getElementById('financialReportPrintArea');

    // The API groups by YYYY-MM because that sorts; a reader wants the month named.
    const formatReportMonth = (value) => {
        const [year, month] = String(value || '').split('-');
        const date = new Date(Number(year), Number(month) - 1, 1);
        if (!year || !month || Number.isNaN(date.getTime())) return value || '-';
        return date.toLocaleDateString('en-PH', { month: 'short', year: 'numeric' });
    };

    const formatCount = (value) => Number(value || 0).toLocaleString('en-PH');

    const setFinancialNote = (tone, icon, html) => {
        if (!financialCoverageNote) return;
        financialCoverageNote.hidden = false;
        financialCoverageNote.className = `financial-note${tone ? ` ${tone}` : ''}`;
        financialCoverageNote.innerHTML =
            `<svg aria-hidden="true"><use href="#icon-${icon}"></use></svg><span>${html}</span>`;
    };

    const financialRow = (label, amount, { step = false, total = false, answer = false,
                                           negative = false, note = '' } = {}) => {
        const classes = [step && 'is-step', total && 'is-total', answer && 'is-answer']
            .filter(Boolean).join(' ');
        const figure = negative ? `(${formatMoney(Math.abs(Number(amount)))})` : formatMoney(amount);
        return `<tr${classes ? ` class="${classes}"` : ''}>
            <td>${escapeHtml(label)}${note ? ` <small>${escapeHtml(note)}</small>` : ''}</td>
            <td${negative ? ' class="is-negative"' : ''}>${escapeHtml(figure)}</td>
        </tr>`;
    };

    // The statement, the breakdown and the months are lifted straight off the page
    // rather than rebuilt, so what prints is what was read.
    const renderFinancialPrintArea = (result) => {
        if (!financialPrintArea) return;

        const revenue = result.revenue || {};
        const profit = result.profit || {};
        const coverage = result.cost_coverage || {};
        const caveat = coverage.complete === false
            ? `<p class="financial-print-note">${escapeHtml(formatMoney(coverage.uncosted_revenue))}`
              + ' of net sales has no purchase cost recorded. Gross profit and net income'
              + ' cover only the sales that do.</p>'
            : '';

        financialPrintArea.innerHTML = `
            <div class="sales-report-print-header">
                <div class="sales-report-print-brand">
                    <img src="assets/images/forgecast-mark-transparent.png" alt="FORGECAST logo">
                    <div>
                        <strong>FORGECAST</strong>
                        <span>Financial Report</span>
                    </div>
                </div>
                <div class="sales-report-print-meta">
                    <span>Period: ${escapeHtml(formatDate(result.range.start_date))} to ${escapeHtml(formatDate(result.range.end_date))}</span>
                    <span>Generated: ${escapeHtml(formatDateTime(new Date().toISOString()))}</span>
                </div>
            </div>

            <div class="sales-report-print-summary">
                <div><span>Net Sales</span><strong>${escapeHtml(formatMoney(revenue.net_sales))}</strong></div>
                <div><span>Gross Profit</span><strong>${escapeHtml(formatMoney(profit.gross_profit))}</strong></div>
                <div><span>Expenses</span><strong>${escapeHtml(formatMoney(profit.expenses))}</strong></div>
                <div><span>Net Income</span><strong>${escapeHtml(formatMoney(profit.net_income))}</strong></div>
            </div>

            ${caveat}

            <table class="sales-report-print-table financial-statement">
                <tbody>${financialStatementBody.innerHTML}</tbody>
            </table>

            <h3 class="financial-print-heading">Expenses by category</h3>
            <table class="sales-report-print-table">
                <thead><tr><th>Category</th><th class="is-count">Entries</th><th class="is-money">Amount</th></tr></thead>
                <tbody>${document.getElementById('financialExpenseBody').innerHTML}</tbody>
            </table>

            <h3 class="financial-print-heading">Month by month</h3>
            <table class="sales-report-print-table">
                <thead><tr><th>Month</th><th class="is-money">Net Sales</th><th class="is-money">Gross Profit</th><th class="is-money">Revenue with no cost recorded</th></tr></thead>
                <tbody>${document.getElementById('financialMonthlyBody').innerHTML}</tbody>
            </table>
        `;
    };

    const renderFinancialStatement = (result) => {
        const revenue = result.revenue || {};
        const coverage = result.cost_coverage || {};
        const profit = result.profit || {};

        document.getElementById('financialNetSales').textContent = formatMoney(revenue.net_sales);
        document.getElementById('financialExpenses').textContent = formatMoney(profit.expenses);

        // A shop that lost money this month should not have to read the statement to
        // find that out. The card carries the sign the same way the statement does.
        [['financialGrossProfit', profit.gross_profit], ['financialNetIncome', profit.net_income]]
            .forEach(([id, value]) => {
                const cell = document.getElementById(id);
                const negative = Number(value) < 0;
                cell.textContent = negative
                    ? `(${formatMoney(Math.abs(Number(value)))})`
                    : formatMoney(value);
                cell.classList.toggle('is-negative', negative);
            });
        document.getElementById('financialRangeLabel').textContent =
            `${formatDate(result.range.start_date)} \u2013 ${formatDate(result.range.end_date)}`;

        // Above the figures, not beneath them: a reader who stops at the first number
        // has already been told what it does and does not cover. An empty period is
        // told too, because a statement of zeros looks the same as a broken screen.
        if (financialCoverageNote) {
            const noSales = Number(revenue.sale_count || 0) === 0;
            const noExpenses = Number(profit.expenses || 0) === 0;
            financialCoverageNote.hidden = false;

            if (noSales && noExpenses) {
                setFinancialNote('', 'info',
                    'Nothing was recorded in this period. Try a wider period, or import the '
                    + 'sales from Settings if the books are kept elsewhere.');
            } else if (noSales) {
                setFinancialNote('', 'info',
                    'No sales were recorded in this period, so the statement below is expenses only.');
            } else if (coverage.complete === false) {
                // The share first: it is the one figure that says how much of this
                // report is an estimate. The amounts follow for anyone reconciling.
                setFinancialNote('is-warning', 'alert-triangle',
                    `<strong>${escapeHtml((Number(coverage.uncosted_share) * 100).toFixed(2))}%</strong>`
                    + ' of net sales has no purchase cost recorded'
                    + ` — <strong>${escapeHtml(formatMoney(coverage.uncosted_revenue))}</strong>`
                    + ` across ${escapeHtml(formatCount(coverage.uncosted_lines))} of`
                    + ` ${escapeHtml(formatCount(coverage.lines))} sold lines.`
                    + ' Gross profit and net income below cover only the remaining'
                    + ` <strong>${escapeHtml(formatMoney(coverage.costed_revenue))}</strong>.`);
            } else {
                financialCoverageNote.hidden = true;
            }
        }

        const rows = [
            financialRow('Gross sales', revenue.gross_sales),
            financialRow('Discounts', revenue.discounts, { step: true, negative: true }),
            financialRow('Returns', revenue.returns, { step: true, negative: true }),
            financialRow('Net sales', revenue.net_sales, { total: true }),
        ];

        if (coverage.complete === false) {
            rows.push(financialRow('Revenue with no purchase cost recorded',
                coverage.uncosted_revenue, { step: true, negative: true,
                    note: 'margin cannot be stated' }));
            rows.push(financialRow('Revenue the shop can cost', profit.costed_revenue, { total: true }));
        }

        // The caveat travels with the figure. The warning above the statement is read
        // once; the bottom line is the one that gets quoted, so it carries its own
        // scope rather than relying on the reader to remember.
        const partial = coverage.complete === false ? ' (costed sales only)' : '';

        rows.push(financialRow('Cost of goods sold', profit.cost_of_goods, { step: true, negative: true }));
        rows.push(financialRow(`Gross profit${partial}`, profit.gross_profit, { total: true,
            note: `${(Number(profit.gross_margin) * 100).toFixed(1)}% margin` }));
        rows.push(financialRow('Operating expenses', profit.expenses, { step: true, negative: true }));
        rows.push(financialRow(`Net income${partial}`, profit.net_income,
            { answer: true, negative: Number(profit.net_income) < 0 }));

        financialStatementBody.innerHTML = rows.join('');

        const byCategory = Array.isArray(result.expenses?.by_category) ? result.expenses.by_category : [];
        document.getElementById('financialExpenseBody').innerHTML = byCategory.length
            ? byCategory.map((row) => `<tr><td>${truncateText(row.category)}</td>`
                + `<td class="is-count">${escapeHtml(formatCount(row.entries))}</td>`
                + `<td class="is-money">${escapeHtml(formatMoney(row.amount))}</td></tr>`).join('')
            : '<tr><td colspan="3" class="products-table-empty">No expenses recorded in this period.</td></tr>';

        const months = Array.isArray(result.monthly) ? result.monthly : [];
        document.getElementById('financialMonthlyBody').innerHTML = months.length
            ? months.map((row) => `<tr><td>${escapeHtml(formatReportMonth(row.month))}</td>`
                + `<td class="is-money">${escapeHtml(formatMoney(row.net_sales))}</td>`
                + `<td class="is-money">${escapeHtml(formatMoney(row.gross_profit))}</td>`
                + `<td class="is-money">${escapeHtml(formatMoney(row.uncosted_revenue))}</td></tr>`).join('')
            : '<tr><td colspan="4" class="products-table-empty">No sales in this period.</td></tr>';

        renderFinancialPrintArea(result);
    };

    const loadFinancialReport = async () => {
        if (!financialStatementBody) return;
        try {
            const response = await fetch(`api/reports/financial.php?period=${encodeURIComponent(financialPeriod)}`,
                { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'The report could not be built.');
            renderFinancialStatement(result);
        } catch (error) {
            financialStatementBody.innerHTML =
                `<tr><td colspan="2" class="products-table-empty">${escapeHtml(error.message)}</td></tr>`;
        }
    };

    document.querySelectorAll('[data-financial-period]').forEach((button) => {
        button.addEventListener('click', () => {
            financialPeriod = button.dataset.financialPeriod;
            document.querySelectorAll('[data-financial-period]').forEach((other) => {
                other.classList.toggle('active', other === button);
            });
            void loadFinancialReport();
        });
    });

    // window.print() printed the sidebar, the topbar and the clock. The other four
    // reports write an isolated frame with print.css; this one joins them.
    // Both offers live on elements this panel rewrites, so the listeners sit on the
    // containers rather than on markup that is replaced on every load.
    // Either control re-asks the same question about a different set of days.
    dashboardChartsPeriod?.addEventListener('change', () => void loadDashboardTodayCharts());
    dashboardChartsMode?.addEventListener('change', () => void loadDashboardTodayCharts());

    document.getElementById('dashboardTrendStatus')?.addEventListener('click', (event) => {
        const button = event.target.closest('[data-trend-anchor]');
        if (!button) return;
        event.preventDefault();
        dashboardTrendAnchor = button.dataset.trendAnchor || 'today';
        void loadDashboardSalesTrend();
    });

    document.getElementById('dashboardForecastNote')?.addEventListener('click', (event) => {
        const button = event.target.closest('[data-trend-anchor]');
        if (!button) return;
        event.preventDefault();
        dashboardTrendAnchor = button.dataset.trendAnchor || 'today';
        void loadDashboardSalesTrend();
    });

    document.getElementById('printFinancialReportBtn')?.addEventListener('click', () => {
        printReportArea(financialPrintArea, 'FORGECAST Financial Report');
    });

    // --- past sales, brought in from the books they were kept in ------------------
    const salesImportModal = document.getElementById('salesImportModal');
    const salesImportFile = document.getElementById('salesImportFile');
    const salesImportFeedback = document.getElementById('salesImportFeedback');
    const salesImportResults = document.getElementById('salesImportResults');
    const salesImportProgress = document.getElementById('salesImportProgress');
    const salesImportFileErrors = document.getElementById('salesImportFileErrors');
    const salesImportPreviewWrap = document.getElementById('salesImportPreviewWrap');
    const salesImportPreviewBody = document.getElementById('salesImportPreviewBody');
    const salesImportBatchesBody = document.getElementById('salesImportBatchesBody');
    const confirmSalesImport = document.getElementById('confirmSalesImport');
    let salesImportIsBusy = false;

    const setSalesImportFeedback = (message = '', type = '') => {
        if (!salesImportFeedback) return;
        salesImportFeedback.textContent = message;
        salesImportFeedback.className = 'form-feedback';
        if (type) salesImportFeedback.classList.add(type);
    };

    const resetSalesImport = () => {
        if (salesImportFile) salesImportFile.value = '';
        const name = document.getElementById('salesImportFileName');
        if (name) name.textContent = 'No file selected';
        if (salesImportResults) salesImportResults.hidden = true;
        if (salesImportPreviewWrap) salesImportPreviewWrap.hidden = true;
        if (salesImportFileErrors) { salesImportFileErrors.hidden = true; salesImportFileErrors.innerHTML = ''; }
        if (salesImportProgress) salesImportProgress.hidden = true;
        if (confirmSalesImport) confirmSalesImport.disabled = true;
        setSalesImportFeedback();
    };

    const closeSalesImportModal = (force = false) => {
        if (!salesImportModal || (salesImportIsBusy && !force)) return;
        salesImportModal.classList.remove('active');
        salesImportModal.setAttribute('aria-hidden', 'true');
        resetSalesImport();
    };

    const renderSalesImportBatches = (batches) => {
        if (!salesImportBatchesBody) return;
        if (!batches.length) {
            salesImportBatchesBody.innerHTML =
                '<tr><td colspan="6" class="products-table-empty">No imports yet.</td></tr>';
            return;
        }
        salesImportBatchesBody.innerHTML = batches.map((batch) => {
            const covering = batch.earliest_sale_date
                ? `${String(batch.earliest_sale_date).slice(0, 10)} to ${String(batch.latest_sale_date).slice(0, 10)}`
                : '-';
            // A return written against one of these sales is a record made after the
            // import and pointing at it, so the batch stops being removable. Saying so
            // here beats a refusal after the person has already decided.
            const action = batch.can_remove
                ? `<button type="button" class="backup-action-btn delete" data-remove-sales-import="${batch.id}">Remove</button>`
                : `<span class="products-table-empty">${escapeHtml(pluraliseReturns(batch.return_count))}</span>`;
            return `<tr>
                <td>${truncateText(batch.filename)}</td>
                <td>${escapeHtml(covering)}</td>
                <td>${escapeHtml(String(batch.sale_count))}</td>
                <td class="money-cell">${escapeHtml(formatMoney(batch.total_amount))}</td>
                <td>${escapeHtml(String(batch.imported_by_name))}</td>
                <td>${action}</td>
            </tr>`;
        }).join('');
    };

    const pluraliseReturns = (count) => (count === 1
        ? 'Has a return'
        : `Has ${count} returns`);

    const loadSalesImportBatches = async () => {
        try {
            const response = await fetch('api/sales/import_batches.php', { cache: 'no-store' });
            const result = await response.json();
            renderSalesImportBatches(Array.isArray(result.batches) ? result.batches : []);
        } catch (error) {
            renderSalesImportBatches([]);
        }
    };

    const renderSalesImportPreview = (result) => {
        const summary = result.summary || {};
        const rows = Array.isArray(result.rows) ? result.rows : [];
        const fileErrors = Array.isArray(result.file_errors) ? result.file_errors : [];

        document.getElementById('salesImportRows').textContent = Number(summary.rows || 0).toLocaleString();
        document.getElementById('salesImportSales').textContent = Number(summary.sales || 0).toLocaleString();
        document.getElementById('salesImportTotal').textContent = formatMoney(summary.total_amount || 0);
        document.getElementById('salesImportInvalid').textContent = Number(summary.invalid || 0).toLocaleString();

        if (salesImportFileErrors) {
            salesImportFileErrors.hidden = fileErrors.length === 0;
            salesImportFileErrors.innerHTML = fileErrors.length
                ? `<ul>${fileErrors.map((error) => `<li>${escapeHtml(error)}</li>`).join('')}</ul>`
                : '';
        }

        if (salesImportPreviewWrap) salesImportPreviewWrap.hidden = rows.length === 0;
        if (salesImportPreviewBody) {
            salesImportPreviewBody.innerHTML = rows.map((row) => {
                const errors = Array.isArray(row.errors) ? row.errors : [];
                const status = errors.length
                    ? `<span class="import-validation-error">${errors.map(escapeHtml).join('<br>')}</span>`
                    : '<span class="import-validation-ok">Ready to import</span>';
                return `<tr>
                    <td>${escapeHtml(String(row.line))}</td>
                    <td>${escapeHtml(String(row.receipt_no))}</td>
                    <td>${escapeHtml(String(row.sale_date))}</td>
                    <td>${truncateText(row.product_name || row.product_code)}</td>
                    <td>${escapeHtml(String(row.quantity))}</td>
                    <td>${status}</td>
                </tr>`;
            }).join('');
        }

        if (salesImportResults) salesImportResults.hidden = false;
        if (confirmSalesImport) confirmSalesImport.disabled = !result.valid;
        if (!result.valid) {
            setSalesImportFeedback('Fix the rows above, save the file, and choose it again.', 'error');
        } else {
            setSalesImportFeedback(`${summary.sales} sale${summary.sales === 1 ? '' : 's'} ready. Stock will not be changed.`, 'success');
        }
    };

    const previewSalesImport = async () => {
        const file = salesImportFile?.files?.[0];
        if (!file) return;
        salesImportIsBusy = true;
        if (salesImportProgress) salesImportProgress.hidden = false;
        if (salesImportResults) salesImportResults.hidden = true;
        setSalesImportFeedback();
        try {
            const body = new FormData();
            body.append('file', file);
            const response = await fetch('api/sales/import_preview.php', { method: 'POST', body });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'That file could not be read.');
            renderSalesImportPreview(result);
        } catch (error) {
            setSalesImportFeedback(error.message, 'error');
            if (confirmSalesImport) confirmSalesImport.disabled = true;
        } finally {
            salesImportIsBusy = false;
            if (salesImportProgress) salesImportProgress.hidden = true;
        }
    };

    salesImportFile?.addEventListener('change', () => {
        const file = salesImportFile.files?.[0];
        const name = document.getElementById('salesImportFileName');
        if (name) name.textContent = file ? file.name : 'No file selected';
        if (file) void previewSalesImport();
    });

    document.getElementById('openSalesImportModal')?.addEventListener('click', () => {
        if (!salesImportModal) return;
        resetSalesImport();
        salesImportModal.classList.add('active');
        salesImportModal.setAttribute('aria-hidden', 'false');
    });

    // The batch list is on the settings panel rather than inside the window, so it is
    // filled when that tab is opened - the way to undo an import should not be hidden
    // behind the button that makes one.
    document.querySelector('[data-settings-tab="import"]')
        ?.addEventListener('click', () => { void loadSalesImportBatches(); });

    document.getElementById('downloadSalesImportTemplate')?.addEventListener('click', () => {
        window.location.href = 'api/sales/import_template.php';
    });

    [document.getElementById('closeSalesImportModal'), document.getElementById('cancelSalesImport')]
        .forEach((button) => button?.addEventListener('click', () => closeSalesImportModal()));
    salesImportModal?.addEventListener('click', (event) => {
        if (event.target === salesImportModal) closeSalesImportModal();
    });

    confirmSalesImport?.addEventListener('click', async () => {
        const file = salesImportFile?.files?.[0];
        if (!file || confirmSalesImport.disabled) return;

        const confirmed = await showAccountConfirmDialog({
            title: 'Import these sales?',
            message: `${file.name} - recorded as past sales. Stock will not be changed.`,
            confirmText: 'Import Sales',
            variant: 'default',
        });
        if (!confirmed) return;

        salesImportIsBusy = true;
        confirmSalesImport.disabled = true;
        setIconButtonLabel(confirmSalesImport, 'Importing...');
        try {
            const body = new FormData();
            body.append('file', file);
            const response = await fetch('api/sales/import.php', { method: 'POST', body });
            const result = await response.json();
            if (!response.ok || !result.success) {
                if (result.rows) renderSalesImportPreview(result);
                throw new Error(result.message || 'The import did not go through.');
            }
            showManagerToast(result.message, 'success');
            salesImportIsBusy = false;
            closeSalesImportModal(true);
            // The day's figures, the charts and what the forecast learns from all
            // change when history arrives, so the section is asked again rather than
            // left showing what it held before - and the new batch has to appear in
            // the list that can take it back out.
            await Promise.all([loadSalesImportBatches(), loadSalesReport?.(), loadDashboard?.()]
                .filter(Boolean));
        } catch (error) {
            setSalesImportFeedback(error.message, 'error');
        } finally {
            salesImportIsBusy = false;
            setIconButtonLabel(confirmSalesImport, 'Import Sales');
            confirmSalesImport.disabled = false;
        }
    });

    salesImportBatchesBody?.addEventListener('click', async (event) => {
        const button = event.target.closest('[data-remove-sales-import]');
        if (!button) return;
        const row = button.closest('tr');
        const confirmed = await showAccountConfirmDialog({
            title: 'Remove this import?',
            message: `${row?.cells?.[0]?.textContent?.trim() || 'This import'} - its sales will be deleted. Stock is not changed.`,
            confirmText: 'Remove Import',
            variant: 'danger',
        });
        if (!confirmed) return;

        button.disabled = true;
        try {
            const result = await postJson('api/sales/import_delete.php', { id: Number(button.dataset.removeSalesImport) });
            showManagerToast(result.message, 'success');
            await loadSalesImportBatches();
            await Promise.all([loadSalesReport?.(), loadDashboard?.()].filter(Boolean));
        } catch (error) {
            showManagerToast(error.message, 'error');
            button.disabled = false;
        }
    });

    const setAccountStatus = async (account, action) => {
        if (!account) return false;

        if (isOwnAccount(account) && ['disable', 'archive', 'restore'].includes(action)) {
            showManagerToast('You cannot disable or archive your own account.', 'error');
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
                variant: 'success',
            },
            archive: {
                title: 'Archive account?',
                message: `${accountName} will be moved to Archived Accounts.`,
                confirmText: 'Archive',
                variant: 'neutral',
            },
            restore: {
                title: 'Unarchive account?',
                message: `${accountName} will return to Active Accounts and can login again.`,
                confirmText: 'Unarchive',
                variant: 'success',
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
        if (!product || !['activate', 'deactivate', 'archive', 'restore', 'delete'].includes(action)) return;

        const productName = product.name || 'this product';
        const isDelete = action === 'delete';
        const actionCopy = {
            archive: ['Archive product?', `${productName} will be marked inactive and moved to Archived products.`, 'Archive'],
            restore: ['Restore product?', `${productName} will return as Inactive so you can review it before activation.`, 'Restore'],
            delete: ['Delete product permanently?', `${productName} will be removed from product lists. Existing transaction history will stay safe.`, 'Delete'],
        }[action];
        if (actionCopy) {
            const confirmed = await showAccountConfirmDialog({
                title: actionCopy[0],
                message: actionCopy[1],
                confirmText: actionCopy[2],
                variant: isDelete ? 'danger' : action === 'archive' ? 'neutral' : 'success',
            });

            if (!confirmed) return;
        }

        try {
            const response = await fetch('api/products/set_status.php', {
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

            if (productsStatus && !['activate', 'deactivate'].includes(action)) {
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
            variant: isDelete ? 'danger' : 'neutral',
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
            showManagerToast(result.message || 'Supplier updated successfully.', 'success');
        } catch (error) {
            if (suppliersStatus) {
                suppliersStatus.textContent = error.message || 'Failed to update supplier.';
                suppliersStatus.className = 'products-status error';
            }
        }
    };

    const loadAccounts = async () => {
        if (!accountsStatus) return;
        const loadController = startLatestManagerLoad('accounts');

        accountsStatus.textContent = 'Loading accounts...';
        accountsStatus.className = 'accounts-status';
        if (accountsTableBody) accountsTableBody.innerHTML = managerTableLoadingMarkup(5, 'Loading accounts...');

        try {
            const response = await fetch(`api/users/list_accounts.php?view=${encodeURIComponent(accountsCurrentView)}`, {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('accounts', loadController)) return;

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load accounts.');
            }

            accountsCache = result.accounts || [];
            renderAccountsSummary(result.summary || {});
            renderAccounts();
        } catch (error) {
            if (isCancelledManagerLoad(error, 'accounts', loadController)) return;
            if (accountsTableBody) accountsTableBody.innerHTML = managerTableErrorMarkup(5, error.message || 'Failed to load accounts.', 'accounts');
            accountsStatus.textContent = error.message || 'Failed to load accounts.';
            accountsStatus.className = 'accounts-status error';
        } finally {
            finishLatestManagerLoad('accounts', loadController);
        }
    };

    const ensureManagerSession = async () => {
        try {
            const response = await fetch('api/auth/session.php', { cache: 'no-store' });
            const result = await response.json();

            if (!result.authenticated || result.user?.role !== 'manager') {
                window.location.replace('login.html');
            } else if (result.user?.must_change_password) {
                window.location.replace('change_password.html');
            } else {
                updateManagerIdentity(result.user || {});
                loadManagerProfile();
                void loadManagerNotifications();
            }
        } catch (error) {
            window.location.replace('login.html');
        }
    };

    ensureManagerSession();

    window.addEventListener('pageshow', () => {
        ensureManagerSession();
    });

    updateManagerHeaderDate();
    window.setInterval(updateManagerHeaderDate, 30000);
    window.setInterval(() => {
        if (!document.hidden) void loadManagerNotifications();
    }, 30000);

    // a sale at the counter should show here without a reload, so the marker
    // check runs oftener than the notification list and costs one small request
    void watchForChanges();
    window.setInterval(() => {
        if (document.hidden) return;
        // the second call costs nothing and catches a section left stale because a
        // dialog was open, or a report was paged past the first, when it moved
        void watchForChanges();
        reloadStaleSections();
    }, 10000);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) return;
        void loadManagerNotifications();
        void watchForChanges();
    });

    if (productCodeInput) {
        productCodeInput.value = generateProductCode();
    }

    [
        itemNameInput,
        itemCategoryInput,
        itemSupplierInput,
        purchaseUnitInput,
        costPerPurchaseUnitInput,
        soldDifferentUnitInput,
        sellingUnitInput,
        unitsPerPurchaseInput,
        itemPriceInput,
        wholesalePriceInput,
        initialStockPurchaseUnitsInput,
        targetStockInput,
    ].forEach((input) => {
        if (!input) return;

        input.addEventListener('input', updateItemSummary);
        input.addEventListener('change', updateItemSummary);
    });

    updateItemSummary();

    editItemPriceInput?.addEventListener('input', updateEditItemMargin);
    editItemPriceInput?.addEventListener('change', updateEditItemMargin);
    editWholesalePriceInput?.addEventListener('input', updateEditItemMargin);
    editWholesalePriceInput?.addEventListener('change', updateEditItemMargin);


    [productsSearch, productsCategoryFilter, productsStatusFilter].forEach((control) => {
        if (!control) return;

        control.addEventListener('input', () => {
            renderProducts();
        });
        control.addEventListener('change', () => {
            renderProducts();
        });
    });

    const syncProductsStatusFilter = () => {
        const currentView = productsStatusFilter?.value || 'active';
        const labels = { all: 'All Statuses', active: 'Active', inactive: 'Inactive', archived: 'Archived', 'below-cost': 'Below Cost' };
        if (productsStatusFilterLabel) productsStatusFilterLabel.textContent = labels[currentView] || 'Active';
        productsStatusViewOptions.forEach((option) => {
            option.classList.toggle('active', option.dataset.productsStatusView === currentView);
        });
    };

    productsStatusFilterBtn?.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = productsStatusFilterMenu?.classList.toggle('active') || false;
        productsStatusFilterBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    productsStatusViewOptions.forEach((option) => {
        option.addEventListener('click', (event) => {
            event.stopPropagation();
            const view = option.dataset.productsStatusView || 'active';
            if (productsStatusFilter) productsStatusFilter.value = view;
            productsStatusFilterMenu?.classList.remove('active');
            productsStatusFilterBtn?.setAttribute('aria-expanded', 'false');
            syncProductsStatusFilter();
            renderProducts();
        });
    });

    syncProductsStatusFilter();

    [criticalSearch, criticalCategoryFilter, criticalStatusFilter].forEach((control) => {
        if (!control) return;

        control.addEventListener('input', () => {
            renderCriticalStock();
        });
        control.addEventListener('change', () => {
            renderCriticalStock();
        });
    });

    stockSummaryFilters.forEach((button) => {
        button.addEventListener('click', () => {
            if (criticalStatusFilter) criticalStatusFilter.value = button.dataset.stockSummaryFilter || '';
            renderCriticalStock();
        });
    });

    exportStockBtn?.addEventListener('click', exportStockToWorkbook);
    receiveStockBtn?.addEventListener('click', () => {
        document.querySelector('.menu-item[data-section="stock-receiving"]')?.click();
    });

    movementHistorySearch?.addEventListener('input', () => {
        window.clearTimeout(movementHistorySearchTimer);
        movementHistorySearchTimer = window.setTimeout(loadMovementHistory, 250);
    });
    [movementHistoryType, movementHistoryStartDate, movementHistoryEndDate].forEach((control) => {
        control?.addEventListener('change', () => loadMovementHistory());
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

    [wholesaleReportStartDate, wholesaleReportEndDate].forEach((control) => {
        if (!control) return;
        control.addEventListener('change', () => {
            setWholesaleReportRangeActive('custom');
            loadWholesaleReport();
        });
    });

    wholesaleReportRangeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            applyWholesaleReportRange(button.dataset.wholesaleRange || 'today');
        });
    });

    if (returnReportSearch) {
        returnReportSearch.addEventListener('input', () => {
            loadReturnReport();
        });
    }

    let salesSearchTimer = null;
    const debounceReportSearch = (input, load) => {
        input?.addEventListener('input', () => {
            window.clearTimeout(salesSearchTimer);
            salesSearchTimer = window.setTimeout(() => void load(), 200);
        });
    };
    debounceReportSearch(salesReportSearch, loadSalesReport);
    debounceReportSearch(wholesaleReportSearch, loadWholesaleReport);

    [salesReportTableBody, wholesaleReportTableBody].forEach((body) => {
        body?.addEventListener('click', (event) => {
            const trigger = event.target.closest('[data-sale-details]');
            if (trigger) openSaleDetails(trigger.dataset.saleDetails);
        });
    });
    document.getElementById('closeSaleDetails')?.addEventListener('click', closeSaleDetails);
    document.getElementById('closeSaleDetailsBtn')?.addEventListener('click', closeSaleDetails);
    saleDetailsModal?.addEventListener('click', (event) => {
        if (event.target === saleDetailsModal) closeSaleDetails();
    });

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


    purchaseReportSearch?.addEventListener('input', () => {
        window.clearTimeout(purchaseReportSearchTimer);
        purchaseReportSearchTimer = window.setTimeout(() => void loadPurchaseReport(), 250);
    });
    purchaseReportSupplierFilter?.addEventListener('change', () => void loadPurchaseReport());
    [purchaseReportStartDate, purchaseReportEndDate].forEach((control) => {
        control?.addEventListener('change', () => {
            setPurchaseReportRangeActive('custom');
            void loadPurchaseReport();
        });
    });
    purchaseReportRangeButtons.forEach((button) => {
        button.addEventListener('click', () => applyPurchaseReportRange(button.dataset.purchaseRange || 'today'));
    });

    [expenseCategoryFilter, expenseStatusFilter].forEach((input) => input?.addEventListener('change', () => {
        expenseCurrentPage = 1;
        loadExpenses();
    }));
    [expenseStartDate, expenseEndDate].forEach((input) => input?.addEventListener('change', () => {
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
    managerExpenseForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (saveManagerExpenseBtn) saveManagerExpenseBtn.disabled = true;
        if (managerExpenseFeedback) {
            managerExpenseFeedback.textContent = '';
            managerExpenseFeedback.className = 'form-feedback';
        }
        try {
            const payload = {
                expense_date: document.getElementById('managerExpenseDate')?.value,
                category: document.getElementById('managerExpenseCategory')?.value,
                description: document.getElementById('managerExpenseDescription')?.value.trim(),
                amount: document.getElementById('managerExpenseAmount')?.value,
                payee: document.getElementById('managerExpensePayee')?.value.trim(),
                payment_method: document.getElementById('managerExpensePaymentMethod')?.value,
                reference_no: document.getElementById('managerExpenseReference')?.value.trim(),
                notes: document.getElementById('managerExpenseNotes')?.value.trim(),
            };
            const response = await fetch('api/expenses/create.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to record expense.');
            managerExpenseModal?.classList.remove('active');
            managerExpenseModal?.setAttribute('aria-hidden', 'true');
            managerExpenseForm.reset();
            await loadExpenses();
            showManagerToast(result.message, 'success');
        } catch (error) {
            if (managerExpenseFeedback) {
                managerExpenseFeedback.textContent = error.message || 'Unable to record expense.';
                managerExpenseFeedback.className = 'form-feedback error';
            }
        } finally {
            if (saveManagerExpenseBtn) saveManagerExpenseBtn.disabled = false;
        }
    });
    document.getElementById('openManagerExpenseModal')?.addEventListener('click', openManagerExpenseForm);
    document.getElementById('closeManagerExpenseModal')?.addEventListener('click', () => closeModals());
    document.getElementById('cancelManagerExpenseModal')?.addEventListener('click', () => closeModals());
    managerExpenseModal?.addEventListener('click', (event) => {
        if (event.target === managerExpenseModal) closeModals();
    });

    expenseTableBody?.addEventListener('click', async (event) => {
        const voidButton = event.target.closest('[data-void-expense]');
        if (voidButton) {
            const expense = expenseRows.find((row) => String(row.id) === String(voidButton.dataset.voidExpense));
            openExpenseVoidModal(expense);
            return;
        }
        const restoreButton = event.target.closest('[data-restore-expense]');
        if (restoreButton) {
            const expense = expenseRows.find((row) => String(row.id) === String(restoreButton.dataset.restoreExpense));
            openExpenseRestoreModal(expense);
        }
    });

    document.getElementById('closeExpenseVoidModal')?.addEventListener('click', closeExpenseVoidModal);
    document.getElementById('cancelExpenseVoidBtn')?.addEventListener('click', closeExpenseVoidModal);
    expenseVoidModal?.addEventListener('click', (event) => {
        if (event.target === expenseVoidModal) closeExpenseVoidModal();
    });
    expenseVoidForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!pendingVoidExpense) return;
        const reason = expenseVoidReason?.value.trim() || '';
        if (!reason) {
            if (expenseVoidFeedback) {
                expenseVoidFeedback.textContent = 'Void reason is required.';
                expenseVoidFeedback.className = 'form-feedback error';
            }
            expenseVoidReason?.focus();
            return;
        }
        if (confirmVoidExpenseBtn) confirmVoidExpenseBtn.disabled = true;
        try {
            const response = await fetch('api/expenses/delete.php', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: Number(pendingVoidExpense.id), reason }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to void expense.');
            closeExpenseVoidModal();
            await loadExpenses();
            showManagerToast(result.message, 'success');
        } catch (error) {
            if (expenseVoidFeedback) {
                expenseVoidFeedback.textContent = error.message || 'Unable to void expense.';
                expenseVoidFeedback.className = 'form-feedback error';
            }
        } finally {
            if (confirmVoidExpenseBtn) confirmVoidExpenseBtn.disabled = false;
        }
    });

    document.getElementById('closeExpenseRestoreModal')?.addEventListener('click', closeExpenseRestoreModal);
    document.getElementById('cancelExpenseRestoreBtn')?.addEventListener('click', closeExpenseRestoreModal);
    expenseRestoreModal?.addEventListener('click', (event) => {
        if (event.target === expenseRestoreModal) closeExpenseRestoreModal();
    });
    expenseRestoreForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!pendingRestoreExpense) return;
        const reason = expenseRestoreReason?.value.trim() || '';
        if (!reason) {
            if (expenseRestoreFeedback) {
                expenseRestoreFeedback.textContent = 'Restore reason is required.';
                expenseRestoreFeedback.className = 'form-feedback error';
            }
            expenseRestoreReason?.focus();
            return;
        }
        if (confirmRestoreExpenseBtn) confirmRestoreExpenseBtn.disabled = true;
        try {
            const response = await fetch('api/expenses/restore.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: Number(pendingRestoreExpense.id), reason }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to restore expense.');
            closeExpenseRestoreModal();
            await loadExpenses();
            showManagerToast(result.message, 'success');
        } catch (error) {
            if (expenseRestoreFeedback) {
                expenseRestoreFeedback.textContent = error.message || 'Unable to restore expense.';
                expenseRestoreFeedback.className = 'form-feedback error';
            }
        } finally {
            if (confirmRestoreExpenseBtn) confirmRestoreExpenseBtn.disabled = false;
        }
    });

    if (productsTableBody) {
        productsTableBody.addEventListener('click', async (event) => {
            const statusMenuButton = event.target.closest('[data-product-status-menu]');
            if (statusMenuButton) {
                event.stopPropagation();
                const menu = productsTableBody.querySelector(`[data-product-status-menu-panel="${statusMenuButton.dataset.productStatusMenu}"]`);
                const wasOpen = menu?.classList.contains('active');
                closeProductActionMenus();
                if (menu && !wasOpen) {
                    menu.classList.add('active');
                    statusMenuButton.setAttribute('aria-expanded', 'true');
                    positionProductActionMenu(menu, statusMenuButton);
                }
                return;
            }

            const actionButton = event.target.closest('[data-product-action]');
            if (actionButton) {
                event.stopPropagation();
                if (actionButton.disabled) return;
                const product = productsCache.find((item) => String(item.id) === String(actionButton.dataset.productId));
                closeProductActionMenus();

                if (actionButton.dataset.productAction === 'view') {
                    openProductDetails(product);
                    return;
                }

                if (actionButton.dataset.productAction === 'edit') {
                    openEditItemModal(product);
                    return;
                }

                if (['activate', 'deactivate', 'archive', 'restore', 'delete'].includes(actionButton.dataset.productAction)) {
                    await setProductStatus(product, actionButton.dataset.productAction);
                }
                return;
            }
        });
    }

    const closeOpenProductMenus = () => {
        if (document.querySelector('.product-status-menu.active')) {
            closeProductActionMenus();
        }
    };

    productsTableWrap?.addEventListener('scroll', closeOpenProductMenus, { passive: true });
    window.addEventListener('resize', closeOpenProductMenus);
    window.addEventListener('scroll', () => {
        if (document.body.classList.contains('products-page-active')) closeOpenProductMenus();
    }, { passive: true });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.products-actions-cell, .product-status-cell')) {
            closeProductActionMenus();
            closeSupplierActionMenus();
        }
        if (!event.target.closest('.products-status-filter')) {
            productsStatusFilterMenu?.classList.remove('active');
            productsStatusFilterBtn?.setAttribute('aria-expanded', 'false');
        }
    });




    // The iframe document has no URL of its own, so a relative href would not
    // resolve. Same-origin, which is what style-src 'self' allows.
    const printStylesheetHref = new URL('css/print.css', window.location.href).href;

    const printReportArea = (printArea, title = 'FORGECAST Report') => {
        if (!printArea || !printArea.innerHTML.trim()) {
            showManagerToast('No report data to print.', 'error');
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
            showManagerToast('Unable to prepare print view.', 'error');
            return;
        }

        documentRef.open();
        documentRef.write(`
            <!doctype html>
            <html>
            <head>
                <meta charset="utf-8">
                <title></title>
                <link rel="stylesheet" href="${printStylesheetHref}">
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

        // Printing before the stylesheet lands looks exactly like the bug this
        // replaced, so wait for it. frame.onload covers the logo too; the
        // timeout is only a backstop if either never resolves.
        const printStyles = documentRef.querySelector('link[rel="stylesheet"]');
        if (printStyles && !printStyles.sheet) {
            printStyles.addEventListener('load', runPrint, { once: true });
            printStyles.addEventListener('error', runPrint, { once: true });
        }
        frame.onload = runPrint;
        window.setTimeout(runPrint, 2000);
    };

    if (printSalesReportBtn) {
        printSalesReportBtn.addEventListener('click', async () => {
            try {
                const result = await fetchCompleteReport('api/reports/sales.php', {
                    start_date: salesReportStartDate?.value || todayInputValue(),
                    end_date: salesReportEndDate?.value || todayInputValue(),
                    mode: 'retail',
                });
                const loadedRows = salesReportRows;
                salesReportRows = Array.isArray(result.sales) ? result.sales : [];
                renderSalesReportPrintArea(result.summary || {});
                printReportArea(salesReportPrintArea, 'FORGECAST Sales Report');
                salesReportRows = loadedRows;
            } catch (error) {
                showManagerToast(error.message || 'Unable to prepare the sales report.', 'error');
            }
        });
    }

    if (exportSalesReportBtn) {
        exportSalesReportBtn.addEventListener('click', async () => {
            try {
                const result = await fetchCompleteReport('api/reports/sales.php', {
                    start_date: salesReportStartDate?.value || todayInputValue(),
                    end_date: salesReportEndDate?.value || todayInputValue(),
                    mode: 'retail',
                });
                exportSalesReportToExcel(Array.isArray(result.sales) ? result.sales : []);
            } catch (error) {
                showManagerToast(error.message || 'Unable to export the sales report.', 'error');
            }
        });
    }

    if (printWholesaleReportBtn) {
        printWholesaleReportBtn.addEventListener('click', async () => {
            try {
                const result = await fetchCompleteReport('api/reports/sales.php', {
                    start_date: wholesaleReportStartDate?.value || todayInputValue(),
                    end_date: wholesaleReportEndDate?.value || todayInputValue(),
                    mode: 'wholesale',
                });
                const loadedRows = wholesaleReportRows;
                wholesaleReportRows = Array.isArray(result.sales) ? result.sales : [];
                renderWholesaleReportPrintArea(result.summary || {});
                printReportArea(wholesaleReportPrintArea, 'FORGECAST Wholesale Sales Report');
                wholesaleReportRows = loadedRows;
            } catch (error) {
                showManagerToast(error.message || 'Unable to prepare the wholesale report.', 'error');
            }
        });
    }

    if (exportWholesaleReportBtn) {
        exportWholesaleReportBtn.addEventListener('click', async () => {
            try {
                const result = await fetchCompleteReport('api/reports/sales.php', {
                    start_date: wholesaleReportStartDate?.value || todayInputValue(),
                    end_date: wholesaleReportEndDate?.value || todayInputValue(),
                    mode: 'wholesale',
                });
                exportWholesaleReportToExcel(Array.isArray(result.sales) ? result.sales : []);
            } catch (error) {
                showManagerToast(error.message || 'Unable to export the wholesale report.', 'error');
            }
        });
    }

    if (printReturnReportBtn) {
        printReturnReportBtn.addEventListener('click', async () => {
            try {
                const params = {
                    start_date: returnReportStartDate?.value || todayInputValue(),
                    end_date: returnReportEndDate?.value || todayInputValue(),
                };
                if (returnReportSearch?.value.trim()) params.search = returnReportSearch.value.trim();
                const result = await fetchCompleteReport('api/reports/returns.php', params);
                const loadedRows = returnReportRows;
                returnReportRows = Array.isArray(result.returns) ? result.returns : [];
                renderReturnReportPrintArea(result.summary || {});
                printReportArea(returnReportPrintArea, 'FORGECAST Return Report');
                returnReportRows = loadedRows;
            } catch (error) {
                showManagerToast(error.message || 'Unable to prepare the return report.', 'error');
            }
        });
    }

    if (exportReturnReportBtn) {
        exportReturnReportBtn.addEventListener('click', async () => {
            try {
                const params = {
                    start_date: returnReportStartDate?.value || todayInputValue(),
                    end_date: returnReportEndDate?.value || todayInputValue(),
                };
                if (returnReportSearch?.value.trim()) params.search = returnReportSearch.value.trim();
                const result = await fetchCompleteReport('api/reports/returns.php', params);
                exportReturnReportToExcel(Array.isArray(result.returns) ? result.returns : []);
            } catch (error) {
                showManagerToast(error.message || 'Unable to export the return report.', 'error');
            }
        });
    }

    if (printPurchaseReportBtn) {
        printPurchaseReportBtn.addEventListener('click', async () => {
            try {
                const result = await fetchCompleteReport('api/stock_receiving/list.php', purchaseReportRequestParams(1));
                const loadedRows = purchaseReportRows;
                purchaseReportRows = Array.isArray(result.receipts) ? result.receipts : [];
                renderPurchaseReportPrintArea(result.summary || {});
                printReportArea(purchaseReportPrintArea, 'FORGECAST Purchase Report');
                purchaseReportRows = loadedRows;
            } catch (error) {
                showManagerToast(error.message || 'Unable to prepare the purchase report.', 'error');
            }
        });
    }

    if (exportPurchaseReportBtn) {
        exportPurchaseReportBtn.addEventListener('click', async () => {
            try {
                const result = await fetchCompleteReport('api/stock_receiving/list.php', purchaseReportRequestParams(1));
                exportPurchaseReportToExcel(Array.isArray(result.receipts) ? result.receipts : []);
            } catch (error) {
                showManagerToast(error.message || 'Unable to export the purchase report.', 'error');
            }
        });
    }

    window.addEventListener('afterprint', () => {
        document.body.classList.remove('printing-sales-report');
        document.body.classList.remove('printing-return-report');
    });

    const syncAccountsStatusFilter = () => {
        const labels = {
            all: 'All Accounts',
            active: 'Active',
            disabled: 'Disabled',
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
        accountsStatusFilterBtn.setAttribute('aria-expanded', String(accountsStatusMenu?.classList.contains('active')));
    });

    accountsViewOptions.forEach((option) => {
        option.addEventListener('click', () => {
            const view = option.dataset.accountsView || 'active';

            if (view === accountsCurrentView) {
                accountsStatusMenu?.classList.remove('active');
                accountsStatusFilterBtn?.setAttribute('aria-expanded', 'false');
                return;
            }

            accountsCurrentView = view;
            accountsSearch.value = '';
            accountsStatusMenu?.classList.remove('active');
            accountsStatusFilterBtn?.setAttribute('aria-expanded', 'false');
            syncAccountsStatusFilter();
            loadAccounts();
        });
    });

    syncAccountsStatusFilter();

    [accountsSearch].forEach((control) => {
        if (!control) return;

        control.addEventListener('input', () => {
            renderAccounts();
        });
        control.addEventListener('change', () => {
            renderAccounts();
        });
    });




    if (criticalTableBody) {
        criticalTableBody.addEventListener('click', (event) => {
            const adjustmentButton = event.target.closest('[data-adjust-stock-product-id]');
            if (!adjustmentButton) return;

            const product = productsCache.find((item) => String(item.id) === String(adjustmentButton.dataset.adjustStockProductId));
            if (product) openStockAdjustmentModal(product);
        });
    }

    stockAdjustmentType?.addEventListener('change', syncStockAdjustmentType);
    stockAdjustmentTypeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            if (stockAdjustmentType) stockAdjustmentType.value = button.dataset.stockAdjustmentType || 'in';
            syncStockAdjustmentType();
        });
    });
    stockAdjustmentQuantity?.addEventListener('input', syncStockAdjustmentPreview);
    closeStockAdjustmentModalBtn?.addEventListener('click', closeStockAdjustmentModal);
    cancelStockAdjustmentBtn?.addEventListener('click', closeStockAdjustmentModal);
    stockAdjustmentModal?.addEventListener('click', (event) => {
        if (event.target === stockAdjustmentModal) closeStockAdjustmentModal();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && stockAdjustmentModal?.classList.contains('active')) {
            closeStockAdjustmentModal();
        }
    });

    stockAdjustmentForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!selectedStockAdjustmentProduct || !saveStockAdjustmentBtn) return;

        const adjustmentType = stockAdjustmentType?.value || '';
        const quantityValue = stockAdjustmentQuantity?.value.trim() || '';
        const reason = stockAdjustmentReason?.value.trim() || '';
        const validQuantity = /^\d+(?:\.\d{1,2})?$/.test(quantityValue);
        const quantity = Number(quantityValue);
        const currentStock = Number(selectedStockAdjustmentProduct.stock || 0);
        const targetStock = Number(selectedStockAdjustmentProduct.target_stock || 0);

        setStockAdjustmentFeedback();

        if (!['in', 'out'].includes(adjustmentType)) {
            setStockAdjustmentFeedback('Please select a valid adjustment type.', 'error');
            stockAdjustmentType?.focus();
            return;
        }

        if (!validQuantity || !Number.isFinite(quantity) || quantity <= 0 || quantity > 9999999999.99) {
            setStockAdjustmentFeedback('Quantity must be greater than zero with up to two decimal places.', 'error');
            stockAdjustmentQuantity?.focus();
            return;
        }

        if (!reason || reason.length > 255) {
            setStockAdjustmentFeedback('Reason is required and must not exceed 255 characters.', 'error');
            stockAdjustmentReason?.focus();
            return;
        }

        if (adjustmentType === 'out' && quantity > currentStock) {
            setStockAdjustmentFeedback('Stock cannot be reduced below zero. Enter a quantity that does not exceed the current stock.', 'error');
            stockAdjustmentQuantity?.focus();
            return;
        }

        if (adjustmentType === 'in'
            && getManagerSettings().blockOverstock
            && targetStock > 0
            && currentStock + quantity > targetStock) {
            setStockAdjustmentFeedback('Cannot add stock because this adjustment will exceed the target stock.', 'error');
            stockAdjustmentQuantity?.focus();
            return;
        }

        saveStockAdjustmentBtn.disabled = true;
        setIconButtonLabel(saveStockAdjustmentBtn, 'Saving...', 'icon-activity');

        try {
            const response = await fetch('api/stock/adjust.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    product_id: stockAdjustmentProductId?.value || selectedStockAdjustmentProduct.id,
                    adjustment_type: adjustmentType,
                    quantity: quantityValue,
                    reason,
                }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to adjust product stock.');
            }

            closeStockAdjustmentModal();
            await loadProducts();
            renderDashboardStockAlerts();
            await renderMovementHistory({ reset: true });
            showManagerToast(result.message || 'Product stock adjusted successfully.', 'success');
        } catch (error) {
            setStockAdjustmentFeedback(error.message || 'Unable to adjust product stock.', 'error');
        } finally {
            saveStockAdjustmentBtn.disabled = false;
            if (selectedStockAdjustmentProduct) {
                const isStockOut = stockAdjustmentType?.value === 'out';
                setIconButtonLabel(
                    saveStockAdjustmentBtn,
                    isStockOut ? 'Remove Stock' : 'Add Stock',
                    isStockOut ? 'icon-download' : 'icon-upload'
                );
            }
        }
    });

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



    const getDirtySettingsForms = () => [storeSettingsForm, receiptSettingsForm, stockSettingsForm, expenseSettingsForm, securitySettingsForm]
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

    const formatBackupSize = (bytes) => {
        const size = Math.max(0, Number(bytes || 0));
        if (size < 1024) return `${size} B`;
        if (size < 1024 ** 2) return `${(size / 1024).toFixed(1)} KB`;
        if (size < 1024 ** 3) return `${(size / (1024 ** 2)).toFixed(1)} MB`;
        return `${(size / (1024 ** 3)).toFixed(1)} GB`;
    };

    const renderBackupHistory = () => {
        if (!backupTableBody) return;
        if (!backupRows.length) {
            backupTableBody.innerHTML = '<tr><td colspan="5" class="products-table-empty">No backups created yet.</td></tr>';
            return;
        }
        backupTableBody.innerHTML = backupRows.map((backup) => `
            <tr>
                <td><span class="backup-file-name" title="${escapeHtml(backup.filename)}">${escapeHtml(backup.filename)}</span></td>
                <td>${escapeHtml(formatDateTime(backup.created_at))}</td>
                <td><span class="backup-type-badge">${escapeHtml(backup.type || 'Manual')}</span></td>
                <td>${escapeHtml(formatBackupSize(backup.size))}</td>
                <td><div class="backup-row-actions"><button type="button" class="backup-action-btn" data-backup-download="${escapeHtml(backup.filename)}">Download</button><button type="button" class="backup-action-btn delete" data-backup-delete="${escapeHtml(backup.filename)}">Delete</button></div></td>
            </tr>
        `).join('');
    };

    const loadBackupHistory = async () => {
        if (!backupTableBody) return;
        backupTableBody.innerHTML = managerTableLoadingMarkup(5, 'Loading backups...');
        try {
            const response = await fetch('api/backups/list.php', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load backups.');
            backupRows = Array.isArray(result.backups) ? result.backups : [];
            renderBackupHistory();
        } catch (error) {
            backupRows = [];
            backupTableBody.innerHTML = managerTableErrorMarkup(5, error.message || 'Unable to load backups.', 'backups');
            showManagerToast(error.message || 'Unable to load backups.', 'error');
        }
    };

    const closeRestoreBackupDialog = () => {
        if (confirmRestoreBackupBtn?.disabled) return;
        restoreBackupModal?.classList.remove('active');
        restoreBackupModal?.setAttribute('aria-hidden', 'true');
        restoreBackupForm?.reset();
        if (restoreBackupFeedback) {
            restoreBackupFeedback.textContent = '';
            restoreBackupFeedback.className = 'form-feedback';
        }
        selectedRestoreBackupFile = null;
        if (restoreBackupFileInput) restoreBackupFileInput.value = '';
    };

    const openRestoreBackupDialog = (file) => {
        if (!file) return;
        selectedRestoreBackupFile = file;
        if (restoreBackupFilename) restoreBackupFilename.textContent = file.name;
        restoreBackupModal?.classList.add('active');
        restoreBackupModal?.setAttribute('aria-hidden', 'false');
        window.setTimeout(() => restoreBackupPassword?.focus(), 0);
    };

    const activateSettingsTab = async (tabName = 'store', options = {}) => {
        if (!options.force && !(await confirmUnsavedSettingsClose())) {
            return false;
        }

        await loadManagerSettings();

        settingsTabs.forEach((tab) => {
            tab.classList.toggle('active', tab.dataset.settingsTab === tabName);
        });

        settingsTabPanels.forEach((panel) => {
            panel.classList.toggle('active', panel.dataset.settingsPanel === tabName);
        });

        document.body.classList.toggle('activity-log-page-active', tabName === 'activity');

        if (tabName === 'security') {
            await loadManagerProfile();
            renderSignInSecurityProfile();
        }

        if (tabName === 'backup') {
            await loadBackupHistory();
        }

        if (tabName === 'activity') {
            window.requestAnimationFrame(maybeLoadActivityLogFromPageScroll);
        }

        return true;
    };
    const defaultManagerSettings = {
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
        lowStockThreshold: 30,
        blockOverstock: true,
        expenseLockDays: 30,
        maxDiscountPercent: 20,
        loginLimit: 5,
        cooldownMinutes: 2,
        sessionTimeout: 30,
    };

    let managerSettingsCache = { ...defaultManagerSettings };

    const getManagerSettings = () => ({ ...defaultManagerSettings, ...managerSettingsCache });

    const saveManagerSettings = async (partialSettings = {}, options = {}) => {
        try {
            const response = await fetch('api/settings/update.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ settings: partialSettings }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to save settings.');
            }

            managerSettingsCache = { ...defaultManagerSettings, ...(result.settings || {}) };
            localStorage.removeItem('forgecastManagerSettings');
            if (!options.silent) showManagerToast(result.message || 'Settings saved successfully.', 'success');
            return getManagerSettings();
        } catch (error) {
            if (!options.silent) showManagerToast(error.message || 'Unable to save settings.', 'error');
            return null;
        }
    };

    const fetchManagerSettings = async () => {
        const response = await fetch('api/settings/get.php', { cache: 'no-store' });
        const result = await response.json();
        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Unable to load settings.');
        }

        if (!result.initialized) {
            try {
                const legacySettings = JSON.parse(localStorage.getItem('forgecastManagerSettings') || 'null');
                const hasLegacyChanges = legacySettings && typeof legacySettings === 'object'
                    && Object.keys(legacySettings).some((key) => Object.hasOwn(defaultManagerSettings, key)
                        && JSON.stringify(legacySettings[key]) !== JSON.stringify(defaultManagerSettings[key]));
                if (hasLegacyChanges) {
                    const migrated = await saveManagerSettings(legacySettings, { silent: true });
                    if (migrated) return migrated;
                }
            } catch (error) {
                localStorage.removeItem('forgecastManagerSettings');
            }
        }

        localStorage.removeItem('forgecastManagerSettings');
        managerSettingsCache = { ...defaultManagerSettings, ...(result.settings || {}) };
        return getManagerSettings();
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
        saveButton.disabled = !hasChanges;
        saveButton.classList.toggle('is-disabled', !hasChanges);
        saveButton.setAttribute('aria-disabled', String(!hasChanges));
    };

    const markSettingsFormClean = (form) => {
        if (!form) return;

        form.dataset.initialSettings = getSettingsFormSignature(form);
        setSettingsSaveEnabled(form);
    };

    const markAllSettingsFormsClean = () => {
        [storeSettingsForm, receiptSettingsForm, stockSettingsForm, expenseSettingsForm, securitySettingsForm].forEach(markSettingsFormClean);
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

    const formatMovementType = (type, quantity = 0) => {
        const normalizedType = String(type || '').toUpperCase();
        if (normalizedType === 'ADJUSTMENT') {
            return Number(quantity) < 0 ? 'Stock Out Adjustment' : 'Stock In Adjustment';
        }
        return ({
            STOCK_IN: 'Stock In',
            SALE: 'Sale',
            RETURN: 'Return',
        }[normalizedType] || 'Movement');
    };

    const buildMovementHistoryQuery = () => {
        const params = new URLSearchParams({
            page: String(movementHistoryPage),
            limit: String(stockBatchSize),
        });
        if (movementHistorySearch?.value.trim()) params.set('search', movementHistorySearch.value.trim());
        if (movementHistoryType?.value) params.set('type', movementHistoryType.value);
        if (movementHistoryStartDate?.value) params.set('start_date', movementHistoryStartDate.value);
        if (movementHistoryEndDate?.value) params.set('end_date', movementHistoryEndDate.value);
        return params.toString();
    };

    const movementHistoryMarkup = (showLoader = false) => {
        const rows = movementHistoryRows.map((row) => {
            const quantity = Number(row.quantity_change || 0);
            const quantityText = `${quantity > 0 ? '+' : ''}${escapeHtml(formatQuantityWithUnit(quantity, row.unit || ''))}`;
            const baseType = String(row.movement_type || '').toLowerCase().replace('_', '-');
            const type = baseType === 'adjustment' ? `${baseType} ${quantity < 0 ? 'stock-out' : 'stock-in'}` : baseType;
            const productText = row.product_name || '-';
            const reference = row.reference_no || '';
            const reason = row.remarks || '';
            return `
                <tr>
                    <td>${escapeHtml(formatDateTime(row.created_at))}</td>
                    <td class="movement-product-cell" title="${escapeHtml(productText)}"><strong>${escapeHtml(row.product_name || '-')}</strong><small>${escapeHtml(row.product_code || '')}</small></td>
                    <td><span class="movement-type movement-type-${escapeHtml(type)}">${escapeHtml(formatMovementType(row.movement_type, quantity))}</span></td>
                    <td class="movement-qty ${quantity < 0 ? 'is-out' : 'is-in'}">${quantityText}</td>
                    <td class="movement-reference-cell" title="${escapeHtml([reference, reason].filter(Boolean).join(' - '))}">${reference ? `<strong>${escapeHtml(reference)}</strong>` : ''}${reason ? `<small>${escapeHtml(reason)}</small>` : ''}${!reference && !reason ? '&mdash;' : ''}</td>
                    <td class="movement-user-cell"><strong>${escapeHtml(row.user_name || 'System')}</strong>${row.user_role ? `<small>${escapeHtml(formatSettingKey(row.user_role))}</small>` : ''}</td>
                </tr>
            `;
        }).join('');

        return rows + (showLoader
            ? '<tr class="table-lazy-load-row"><td colspan="6"><span class="table-loading-spinner" aria-hidden="true"></span><span>Loading more records...</span></td></tr>'
            : '');
    };

    const renderMovementHistory = async ({ reset = true } = {}) => {
        if (!movementHistoryTableBody || (!reset && movementHistoryLoading)) return;
        if (!reset && movementHistoryPage >= movementHistoryTotalPages) return;
        const loadController = startLatestManagerLoad('movements');

        if (reset) {
            movementHistoryPage = 1;
            movementHistoryTotalPages = 1;
            movementHistoryRows = [];
            movementHistoryTableBody.innerHTML = managerTableLoadingMarkup(6, 'Loading inventory movements...');
            if (movementHistoryStatus) {
                movementHistoryStatus.textContent = 'Loading inventory movements...';
                movementHistoryStatus.className = 'products-status';
            }
        } else {
            movementHistoryPage += 1;
            movementHistoryTableBody.innerHTML = movementHistoryMarkup(true);
        }

        movementHistoryLoading = true;
        try {
            const response = await fetch(`api/stock_history/list.php?${buildMovementHistoryQuery()}`, {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('movements', loadController)) return;
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load movement history.');
            }

            const nextRows = Array.isArray(result.movements) ? result.movements : [];
            movementHistoryRows = reset ? nextRows : [...movementHistoryRows, ...nextRows];
            movementHistoryPage = Math.max(1, Number(result.pagination?.page || movementHistoryPage));
            movementHistoryTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            const totalRecords = Number(result.pagination?.total_records || 0);

            movementHistoryTableBody.innerHTML = movementHistoryRows.length
                ? movementHistoryMarkup(false)
                : '<tr><td colspan="6" class="products-table-empty">No inventory movements found.</td></tr>';
            if (movementHistoryStatus) {
                movementHistoryStatus.textContent = `Showing ${formatQuantity(totalRecords)} inventory ${totalRecords === 1 ? 'movement' : 'movements'}`;
            }
        } catch (error) {
            if (isCancelledManagerLoad(error, 'movements', loadController)) return;
            console.error(error);
            if (!reset) movementHistoryPage = Math.max(1, movementHistoryPage - 1);
            movementHistoryTableBody.innerHTML = movementHistoryRows.length
                ? movementHistoryMarkup(false)
                : managerTableErrorMarkup(6, error.message || 'Unable to load inventory movements.', 'movements');
            if (movementHistoryStatus) {
                movementHistoryStatus.textContent = error.message || 'Unable to load inventory movements.';
                movementHistoryStatus.className = 'products-status error';
            }
        } finally {
            if (finishLatestManagerLoad('movements', loadController)) {
                movementHistoryLoading = false;
                window.requestAnimationFrame(maybeLoadStockFromPageScroll);
            }
        }
    };

    const loadMovementHistory = () => renderMovementHistory({ reset: true });

    const formatActivityModule = (category) => {
        const modules = {
            settings: 'Settings',
            products: 'Products',
            stock: 'Stock',
            suppliers: 'Suppliers',
            accounts: 'Cashiers',
            reports: 'Reports',
            auth: 'Login',
            system: 'System',
        };
        return modules[String(category || '').toLowerCase()] || formatSettingKey(category || 'System');
    };

    const stripActivityEmoji = (value) => String(value ?? '')
        .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}]/gu, ' ')
        .replace(/[\u200D\u20E3\uFE0E\uFE0F]/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();

    const compactValue = (value) => {
        const text = stripActivityEmoji(value) || '-';
        return text.length > 36 ? `${text.slice(0, 33)}...` : text;
    };

    const buildActivityDetails = (log) => {
        const details = stripActivityEmoji(log.details);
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

    const getActivityLogFilters = () => ({
        search: activityLogSearch?.value.trim() || '',
        type: activityLogTypeFilter?.value || '',
        start: activityLogStartDate?.value || '',
        end: activityLogEndDate?.value || '',
    });

    const buildActivityLogQuery = (limit = activityLogLimit, page = activityLogPage, filters = getActivityLogFilters()) => {
        const params = new URLSearchParams({
            limit: String(limit),
            page: String(page),
        });

        const { search, type, start, end } = filters;

        if (search) params.set('search', search);
        if (type) params.set('activity_type', type);
        if (start) params.set('date_from', start);
        if (end) params.set('date_to', end);

        return params.toString();
    };

    const activityLogMarkup = (showLoader = false) => activityLogRows.map((log) => {
        const device = stripActivityEmoji(log.user_agent);
        const details = stripActivityEmoji(buildActivityDetails(log)) || '-';
        const userName = stripActivityEmoji(log.user_name) || 'Manager';
        const userRole = stripActivityEmoji(log.user_role) || '-';
        const activityType = stripActivityEmoji(log.activity_type) || 'UPDATE';
        const moduleName = stripActivityEmoji(formatActivityModule(log.category)) || 'System';
        const ipAddress = stripActivityEmoji(log.ip_address) || '-';
        return `
            <tr>
                <td>${escapeHtml(formatDateTime(log.created_at))}</td>
                <td>${escapeHtml(userName)}</td>
                <td class="activity-log-muted">${escapeHtml(userRole)}</td>
                <td><span class="activity-type-badge activity-type-${escapeHtml(activityType.toLowerCase().replace('_', '-'))}">${escapeHtml(activityType)}</span></td>
                <td class="activity-log-muted">${escapeHtml(moduleName)}</td>
                <td class="activity-log-muted activity-log-details" title="${escapeHtml(details)}">${escapeHtml(details)}</td>
                <td class="activity-log-muted" title="${escapeHtml(device)}">${escapeHtml(ipAddress)}</td>
            </tr>
        `;
    }).join('') + (showLoader ? lazyTableLoaderRow(7) : '');

    const renderSettingsActivityLog = async ({ append = false } = {}) => {
        const body = activityLogTableBody;
        if (!body || activityLogLoading) return;
        if (append && activityLogPage >= activityLogTotalPages) return;
        if (!append) activityLogTableWrap?.scrollTo({ top: 0 });

        const targetPage = append ? activityLogPage + 1 : 1;
        activityLogLoading = true;
        if (append) {
            body.innerHTML = activityLogMarkup(true);
        } else {
            activityLogPage = 1;
            activityLogRows = [];
            body.innerHTML = managerTableLoadingMarkup(7, 'Loading activity logs...');
        }

        try {
            const response = await fetch(`api/activity/list.php?${buildActivityLogQuery(activityLogLimit, targetPage)}`, { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load activity logs.');
            }

            const nextRows = Array.isArray(result.logs) ? result.logs : [];
            activityLogRows = append ? [...activityLogRows, ...nextRows] : nextRows;
            activityLogTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            activityLogPage = Math.min(Math.max(1, Number(result.pagination?.page || targetPage)), activityLogTotalPages);

            if (!activityLogRows.length) {
                body.innerHTML = '<tr><td colspan="7" class="products-table-empty">No activity logs yet.</td></tr>';
                return;
            }

            body.innerHTML = activityLogMarkup(false);
        } catch (error) {
            console.error(error);
            if (!append) activityLogRows = [];
            body.innerHTML = activityLogRows.length
                ? activityLogMarkup(false)
                : managerTableErrorMarkup(7, error.message || 'Unable to load activity logs.', 'activity');
        } finally {
            activityLogLoading = false;
            window.requestAnimationFrame(maybeLoadActivityLogFromPageScroll);
        }
    };

    const maybeLoadActivityLogFromPageScroll = () => {
        if (!document.body.classList.contains('settings-page-active')
            || !document.body.classList.contains('activity-log-page-active')) return;
        if (activityLogLoading || activityLogPage >= activityLogTotalPages || !activityLogTableWrap) return;
        if (activityLogTableWrap.getBoundingClientRect().bottom <= window.innerHeight + 120) {
            void renderSettingsActivityLog({ append: true });
        }
    };

    const exportActivityLogToCsv = async () => {
        if (!exportActivityLogBtn || exportActivityLogBtn.disabled) return;

        const filters = getActivityLogFilters();
        const originalLabel = exportActivityLogBtn.innerHTML;
        exportActivityLogBtn.disabled = true;
        exportActivityLogBtn.textContent = 'Exporting...';

        try {
            const fetchPage = async (page) => {
                const response = await fetch(`api/activity/list.php?${buildActivityLogQuery(100, page, filters)}`, { cache: 'no-store' });
                const result = await response.json();
                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Unable to export activity logs.');
                }
                return result;
            };

            const firstResult = await fetchPage(1);
            const totalPages = Math.max(1, Number(firstResult.pagination?.total_pages || 1));
            const rows = Array.isArray(firstResult.logs) ? [...firstResult.logs] : [];

            for (let page = 2; page <= totalPages; page += 1) {
                const result = await fetchPage(page);
                if (Array.isArray(result.logs)) rows.push(...result.logs);
            }

            if (!rows.length) {
                showManagerToast('No activity logs to export.', 'error');
                return;
            }

            const lines = [
                ['FORGECAST Activity Log'],
                [`Generated: ${formatDateTime(new Date().toISOString())}`],
                [],
                ['Timestamp', 'User', 'Role', 'Action Type', 'Module', 'Details', 'IP Address', 'Device'],
                ...rows.map((log) => [
                    formatDateTime(log.created_at),
                    stripActivityEmoji(log.user_name) || 'Manager',
                    stripActivityEmoji(log.user_role),
                    stripActivityEmoji(log.activity_type),
                    stripActivityEmoji(formatActivityModule(log.category)),
                    `${stripActivityEmoji(log.action) || 'Updated system'} - ${stripActivityEmoji(buildActivityDetails(log)) || '-'}`,
                    stripActivityEmoji(log.ip_address),
                    stripActivityEmoji(log.user_agent),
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
            showManagerToast(`${rows.length} activity logs exported.`, 'success');
        } catch (error) {
            console.error(error);
            showManagerToast(error.message || 'Unable to export activity logs.', 'error');
        } finally {
            exportActivityLogBtn.disabled = false;
            exportActivityLogBtn.innerHTML = originalLabel;
        }
    };


    const setStoreLogoPreview = (logoData = '') => {
        const preview = document.getElementById('settingsStoreLogoPreview');
        const image = document.getElementById('settingsStoreLogoImg');
        const removeButton = document.getElementById('removeStoreLogoBtn');
        const uploadLabel = document.getElementById('settingsStoreLogoButtonLabel');

        if (!preview || !image) return;

        if (logoData) {
            image.src = logoData;
            image.hidden = false;
            preview.classList.add('has-logo');
            if (removeButton) removeButton.hidden = false;
            if (uploadLabel) uploadLabel.textContent = 'Replace Logo';
        } else {
            image.removeAttribute('src');
            image.hidden = true;
            preview.classList.remove('has-logo');
            if (removeButton) removeButton.hidden = true;
            if (uploadLabel) uploadLabel.textContent = 'Choose Logo';
        }
    };
    const loadManagerSettings = async () => {
        let settings = getManagerSettings();
        try {
            settings = await fetchManagerSettings();
        } catch (error) {
            showManagerToast(error.message || 'Unable to load shared settings.', 'error');
        }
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
        setChecked('settingsShowCustomerName', settings.showCustomerName);
        setChecked('settingsShowReceiptDateTime', settings.showReceiptDateTime);
        setChecked('settingsShowStoreContact', settings.showStoreContact);
        setChecked('settingsShowStoreAddress', settings.showStoreAddress);
        setValue('settingsLowStockThreshold', settings.lowStockThreshold);
        setChecked('settingsBlockOverstock', settings.blockOverstock);
        setValue('settingsExpenseLockDays', settings.expenseLockDays);
        const methods = Array.isArray(settings.paymentMethods) ? settings.paymentMethods : ['cash'];
        setChecked('settingsPayGcash', methods.includes('gcash'));
        setChecked('settingsPayCard', methods.includes('card'));
        setChecked('settingsPayBankTransfer', methods.includes('bank_transfer'));
        setValue('settingsMaxDiscountPercent', settings.maxDiscountPercent);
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
            'receive-stock': 'stock-receiving',
        };

        const modalActions = {
            'add-product': { section: 'products', trigger: openAddProductModal },
            'add-supplier': { section: 'suppliers', trigger: openSupplierModal },
            'create-po': { section: 'purchase-orders', trigger: openPurchaseOrderModalBtn },
            'add-expense': { section: 'expenses', trigger: document.getElementById('openManagerExpenseModal') },
        };
        const modalAction = modalActions[action];

        if (modalAction) {
            document.querySelector(`.menu-item[data-section="${modalAction.section}"]`)?.click();
            window.setTimeout(() => modalAction.trigger?.click(), 180);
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

            if (item === inventoryMenuToggle) {
                const shouldExpand = inventoryMenuToggle.getAttribute('aria-expanded') !== 'true';
                setInventorySubmenuExpanded(shouldExpand);
                if (shouldExpand) setReportsSubmenuExpanded(false);
                return;
            }

            if (item === reportsMenuToggle) {
                const shouldExpand = reportsMenuToggle.getAttribute('aria-expanded') !== 'true';
                setReportsSubmenuExpanded(shouldExpand);
                if (shouldExpand) setInventorySubmenuExpanded(false);
                return;
            }

            const isDashboard = item.dataset.section === 'dashboard';
            const isProducts = item.dataset.section === 'products';
            const isAccounts = item.dataset.section === 'accounts';
            const isSuppliers = item.dataset.section === 'suppliers';
            const isCustomers = item.dataset.section === 'customers';
            const isCriticalStock = item.dataset.section === 'critical-item';
            const isPurchaseOrders = item.dataset.section === 'purchase-orders';
            const isStockReceiving = item.dataset.section === 'stock-receiving';
            const isSalesReports = item.dataset.section === 'sales-reports';
            const isWholesaleReports = item.dataset.section === 'wholesale-reports';
            const isReturnReports = item.dataset.section === 'return-reports';
            const isPurchaseReports = item.dataset.section === 'purchase-reports';
            const isFinancialReports = item.dataset.section === 'financial-reports';
            const isExpenses = item.dataset.section === 'expenses';
            const isSettings = item.dataset.section === 'settings';
            const isMovementHistory = item.dataset.section === 'movement-history';
            const isInventoryOptions = item.dataset.section === 'inventory-categories' || item.dataset.section === 'inventory-units';
            const isInventoryCategories = item.dataset.section === 'inventory-categories';
            const isInventoryUnits = item.dataset.section === 'inventory-units';
            const inventoryOptionType = item.dataset.inventoryOptionType || (item.dataset.section === 'inventory-units' ? 'unit' : 'category');

            if ((discardGuard.hasUnsavedWork() && !(await confirmDiscardChanges())) || (hasUnsavedSettingsChanges() && !(await confirmUnsavedSettingsClose()))) {
                return;
            }

            if (inventorySubmenuSections.has(item.dataset.section || '')) {
                setInventorySubmenuExpanded(true);
                setReportsSubmenuExpanded(false);
            } else if (reportSubmenuSections.has(item.dataset.section || '')) {
                setReportsSubmenuExpanded(true);
                setInventorySubmenuExpanded(false);
            } else {
                setInventorySubmenuExpanded(false);
                setReportsSubmenuExpanded(false);
            }

            const sectionHash = `#${encodeURIComponent(item.dataset.section || 'dashboard')}`;
            if (window.location.hash !== sectionHash) {
                window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${sectionHash}`);
            }

            if (isInventoryOptions) {
                activeInventoryOptionsTab = inventoryOptionType;
                const searchInput = getInventoryOptionSearch(inventoryOptionType);
                if (searchInput) searchInput.value = '';
            }

            menuItems.forEach((link) => link.classList.remove('active'));
            item.classList.add('active');
            // whatever this section loads below is current, so it owes no reload
            staleSections.delete(item.dataset.section || '');
            inventoryMenuToggle?.classList.toggle('has-active-child', inventorySubmenuSections.has(item.dataset.section || ''));
            reportsMenuToggle?.classList.toggle('has-active-child', reportSubmenuSections.has(item.dataset.section || ''));
            if (contentHeaderTitle) contentHeaderTitle.textContent = item.dataset.title || 'Dashboard';
            document.body.classList.toggle('products-page-active', isProducts);
            document.body.classList.toggle('stock-monitoring-page-active', isCriticalStock);
            document.body.classList.toggle('inventory-movements-page-active', isMovementHistory);
            document.body.classList.toggle('procurement-page-active', isPurchaseOrders || isStockReceiving);
            document.body.classList.toggle('purchase-orders-page-active', isPurchaseOrders);
            document.body.classList.toggle('stock-receiving-page-active', isStockReceiving);
            document.body.classList.toggle('reports-page-active', isSalesReports || isWholesaleReports
                || isReturnReports || isPurchaseReports || isFinancialReports);
            document.body.classList.toggle('sales-reports-page-active', isSalesReports);
            document.body.classList.toggle('wholesale-reports-page-active', isWholesaleReports);
            document.body.classList.toggle('return-reports-page-active', isReturnReports);
            document.body.classList.toggle('purchase-reports-page-active', isPurchaseReports);
            document.body.classList.toggle('expenses-page-active', isExpenses);
            document.body.classList.toggle('accounts-page-active', isAccounts);
            document.body.classList.toggle('suppliers-page-active', isSuppliers);
            document.body.classList.toggle('customers-page-active', isCustomers);
            document.body.classList.toggle('settings-page-active', isSettings);
            document.body.classList.toggle('inventory-options-page-active', isInventoryOptions);
            document.body.classList.toggle('inventory-categories-page-active', isInventoryCategories);
            document.body.classList.toggle('inventory-units-page-active', isInventoryUnits);
            document.body.classList.toggle('dashboard-page-active', isDashboard);
            closeModals();
            hideContentPanels();
            window.scrollTo(0, 0);
            const managerContent = document.querySelector('.manager-content');
            if (managerContent) {
                managerContent.scrollTop = 0;
                managerContent.scrollLeft = 0;
            }

            if (isDashboard && dashboardPanel) {
                dashboardPanel.classList.add('active');
                if (!productsCache.length) {
                    void loadProducts();
                } else {
                    loadDashboard();
                }
            }

            if (isProducts && productsPanel) {
                productsPanel.classList.add('active');
                loadProducts();
            }

            if (isCriticalStock && criticalStockPanel) {
                criticalStockPanel.classList.add('active');
                loadProducts();
            }

            if (isPurchaseOrders && purchaseOrdersPanel) {
                purchaseOrdersPanel.classList.add('active');
                void loadPurchaseOrders();
            }

            if (isStockReceiving && stockReceivingPanel) {
                stockReceivingPanel.classList.add('active');
                void Promise.all([loadPurchaseOrders({ unfiltered: true }), loadReceivingReceiptCount()]);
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

            if (isCustomers) {
                if (customersPanel) {
                    customersPanel.classList.add('active');
                }

                loadCustomers();
            }

            if (isInventoryOptions) {
                const panel = getInventoryOptionPanel(inventoryOptionType);
                if (panel) {
                    playContentPanelTransition(panel);
                    renderInventoryOptions(inventoryOptionType);
                    void loadInventoryOptions({ skipRender: true }).then(() => {
                        if (document.body.classList.contains(`inventory-${inventoryOptionType === 'unit' ? 'units' : 'categories'}-page-active`)) {
                            renderInventoryOptions(inventoryOptionType);
                        }
                    });
                }
            }

            if (isSalesReports && salesReportsPanel) {
                salesReportsPanel.classList.add('active');
                loadSalesReport();
            }

            if (isWholesaleReports && wholesaleReportsPanel) {
                wholesaleReportsPanel.classList.add('active');
                loadWholesaleReport();
            }

            if (isReturnReports && returnReportsPanel) {
                returnReportsPanel.classList.add('active');
                loadReturnReport();
            }

            if (isPurchaseReports && purchaseReportsPanel) {
                purchaseReportsPanel.classList.add('active');
                applyPurchaseReportRange('today', false);
                loadPurchaseReport();
            }

            if (isFinancialReports && financialReportPanel) {
                financialReportPanel.classList.add('active');
                void loadFinancialReport();
            }

            if (isExpenses && expensesPanel) {
                expensesPanel.classList.add('active');
                applyDefaultExpenseRange();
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
        closeSupplierModal.addEventListener('click', closeSupplierForm);
    }
    cancelSupplierModal?.addEventListener('click', closeSupplierForm);
    openCustomerModalBtn?.addEventListener('click', () => openCustomerForm());
    closeCustomerModal?.addEventListener('click', closeCustomerForm);
    cancelCustomerModal?.addEventListener('click', closeCustomerForm);
    customerModal?.addEventListener('click', (event) => {
        if (event.target === customerModal) closeCustomerForm();
    });
    closeCustomerDetailsModal?.addEventListener('click', () => closeModals());
    customersSearch?.addEventListener('input', () => renderCustomers());
    customersTypeFilter?.addEventListener('change', () => renderCustomers());
    customersStatusFilter?.addEventListener('change', () => renderCustomers());

    customersTableBody?.addEventListener('click', async (event) => {
        const actionButton = event.target.closest('[data-customer-action]');
        if (actionButton) {
            const customer = customersCache.find((item) => String(item.id) === String(actionButton.dataset.customerId));
            if (actionButton.dataset.customerAction === 'edit') {
                openCustomerForm(customer || null);
                return;
            }
            await setCustomerStatus(customer, actionButton.dataset.customerAction);
            return;
        }

        const viewButton = event.target.closest('[data-view-customer]');
        if (viewButton) {
            const customer = customersCache.find((item) => String(item.id) === String(viewButton.dataset.viewCustomer));
            void openCustomerDetails(customer);
        }
    });

    customerForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!saveCustomerBtn || customerIsSaving) return;

        const payload = Object.fromEntries(new FormData(customerForm).entries());
        const isEditing = Boolean(payload.id);

        // The same rules api/customers/save.php enforces, answered here so the
        // cashier is told at the field instead of after a round trip. The server
        // still decides: this only saves the journey.
        const complaint = describeCustomerProblem(payload);
        if (complaint) {
            setCustomerFeedback(complaint.message, 'error');
            document.getElementById(complaint.field)?.focus();
            return;
        }

        customerIsSaving = true;
        setCustomerFeedback();
        saveCustomerBtn.disabled = true;
        setIconButtonLabel(saveCustomerBtn, 'Saving...');
        if (cancelCustomerModal) cancelCustomerModal.disabled = true;
        if (closeCustomerModal) closeCustomerModal.disabled = true;

        try {
            const response = await fetch('api/customers/save.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to save customer.');
            }
            customerIsSaving = false;
            closeCustomerForm();
            showManagerToast(result.message || (isEditing ? 'Customer updated successfully.' : 'Customer added successfully.'), 'success');
            await loadCustomers();
        } catch (error) {
            setCustomerFeedback(error.message || 'Failed to save customer.', 'error');
        } finally {
            customerIsSaving = false;
            saveCustomerBtn.disabled = false;
            if (cancelCustomerModal) cancelCustomerModal.disabled = false;
            if (closeCustomerModal) closeCustomerModal.disabled = false;
            if (customerModal?.classList.contains('active')) {
                setIconButtonLabel(saveCustomerBtn, isEditing ? 'Save Changes' : 'Save Customer');
            }
        }
    });
    supplierModal?.addEventListener('click', (event) => {
        if (event.target === supplierModal) {
            event.stopImmediatePropagation();
            closeSupplierForm();
        }
    });

    if (closeSupplierDetailsModal) {
        closeSupplierDetailsModal.addEventListener('click', () => closeModals());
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
    cancelInventoryOptionModal?.addEventListener('click', closeInventoryOptionEditor);
    inventoryOptionModal?.addEventListener('click', (event) => {
        if (event.target === inventoryOptionModal) {
            event.stopImmediatePropagation();
            closeInventoryOptionEditor();
        }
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
            if (type === 'category' || type === 'unit') return;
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
            // Renaming carries: save.php rewrites the products holding the old name
            // in the same transaction. Deleting still does not, which is why the
            // guard below stays where it is.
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
                    menuButton.setAttribute('aria-expanded', 'true');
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

        });
    }

    if (supplierForm) {
        supplierForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (!saveSupplierBtn) return;
            setSupplierFeedback();
            saveSupplierBtn.disabled = true;
            setIconButtonLabel(saveSupplierBtn, 'Saving...');
            if (cancelSupplierModal) cancelSupplierModal.disabled = true;
            if (closeSupplierModal) closeSupplierModal.disabled = true;

            const payload = Object.fromEntries(new FormData(supplierForm).entries());
            const isEditing = Boolean(payload.id);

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
                    updateItemSummary();
                }
                closeSupplierForm();
                showManagerToast(result.message || 'Supplier saved successfully.', 'success');
            } catch (error) {
                setSupplierFeedback(error.message || 'Failed to save supplier.', 'error');
            } finally {
                saveSupplierBtn.disabled = false;
                setIconButtonLabel(saveSupplierBtn, isEditing ? 'Save Changes' : 'Save Supplier');
                if (cancelSupplierModal) cancelSupplierModal.disabled = false;
                if (closeSupplierModal) closeSupplierModal.disabled = false;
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

    itemCategoryInput?.addEventListener('change', () => {
        handleInventoryOptionShortcut(itemCategoryInput, 'category', '__add_category__');
    });

    [purchaseUnitInput, sellingUnitInput].forEach((select) => {
        select?.addEventListener('change', () => {
            handleInventoryOptionShortcut(select, 'unit', '__add_unit__');
        });
    });

    if (openAddProductModal) {
        openAddProductModal.addEventListener('click', async () => {
            await loadSuppliers();
            resetAddItemForm();

            if (addItemModal) {
                addItemModal.classList.add('active');
                addItemModal.setAttribute('aria-hidden', 'false');
                document.body.classList.add('product-editor-modal-open');
                window.setTimeout(() => {
                    if (addItemModal.classList.contains('active')) {
                        document.getElementById('itemName')?.focus();
                    }
                }, 80);
            }
        });
    }

    openProductImportModal?.addEventListener('click', () => {
        resetProductImport();
        productImportModal?.classList.add('active');
        productImportModal?.setAttribute('aria-hidden', 'false');
        window.setTimeout(() => productImportDropzone?.focus(), 80);
    });

    closeProductImportModal?.addEventListener('click', () => closeProductImportDialog());
    cancelProductImport?.addEventListener('click', () => closeProductImportDialog());
    productImportModal?.addEventListener('click', (event) => {
        if (event.target === productImportModal) closeProductImportDialog();
    });

    downloadProductImportTemplate?.addEventListener('click', () => {
        const link = document.createElement('a');
        link.href = 'api/products/import_template.php';
        link.download = 'FORGECAST_Product_Import_Template.csv';
        document.body.appendChild(link);
        link.click();
        link.remove();
    });

    productImportFile?.addEventListener('change', () => {
        void previewProductImport(productImportFile.files?.[0]);
    });

    productImportDropzone?.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        productImportFile?.click();
    });

    ['dragenter', 'dragover'].forEach((eventName) => productImportDropzone?.addEventListener(eventName, (event) => {
        event.preventDefault();
        event.stopPropagation();
        productImportDropzone.classList.add('dragging');
    }));
    ['dragleave', 'drop'].forEach((eventName) => productImportDropzone?.addEventListener(eventName, (event) => {
        event.preventDefault();
        event.stopPropagation();
        productImportDropzone.classList.remove('dragging');
    }));
    productImportDropzone?.addEventListener('drop', (event) => {
        const file = event.dataTransfer?.files?.[0];
        if (file) void previewProductImport(file);
    });

    confirmProductImport?.addEventListener('click', async () => {
        if (!selectedProductImportFile || !productImportCanCommit || !confirmProductImport) return;
        const currentFile = selectedProductImportFile;
        productImportIsImporting = true;
        productImportModal?.setAttribute('aria-busy', 'true');
        confirmProductImport.disabled = true;
        if (closeProductImportModal) closeProductImportModal.disabled = true;
        if (cancelProductImport) cancelProductImport.disabled = true;
        if (productImportFile) productImportFile.disabled = true;
        if (downloadProductImportTemplate) downloadProductImportTemplate.disabled = true;
        setIconButtonLabel(confirmProductImport, 'Importing...');
        setProductImportFeedback('Importing products. Do not close this window...');

        const formData = new FormData();
        formData.append('file', currentFile, currentFile.name);
        try {
            const response = await fetch('api/products/import.php', { method: 'POST', body: formData });
            const result = await response.json();
            if (!response.ok || !result.success) {
                if (result.summary || result.rows || result.file_errors) renderProductImportResult(result);
                throw new Error(result.message || 'Product import failed.');
            }
            const successMessage = result.message || 'Products imported successfully.';
            closeProductImportDialog(true);
            showManagerToast(successMessage, 'success');
            await loadProducts();
        } catch (error) {
            setProductImportFeedback(error.message || 'Product import failed. No products were saved.', 'error');
        } finally {
            productImportIsImporting = false;
            productImportModal?.removeAttribute('aria-busy');
            if (closeProductImportModal) closeProductImportModal.disabled = false;
            if (cancelProductImport) cancelProductImport.disabled = false;
            if (productImportFile) productImportFile.disabled = false;
            if (downloadProductImportTemplate) downloadProductImportTemplate.disabled = false;
            if (productImportModal?.classList.contains('active')) {
                confirmProductImport.disabled = !productImportCanCommit;
                setIconButtonLabel(confirmProductImport, 'Import Products');
            }
        }
    });

    if (editItemForm) {
        editItemForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            if (!saveEditItemBtn) return;

            setEditItemFeedback();
            editItemIsSaving = true;
            saveEditItemBtn.disabled = true;
            if (cancelEditItemBtn) cancelEditItemBtn.disabled = true;
            if (closeEditItemModal) closeEditItemModal.disabled = true;
            setIconButtonLabel(saveEditItemBtn, 'Saving...');

            const payload = Object.fromEntries(new FormData(editItemForm).entries());

            try {
                const response = await fetch('api/products/update.php', {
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
                setEditItemFeedback(result.message || 'Product updated successfully.', 'success');

                setTimeout(() => {
                    if (editItemModal) {
                        editItemModal.classList.remove('active');
                        editItemModal.setAttribute('aria-hidden', 'true');
                    }
                }, 350);
            } catch (error) {
                setEditItemFeedback(error.message || 'Failed to update product.', 'error');
            } finally {
                editItemIsSaving = false;
                saveEditItemBtn.disabled = false;
                if (cancelEditItemBtn) cancelEditItemBtn.disabled = false;
                if (closeEditItemModal) closeEditItemModal.disabled = false;
                setIconButtonLabel(saveEditItemBtn, 'Save Changes');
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
            addItemIsSaving = true;
            saveItemBtn.disabled = true;
            if (cancelAddItemBtn) cancelAddItemBtn.disabled = true;
            if (closeAddItemModal) closeAddItemModal.disabled = true;
            setIconButtonLabel(saveItemBtn, 'Saving...');

            const formData = new FormData(addItemForm);
            const payload = Object.fromEntries(formData.entries());
            const soldDifferentUnit = Boolean(soldDifferentUnitInput?.checked);

            payload.selling_unit = soldDifferentUnit ? payload.selling_unit : payload.purchase_unit;
            payload.units_per_purchase = soldDifferentUnit ? payload.units_per_purchase : '1';

            try {
                const response = await fetch('api/products/create.php', {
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
                showManagerToast(successMessage, 'success');
                await loadProducts();
                resetAddItemForm();
                addItemIsSaving = false;
                await closeModals();
            } catch (error) {
                const errorMessage = error.message || 'Failed to save item.';
                addItemFeedback.textContent = errorMessage;
                addItemFeedback.classList.add('error');
                showManagerToast(errorMessage, 'error');
            } finally {
                addItemIsSaving = false;
                saveItemBtn.disabled = false;
                if (cancelAddItemBtn) cancelAddItemBtn.disabled = false;
                if (closeAddItemModal) closeAddItemModal.disabled = false;
                setIconButtonLabel(saveItemBtn, 'Save Product');
            }
        });
    }


    const resetAccountPassword = async (account) => {
        if (!account?.id) return;

        if (isOwnAccount(account)) {
            showManagerToast('Use Profile or password settings for your own account.', 'error');
            return;
        }

        const accountName = account.full_name || account.username || 'this account';
        const confirmed = await showAccountConfirmDialog({
            title: 'Reset password?',
            message: `${accountName} will get a new temporary password that works for 24 hours, and must set a new password at the next sign-in. If they use an authenticator app, it is turned off so they can set it up again on a new phone.`,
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
            showManagerToast(result.message || 'Temporary password generated.', 'success');
        } catch (error) {
            const message = error.message || 'Failed to reset password.';
            if (accountsStatus) {
                accountsStatus.textContent = message;
                accountsStatus.className = 'accounts-status error';
            }
            showManagerToast(message, 'error');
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
            const accountSaveLabel = isEditMode ? 'Save Changes' : 'Save Cashier';
            const editedAccount = isEditMode
                ? accountsCache.find((account) => String(account.id) === String(payload.id))
                : null;

            // Nothing on the form says what the account is any more. A new one is a
            // cashier, because that is the only kind this shop creates; an existing one
            // keeps the role it already has, so editing a manager's name does not
            // quietly demote them.
            payload.role = isEditMode
                ? (editedAccount?.role || currentManagerUser?.role || 'cashier')
                : 'cashier';

            setIconButtonLabel(saveCashierAccountBtn, isEditMode ? 'Saving...' : 'Creating...');

            if (!['manager', 'cashier'].includes(payload.role)) {
                cashierAccountFeedback.textContent = 'Please select a valid role.';
                cashierAccountFeedback.classList.add('error');
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, accountSaveLabel);
                return;
            }

            payload.full_name = String(payload.full_name || '').trim();
            payload.contact_number = String(payload.contact_number || '').replace(/\D/g, '').slice(0, 11);

            if (!isValidAccountName(payload.full_name)) {
                cashierAccountFeedback.textContent = 'Name can only contain letters, spaces, apostrophes, periods, and hyphens.';
                cashierAccountFeedback.classList.add('error');
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, accountSaveLabel);
                return;
            }

            if (payload.contact_number && !/^\d{11}$/.test(payload.contact_number)) {
                cashierAccountFeedback.textContent = 'Contact number, when given, must contain exactly 11 digits.';
                cashierAccountFeedback.classList.add('error');
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, accountSaveLabel);
                cashierContactNumberInput?.focus();
                return;
            }

            payload.email = String(payload.email || '').trim();
            if (payload.role === 'manager' && !payload.email) {
                cashierAccountFeedback.textContent = 'Managers need an email address for the forgotten-password code.';
                cashierAccountFeedback.classList.add('error');
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, accountSaveLabel);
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
                closeModals();
                loadAccounts();
                showManagerToast(result.message || (isEditMode ? 'Account updated.' : 'Account created.'), 'success');
                if (!isEditMode && result.temporary_password) {
                    showTemporaryPasswordModal(result.temporary_password);
                }
            } catch (error) {
                cashierAccountFeedback.textContent = error.message || (isEditMode ? 'Failed to update account.' : 'Failed to create cashier account.');
                cashierAccountFeedback.classList.add('error');
            } finally {
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, accountSaveLabel);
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

    if (managerUserMenuBtn) {
        managerUserMenuBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            closeManagerNotificationDropdown();
            toggleManagerUserDropdown();
        });
    }

    managerUserDropdown?.addEventListener('keydown', (event) => {
        const items = Array.from(managerUserDropdown.querySelectorAll('[role="menuitem"]:not(:disabled)'));
        if (!items.length) return;

        if (event.key === 'Escape') {
            event.preventDefault();
            closeManagerUserDropdown();
            managerUserMenuBtn?.focus();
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

    managerNotificationBtn?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleManagerNotificationDropdown();
    });

    managerNotificationList?.addEventListener('click', async (event) => {
        const item = event.target.closest('[data-notification-id]');
        if (!item) return;
        const notification = managerNotifications.find((row) => Number(row.id) === Number(item.dataset.notificationId));
        if (!notification) return;

        try {
            await markNotificationRead(notification.id);
        } catch (error) {
            showManagerToast(error.message || 'Unable to update notification.', 'error');
        }
        navigateFromNotification(notification);
    });

    markAllNotificationsRead?.addEventListener('click', async () => {
        if (managerNotificationUnreadCount <= 0) return;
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

            managerNotifications.forEach((notification) => {
                notification.is_read = true;
            });
            managerNotificationUnreadCount = 0;
            renderManagerNotifications();
        } catch (error) {
            showManagerToast(error.message || 'Unable to mark notifications as read.', 'error');
            updateNotificationBadge();
        }
    });

    clearManagerNotifications?.addEventListener('click', async () => {
        if (!managerNotifications.length) return;
        clearManagerNotifications.disabled = true;

        try {
            const response = await fetch('api/notifications/clear.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}',
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to clear notifications.');
            }

            managerNotifications = [];
            managerNotificationUnreadCount = 0;
            renderManagerNotifications();
        } catch (error) {
            showManagerToast(error.message || 'Unable to clear notifications.', 'error');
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
        modal?.setAttribute('aria-hidden', 'false');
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
            if (hint) hint.textContent = `Enter the 6-digit OTP sent to ${currentManagerUser?.email || 'your Gmail'}.`;
            securityModalFeedback('settingsVerifyEmailFeedback', result.message, 'success');
        } catch (error) {
            if (showModal) showManagerToast(error.message || 'Failed to send OTP.', 'error');
            else securityModalFeedback('settingsVerifyEmailFeedback', error.message || 'Failed to resend OTP.', 'error');
        } finally {
            if (verifySettingsEmailBtn) verifySettingsEmailBtn.disabled = false;
        }
    };

    const openVerifiedSecurityAction = (action) => {
        if (action === 'email') {
            openSecurityAccountModal(settingsEmailModal, settingsEmailForm, 'settingsEmailFeedback');
            const emailInput = document.getElementById('settingsNewEmail');
            if (emailInput) emailInput.value = currentManagerUser?.email || '';
            return;
        }

        if (action === 'phone') {
            openSecurityAccountModal(settingsPhoneModal, settingsPhoneForm, 'settingsPhoneFeedback');
            const phone = currentManagerUser?.contact_number || '';
            const title = document.getElementById('settingsPhoneModalTitle');
            const save = document.getElementById('saveSettingsPhoneBtn');
            if (settingsNewPhoneInput) settingsNewPhoneInput.value = phone.replace(/\D/g, '').slice(0, 11);
            if (title) title.textContent = phone ? 'Update Phone' : 'Add Phone';
            if (save) save.textContent = phone ? 'Update' : 'Add';
            return;
        }

        if (action === 'mfa-setup') {
            void startAuthenticatorSetup();
            return;
        }

        if (action === 'mfa-codes') {
            void makeNewBackupCodes();
            return;
        }

        if (action === 'mfa-disable') {
            securityModalFeedback('settingsMfaDisableFeedback');
            settingsMfaDisableModal?.classList.add('active');
            settingsMfaDisableModal?.setAttribute('aria-hidden', 'false');
            return;
        }

        openSecurityAccountModal(settingsPasswordModal, settingsPasswordForm, 'settingsPasswordFeedback');
    };

    // Authenticator app: the QR code is drawn here in the browser from the
    // otpauth URI, so the secret never goes to an outside service.
    const drawMfaQr = (image, uri) => {
        if (!image) return;
        try {
            const qr = window.qrcode(0, 'M');
            qr.addData(uri);
            qr.make();
            image.src = qr.createDataURL(4, 0);
            image.hidden = false;
        } catch (error) {
            image.hidden = true;
        }
    };

    const openMfaSettingsModal = () => {
        settingsMfaModal?.classList.add('active');
        settingsMfaModal?.setAttribute('aria-hidden', 'false');
    };

    const showMfaSetupStep = (result) => {
        mfaSettingsStage = 'setup';
        settingsMfaForm?.reset();
        securityModalFeedback('settingsMfaFeedback');
        const title = document.getElementById('settingsMfaModalTitle');
        const hint = document.getElementById('settingsMfaModalHint');
        if (title) title.textContent = 'Set up the authenticator app';
        if (hint) hint.textContent = 'Scan the QR code with Google Authenticator, Microsoft Authenticator or a similar app, then enter the 6-digit code it shows.';
        drawMfaQr(settingsMfaQr, result.otpauth_uri || '');
        if (settingsMfaKey) settingsMfaKey.textContent = result.secret || '';
        if (settingsMfaSetupStep) settingsMfaSetupStep.hidden = false;
        if (settingsMfaCodesStep) settingsMfaCodesStep.hidden = true;
        if (cancelSettingsMfaBtn) cancelSettingsMfaBtn.hidden = false;
        if (confirmSettingsMfaBtn) confirmSettingsMfaBtn.textContent = 'Verify and turn on';
        openMfaSettingsModal();
        window.setTimeout(() => settingsMfaOtp?.focus(), 80);
    };

    const showMfaCodesStep = (codes, heading = 'Save your backup codes') => {
        mfaSettingsStage = 'codes';
        mfaSettingsCodes = Array.isArray(codes) ? codes : [];
        securityModalFeedback('settingsMfaFeedback');
        const title = document.getElementById('settingsMfaModalTitle');
        const hint = document.getElementById('settingsMfaModalHint');
        if (title) title.textContent = heading;
        if (hint) hint.textContent = 'Each code signs you in once when your phone is not at hand. Keep them somewhere safe, away from this computer. They are not shown again.';
        if (settingsMfaCodes) settingsMfaCodes.innerHTML = mfaSettingsCodes.map((code) => `<li><code>${escapeHtml(code)}</code></li>`).join('');
        if (settingsMfaSetupStep) settingsMfaSetupStep.hidden = true;
        if (settingsMfaCodesStep) settingsMfaCodesStep.hidden = false;
        if (cancelSettingsMfaBtn) cancelSettingsMfaBtn.hidden = true;
        if (confirmSettingsMfaBtn) confirmSettingsMfaBtn.textContent = 'I saved these codes';
        openMfaSettingsModal();
    };

    const startAuthenticatorSetup = async () => {
        try {
            const result = await postSecurityAccount('api/users/mfa_start.php', { current_password: verifiedSettingsPassword });
            showMfaSetupStep(result);
        } catch (error) {
            showManagerToast(error.message || 'Unable to start the authenticator setup.', 'error');
        } finally {
            verifiedSettingsPassword = '';
        }
    };

    const makeNewBackupCodes = async () => {
        try {
            const result = await postSecurityAccount('api/users/mfa_backup_codes.php', { current_password: verifiedSettingsPassword });
            showMfaCodesStep(result.backup_codes, 'New backup codes');
            showManagerToast(result.message, 'success');
            void loadManagerProfile();
        } catch (error) {
            showManagerToast(error.message || 'Unable to make new backup codes.', 'error');
        } finally {
            verifiedSettingsPassword = '';
        }
    };

    // navigator.clipboard needs HTTPS or localhost; on a LAN address over HTTP
    // it is missing, so fall back to a selected textarea
    const copyTextToClipboard = async (text) => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.className = 'sr-only';
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand('copy');
        area.remove();
        if (!copied) throw new Error('Copy is not available in this browser. Use Download as text.');
    };

    const backupCodesText = () => [
        `Forgecast backup codes for ${currentManagerUser?.username || 'your account'}`,
        `Made ${new Date().toLocaleString('en-PH')}. Each code works once.`,
        '',
        ...mfaSettingsCodes,
        '',
    ].join('\r\n');

    const requestSecurityConfirmation = (action) => {
        pendingSecurityAction = action;
        verifiedSettingsPassword = '';
        openSecurityAccountModal(settingsSecurityConfirmModal, settingsSecurityConfirmForm, 'settingsSecurityConfirmFeedback');
        window.setTimeout(() => document.getElementById('settingsSecurityConfirmPassword')?.focus(), 80);
    };

    openManagerProfileBtn?.addEventListener('click', openManagerProfileModal);
    // Settings lives in the profile menu; the sidebar keeps a hidden link so the
    // section switch, the #settings deep link and notification links still work
    openManagerSettingsBtn?.addEventListener('click', () => {
        closeManagerUserDropdown();
        document.querySelector('.menu-item[data-section="settings"]')?.click();
    });
    updateSettingsEmailBtn?.addEventListener('click', () => requestSecurityConfirmation('email'));
    updateSettingsPhoneBtn?.addEventListener('click', () => requestSecurityConfirmation('phone'));
    updateSettingsPasswordBtn?.addEventListener('click', () => requestSecurityConfirmation('password'));
    setupSettingsMfaBtn?.addEventListener('click', () => requestSecurityConfirmation('mfa-setup'));
    newSettingsMfaCodesBtn?.addEventListener('click', () => requestSecurityConfirmation('mfa-codes'));
    disableSettingsMfaBtn?.addEventListener('click', () => requestSecurityConfirmation('mfa-disable'));
    document.getElementById('copySettingsMfaCodesBtn')?.addEventListener('click', async () => {
        try {
            await copyTextToClipboard(mfaSettingsCodes.join('\n'));
            securityModalFeedback('settingsMfaFeedback', 'Backup codes copied.', 'success');
        } catch (error) {
            securityModalFeedback('settingsMfaFeedback', error.message, 'error');
        }
    });
    document.getElementById('downloadSettingsMfaCodesBtn')?.addEventListener('click', () => {
        const url = URL.createObjectURL(new Blob([backupCodesText()], { type: 'text/plain' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = 'forgecast-backup-codes.txt';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    verifySettingsEmailBtn?.addEventListener('click', () => sendSettingsVerificationOtp(true));
    document.getElementById('resendSettingsEmailOtpBtn')?.addEventListener('click', () => sendSettingsVerificationOtp(false));
    document.querySelectorAll('[data-close-security-modal]').forEach((button) => button.addEventListener('click', () => closeModals()));

    settingsSecurityConfirmForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const submit = settingsSecurityConfirmForm.querySelector('button[type="submit"]');
        const password = document.getElementById('settingsSecurityConfirmPassword')?.value || '';
        if (submit) submit.disabled = true;
        securityModalFeedback('settingsSecurityConfirmFeedback');
        try {
            await postSecurityAccount('api/users/verify_password.php', { current_password: password });
            const action = pendingSecurityAction;
            pendingSecurityAction = '';
            verifiedSettingsPassword = password;
            settingsSecurityConfirmModal?.classList.remove('active');
            settingsSecurityConfirmModal?.setAttribute('aria-hidden', 'true');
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
            closeModals();
            await loadManagerProfile();
            showManagerToast(result.message, 'success');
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
        const contactNumber = settingsNewPhoneInput?.value.trim() || '';
        if (!/^\d{11}$/.test(contactNumber)) {
            securityModalFeedback('settingsPhoneFeedback', 'Phone number must contain exactly 11 digits.', 'error');
            if (submit) submit.disabled = false;
            settingsNewPhoneInput?.focus();
            return;
        }
        try {
            const result = await postSecurityAccount('api/users/update_phone.php', {
                contact_number: contactNumber,
                current_password: verifiedSettingsPassword,
            });
            closeModals();
            await loadManagerProfile();
            showManagerToast(result.message, 'success');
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
            closeModals();
            await loadManagerProfile();
            showManagerToast(result.message, 'success');
        } catch (error) {
            securityModalFeedback('settingsVerifyEmailFeedback', error.message, 'error');
        } finally {
            if (submit) submit.disabled = false;
        }
    });

    settingsMfaOtp?.addEventListener('input', () => {
        settingsMfaOtp.value = settingsMfaOtp.value.replace(/\D/g, '').slice(0, 6);
    });

    settingsMfaForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (mfaSettingsStage === 'codes') {
            closeModals();
            await loadManagerProfile();
            return;
        }
        const code = settingsMfaOtp?.value.trim() || '';
        if (!/^\d{6}$/.test(code)) {
            securityModalFeedback('settingsMfaFeedback', 'Enter the 6-digit code shown in your authenticator app.', 'error');
            settingsMfaOtp?.focus();
            return;
        }
        if (confirmSettingsMfaBtn) confirmSettingsMfaBtn.disabled = true;
        securityModalFeedback('settingsMfaFeedback');
        try {
            const result = await postSecurityAccount('api/users/mfa_confirm.php', { code });
            showMfaCodesStep(result.backup_codes);
            showManagerToast(result.message, 'success');
            void loadManagerProfile();
        } catch (error) {
            securityModalFeedback('settingsMfaFeedback', error.message || 'Unable to turn on the authenticator app.', 'error');
            settingsMfaOtp?.focus();
            settingsMfaOtp?.select();
        } finally {
            if (confirmSettingsMfaBtn) confirmSettingsMfaBtn.disabled = false;
        }
    });

    confirmDisableSettingsMfaBtn?.addEventListener('click', async () => {
        confirmDisableSettingsMfaBtn.disabled = true;
        securityModalFeedback('settingsMfaDisableFeedback');
        try {
            const result = await postSecurityAccount('api/users/mfa_disable.php', { current_password: verifiedSettingsPassword });
            closeModals();
            await loadManagerProfile();
            showManagerToast(result.message, 'success');
        } catch (error) {
            securityModalFeedback('settingsMfaDisableFeedback', error.message || 'Unable to turn off MFA.', 'error');
        } finally {
            confirmDisableSettingsMfaBtn.disabled = false;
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
            closeModals();
            await loadManagerProfile();
            showManagerToast(result.message, 'success');
        } catch (error) {
            securityModalFeedback('settingsPasswordFeedback', error.message, 'error');
        } finally {
            if (submit) submit.disabled = false;
        }
    });

    toggleManagerThemeBtn?.addEventListener('click', (event) => {
        event.stopPropagation();
        const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
        applyManagerTheme(nextTheme);
    });

    cancelManagerProfileBtn?.addEventListener('click', () => closeModals());
    closeManagerProfileModal?.addEventListener('click', () => closeModals());
    managerProfileModal?.addEventListener('click', (event) => {
        if (event.target === managerProfileModal) closeModals();
    });
    managerProfileNameInput?.addEventListener('input', () => {
        if (!managerProfileAvatarPreview) return;
        managerProfileAvatarPreview.textContent = getProfileInitials(managerProfileNameInput.value, managerProfileUsernameInput?.value || '');
    });

    managerProfileForm?.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!managerProfileNameInput) return;

        const payload = {
            full_name: managerProfileNameInput.value.trim(),
        };

        if (!isValidAccountName(payload.full_name)) {
            if (managerProfileFeedback) {
                managerProfileFeedback.textContent = 'Name can only contain letters, spaces, apostrophes, periods, and hyphens.';
                managerProfileFeedback.className = 'form-feedback error';
            }
            managerProfileNameInput.focus();
            return;
        }

        if (managerProfileFeedback) {
            managerProfileFeedback.textContent = '';
            managerProfileFeedback.className = 'form-feedback';
        }

        try {
            if (saveManagerProfileBtn) {
                saveManagerProfileBtn.disabled = true;
                setIconButtonLabel(saveManagerProfileBtn, 'Saving');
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

            updateManagerIdentity(result.profile || payload);
            closeModals();
            showManagerToast('Profile updated successfully.');
        } catch (error) {
            if (managerProfileFeedback) {
                managerProfileFeedback.textContent = error.message || 'Failed to update profile.';
                managerProfileFeedback.classList.add('error');
            }
        } finally {
            if (saveManagerProfileBtn) {
                saveManagerProfileBtn.disabled = false;
                setIconButtonLabel(saveManagerProfileBtn, 'Save Changes');
            }
        }
    });

    if (closeAddItemModal) {
        closeAddItemModal.addEventListener('click', () => closeModals());
    }

    if (cancelAddItemBtn) {
        cancelAddItemBtn.addEventListener('click', () => closeModals());
    }

    if (closeCashierAccountModal) {
        closeCashierAccountModal.addEventListener('click', () => closeModals());
    }

    if (openCashierAccountModal) {
        openCashierAccountModal.addEventListener('click', () => {
            resetCashierAccountForm();

            if (cashierAccountModal) {
                cashierAccountModal.classList.add('active');
                cashierAccountModal.setAttribute('aria-hidden', 'false');
            }
        });
    }

    if (cancelEditItemBtn) {
        cancelEditItemBtn.addEventListener('click', () => closeModals());
    }

    closeEditItemModal?.addEventListener('click', () => closeModals());
    editTargetStockInput?.addEventListener('input', updateEditProductTargetSummary);

    closeProductDetailsModal?.addEventListener('click', closeProductDetails);
    dismissProductDetailsModal?.addEventListener('click', closeProductDetails);
    editProductFromDetails?.addEventListener('click', () => {
        const product = productsCache.find((item) => String(item.id) === String(productDetailsModal?.dataset.productId || ''));
        if (!product || String(product.status || '').toLowerCase() === 'archived' || Number(product.is_archived) === 1) return;
        closeProductDetails();
        openEditItemModal(product);
    });

    if (cancelCashierAccountBtn) {
        cancelCashierAccountBtn.addEventListener('click', async () => {
            if (await closeModals()) {
                resetCashierAccountForm();
            }
        });
    }

    [addItemModal, editItemModal, productDetailsModal, cashierAccountModal, supplierModal, supplierDetailsModal, customerDetailsModal, inventoryOptionModal].forEach((modal) => {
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
        maybeLoadProductsFromPageScroll();
        maybeLoadStockFromPageScroll();
        maybeLoadCategoriesFromPageScroll();
        maybeLoadUnitsFromPageScroll();
        maybeLoadSuppliersFromPageScroll();
        maybeLoadCustomersFromPageScroll();
        maybeLoadSalesReportFromPageScroll();
        maybeLoadWholesaleReportFromPageScroll();
        maybeLoadReturnReportFromPageScroll();
        maybeLoadPurchaseReportFromPageScroll();
        maybeLoadExpensesFromPageScroll();
        maybeLoadAccountsFromPageScroll();
        maybeLoadActivityLogFromPageScroll();
    });
    window.addEventListener('scroll', maybeLoadProductsFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadStockFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadCategoriesFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadUnitsFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadSuppliersFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadCustomersFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadSalesReportFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadWholesaleReportFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadReturnReportFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadPurchaseReportFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadExpensesFromPageScroll, { passive: true });
    window.addEventListener('scroll', maybeLoadActivityLogFromPageScroll, { passive: true });
    window.addEventListener('scroll', () => {
        if (!document.body.classList.contains('accounts-page-active')) return;
        closeAccountActionMenus();
        closeAccountStatusMenus();
        maybeLoadAccountsFromPageScroll();
    }, { passive: true });
    accountsTableWrap?.addEventListener('scroll', () => {
        closeAccountActionMenus();
        closeAccountStatusMenus();
    });

    bindLazyTableScroll(productsTableWrap, 'products', () => filteredProducts().length, () => renderProducts({ preserveLimit: true }));
    Object.entries(inventoryOptionsTableWraps).forEach(([type, wrap]) => {
        if (type === 'category' || type === 'unit') return;
        bindLazyTableScroll(wrap, `inventory-${type}`, () => {
            const query = (getInventoryOptionSearch(type)?.value || '').trim().toLowerCase();
            return (inventoryOptionsCache[type] || []).filter((row) => row.name.toLowerCase().includes(query)).length;
        }, () => renderInventoryOptions(type, { preserveLimit: true }));
    });

    const retryManagerLoad = async (button) => {
        const action = button?.dataset.managerRetry;
        const retryHandlers = {
            notifications: () => loadManagerNotifications(),
            products: () => loadProducts(),
            suppliers: () => loadSuppliers(),
            customers: () => loadCustomers(),
            accounts: () => loadAccounts(),
            'purchase-orders': () => loadPurchaseOrders(),
            'receiving-orders': () => loadPurchaseOrders({ unfiltered: true }),
            movements: () => renderMovementHistory({ reset: true }),
            'sales-report': () => loadSalesReport(),
            'wholesale-report': () => loadWholesaleReport(),
            'return-report': () => loadReturnReport(),
            'purchase-report': () => loadPurchaseReport(),
            expenses: () => loadExpenses(),
            backups: () => loadBackupHistory(),
            activity: () => renderSettingsActivityLog(),
            'dashboard-trend': () => loadDashboardSalesTrend(),
        };
        const retry = retryHandlers[action];
        if (!retry || button.disabled) return;

        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
        try {
            await retry();
        } finally {
            if (button.isConnected) {
                button.disabled = false;
                button.removeAttribute('aria-busy');
            }
        }
    };

    document.addEventListener('click', (event) => {
        const retryButton = event.target.closest('[data-manager-retry]');
        if (retryButton) {
            event.preventDefault();
            void retryManagerLoad(retryButton);
            return;
        }

        const menuButton = event.target.closest('[data-account-menu]');
        const actionButton = event.target.closest('[data-account-action]');
        const supplierMenuButton = event.target.closest('[data-supplier-menu]');
        const statusMenuButton = event.target.closest('[data-account-status-menu]');
        const statusActionButton = event.target.closest('[data-account-status-action]');

        if (!event.target.closest('.manager-user-menu')) {
            closeManagerUserDropdown();
        }

        if (!event.target.closest('.manager-notification-menu')) {
            closeManagerNotificationDropdown();
        }

        if (!event.target.closest('.accounts-status-filter')) {
            accountsStatusMenu?.classList.remove('active');
            accountsStatusFilterBtn?.setAttribute('aria-expanded', 'false');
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
                    showManagerToast('Activate the account before resetting the password.', 'error');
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
            if (accountConfirmDialog?.classList.contains('active')) return;
            const userMenuWasOpen = Boolean(managerUserDropdown && !managerUserDropdown.hidden);
            closeManagerUserDropdown();
            closeManagerNotificationDropdown();
            if (userMenuWasOpen) {
                managerUserMenuBtn?.focus();
                return;
            }
            if (managerProfileModal?.classList.contains('active')) {
                closeModals();
                return;
            }
            if (inventoryOptionModal?.classList.contains('active')) {
                closeInventoryOptionEditor();
                return;
            }
            if (supplierModal?.classList.contains('active')) {
                closeSupplierForm();
                return;
            }
            if (customerModal?.classList.contains('active')) {
                closeCustomerForm();
                return;
            }
            if (customerDetailsModal?.classList.contains('active')) {
                closeModals();
                return;
            }
            if (saleDetailsModal?.classList.contains('active')) {
                closeSaleDetails();
                return;
            }
            if (productImportModal?.classList.contains('active')) {
                closeProductImportDialog();
            }
            if (productDetailsModal?.classList.contains('active')) {
                closeProductDetails();
            }
            if (addItemModal?.classList.contains('active')) {
                void closeModals();
            }
        }
    });



    createSystemBackupBtn?.addEventListener('click', async () => {
        createSystemBackupBtn.disabled = true;
        const originalMarkup = createSystemBackupBtn.innerHTML;
        createSystemBackupBtn.innerHTML = '<span class="table-loading-spinner" aria-hidden="true"></span><span>Creating...</span>';
        try {
            const response = await fetch('api/backups/create.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}',
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to create backup.');
            showManagerToast(result.message || 'Backup created successfully.', 'success');
            await loadBackupHistory();
        } catch (error) {
            showManagerToast(error.message || 'Unable to create backup.', 'error');
        } finally {
            createSystemBackupBtn.disabled = false;
            createSystemBackupBtn.innerHTML = originalMarkup;
        }
    });

    selectRestoreBackupBtn?.addEventListener('click', () => restoreBackupFileInput?.click());
    refreshBackupListBtn?.addEventListener('click', loadBackupHistory);
    restoreBackupFileInput?.addEventListener('change', () => {
        const file = restoreBackupFileInput.files?.[0];
        if (!file) return;
        if (!file.name.toLowerCase().endsWith('.tar.gz')) {
            showManagerToast('Select a FORGECAST .tar.gz backup.', 'error');
            restoreBackupFileInput.value = '';
            return;
        }
        openRestoreBackupDialog(file);
    });

    [closeRestoreBackupModal, cancelRestoreBackupBtn].forEach((button) => {
        button?.addEventListener('click', closeRestoreBackupDialog);
    });
    restoreBackupModal?.addEventListener('click', (event) => {
        if (event.target === restoreBackupModal) closeRestoreBackupDialog();
    });

    restoreBackupForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!selectedRestoreBackupFile || !restoreBackupPassword?.value) return;
        const confirmed = await showAccountConfirmDialog({
            title: 'Restore this backup?',
            message: 'Current system data will be replaced. A safety backup will be created before restoration begins.',
            confirmText: 'Restore',
            variant: 'warning',
        });
        if (!confirmed) return;

        const data = new FormData();
        data.append('backup_file', selectedRestoreBackupFile);
        data.append('current_password', restoreBackupPassword.value);
        confirmRestoreBackupBtn.disabled = true;
        if (closeRestoreBackupModal) closeRestoreBackupModal.disabled = true;
        if (cancelRestoreBackupBtn) cancelRestoreBackupBtn.disabled = true;
        if (restoreBackupFeedback) {
            restoreBackupFeedback.textContent = 'Validating and restoring backup...';
            restoreBackupFeedback.className = 'form-feedback';
        }
        try {
            const response = await fetch('api/backups/restore.php', { method: 'POST', body: data });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to restore backup.');
            window.location.replace('login.html?restored=1');
        } catch (error) {
            if (restoreBackupFeedback) {
                restoreBackupFeedback.textContent = error.message || 'Unable to restore backup.';
                restoreBackupFeedback.className = 'form-feedback error';
            }
        } finally {
            confirmRestoreBackupBtn.disabled = false;
            if (closeRestoreBackupModal) closeRestoreBackupModal.disabled = false;
            if (cancelRestoreBackupBtn) cancelRestoreBackupBtn.disabled = false;
        }
    });

    backupTableBody?.addEventListener('click', async (event) => {
        const downloadButton = event.target.closest('[data-backup-download]');
        if (downloadButton) {
            const filename = downloadButton.dataset.backupDownload;
            downloadButton.disabled = true;
            try {
                const response = await fetch(`api/backups/download.php?file=${encodeURIComponent(filename)}`);
                if (!response.ok) {
                    const result = await response.json().catch(() => ({}));
                    throw new Error(result.message || 'Unable to download backup.');
                }
                const blob = await response.blob();
                const url = URL.createObjectURL(blob);
                const anchor = document.createElement('a');
                anchor.href = url;
                anchor.download = filename;
                document.body.appendChild(anchor);
                anchor.click();
                anchor.remove();
                URL.revokeObjectURL(url);
            } catch (error) {
                showManagerToast(error.message || 'Unable to download backup.', 'error');
            } finally {
                downloadButton.disabled = false;
            }
            return;
        }

        const deleteButton = event.target.closest('[data-backup-delete]');
        if (!deleteButton) return;
        const filename = deleteButton.dataset.backupDelete;
        const confirmed = await showAccountConfirmDialog({
            title: 'Delete backup?',
            message: `${filename} will be permanently removed from this server.`,
            confirmText: 'Delete',
            variant: 'danger',
        });
        if (!confirmed) return;
        deleteButton.disabled = true;
        try {
            const response = await fetch('api/backups/delete.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ filename }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to delete backup.');
            showManagerToast(result.message || 'Backup deleted.', 'success');
            await loadBackupHistory();
        } catch (error) {
            showManagerToast(error.message || 'Unable to delete backup.', 'error');
            deleteButton.disabled = false;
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
            showManagerToast('Please select a valid image file.', 'error');
            event.target.value = '';
            return;
        }

        if (file.size > 1024 * 1024) {
            showManagerToast('Store logo must be 1MB or smaller.', 'error');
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

    [storeSettingsForm, receiptSettingsForm, stockSettingsForm, expenseSettingsForm, securitySettingsForm].forEach((form) => {
        if (!form) return;

        form.addEventListener('input', () => setSettingsSaveEnabled(form));
        form.addEventListener('change', () => setSettingsSaveEnabled(form));
    });

    const limitSettingsPhoneInput = (input) => {
        if (!input) return;
        input.addEventListener('input', () => {
            const digits = input.value.replace(/\D/g, '').slice(0, 11);
            if (input.value !== digits) input.value = digits;
        });
    };

    limitSettingsPhoneInput(settingsStoreContactInput);
    limitSettingsPhoneInput(settingsNewPhoneInput);

    storeSettingsForm?.addEventListener('submit', async (event) => {
        event.preventDefault();

        const storeName = settingsStoreNameInput?.value.trim() || '';
        const storeContact = settingsStoreContactInput?.value.trim() || '';
        const storeEmail = settingsStoreEmailInput?.value.trim() || '';
        const storeAddress = settingsStoreAddressInput?.value.trim() || '';
        const validStoreName = /[\p{L}\p{N}]/u.test(storeName)
            && /^[\p{L}\p{M}\p{N} &.,'()\/-]+$/u.test(storeName);
        const validStoreAddress = storeAddress === ''
            || /^[\p{L}\p{M}\p{N} &.,'#()\/-]+$/u.test(storeAddress);

        if (!validStoreName) {
            showManagerToast('Store name contains invalid characters or emoji.', 'error');
            settingsStoreNameInput?.focus();
            return;
        }

        if (!/^\d{11}$/.test(storeContact)) {
            showManagerToast('Store contact number must contain exactly 11 digits.', 'error');
            settingsStoreContactInput?.focus();
            return;
        }

        if (storeEmail !== '' && !settingsStoreEmailInput?.checkValidity()) {
            showManagerToast('Enter a valid store email.', 'error');
            settingsStoreEmailInput?.focus();
            return;
        }

        if (!validStoreAddress) {
            showManagerToast('Store address contains invalid characters or emoji.', 'error');
            settingsStoreAddressInput?.focus();
            return;
        }

        if (getSettingsFormSignature(storeSettingsForm) === storeSettingsForm.dataset.initialSettings) {
            showManagerToast('No changes to save.', 'info');
            return;
        }

        const saved = await saveManagerSettings({
            storeName,
            storeContact,
            storeEmail,
            storeAddress,
            storeLogo: storeSettingsForm?.dataset.storeLogo || '',
        });
        if (!saved) return;
        markSettingsFormClean(storeSettingsForm);
    });

    receiptSettingsForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (getSettingsFormSignature(receiptSettingsForm) === receiptSettingsForm.dataset.initialSettings) {
            showManagerToast('No changes to save.', 'info');
            return;
        }

        const maxDiscountPercent = Math.min(100, Math.max(0, Number(document.getElementById('settingsMaxDiscountPercent')?.value || 0)));
        const maxDiscountInput = document.getElementById('settingsMaxDiscountPercent');
        if (maxDiscountInput) maxDiscountInput.value = String(maxDiscountPercent);
        const saved = await saveManagerSettings({
            receiptPaperSize: document.getElementById('settingsReceiptPaperSize')?.value || '80mm',
            receiptFooter: document.getElementById('settingsReceiptFooter')?.value.trim() || 'Thank you for your purchase.',
            showStoreLogo: Boolean(document.getElementById('settingsShowStoreLogo')?.checked),
            showCashierName: Boolean(document.getElementById('settingsShowCashierName')?.checked),
            showCustomerName: Boolean(document.getElementById('settingsShowCustomerName')?.checked),
            showReceiptDateTime: Boolean(document.getElementById('settingsShowReceiptDateTime')?.checked),
            showStoreContact: Boolean(document.getElementById('settingsShowStoreContact')?.checked),
            showStoreAddress: Boolean(document.getElementById('settingsShowStoreAddress')?.checked),
            maxDiscountPercent,
        });
        if (!saved) return;
        markSettingsFormClean(receiptSettingsForm);
    });

    stockSettingsForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (getSettingsFormSignature(stockSettingsForm) === stockSettingsForm.dataset.initialSettings) {
            showManagerToast('No changes to save.', 'info');
            return;
        }

        const threshold = Math.min(100, Math.max(1, Number(document.getElementById('settingsLowStockThreshold')?.value || 30)));
        const thresholdInput = document.getElementById('settingsLowStockThreshold');
        if (thresholdInput) thresholdInput.value = threshold;
        const saved = await saveManagerSettings({
            lowStockThreshold: threshold,
            blockOverstock: Boolean(document.getElementById('settingsBlockOverstock')?.checked),
        });
        if (!saved) return;
        markSettingsFormClean(stockSettingsForm);
        renderCriticalStock();
    });

    // Cash is not a choice here: the checkbox is disabled, and the server puts it
    // back anyway, so a mis-saved setting cannot close the drawer.
    paymentSettingsForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (getSettingsFormSignature(paymentSettingsForm) === paymentSettingsForm.dataset.initialSettings) {
            showManagerToast('No changes to save.', 'info');
            return;
        }

        const chosen = ['cash', ...['settingsPayGcash', 'settingsPayCard', 'settingsPayBankTransfer']
            .filter((id) => document.getElementById(id)?.checked)
            .map((id) => document.getElementById(id).value)];
        const saved = await saveManagerSettings({ paymentMethods: chosen });
        if (!saved) return;
        markSettingsFormClean(paymentSettingsForm);
    });

    expenseSettingsForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (getSettingsFormSignature(expenseSettingsForm) === expenseSettingsForm.dataset.initialSettings) {
            showManagerToast('No changes to save.', 'info');
            return;
        }

        const lockInput = document.getElementById('settingsExpenseLockDays');
        const lockDays = Math.min(365, Math.max(1, Math.round(Number(lockInput?.value || 30))));
        if (lockInput) lockInput.value = lockDays;
        const saved = await saveManagerSettings({ expenseLockDays: lockDays });
        if (!saved) return;
        markSettingsFormClean(expenseSettingsForm);
        if (document.body.classList.contains('expenses-page-active')) void loadExpenses();
    });

    securitySettingsForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (getSettingsFormSignature(securitySettingsForm) === securitySettingsForm.dataset.initialSettings) {
            showManagerToast('No changes to save.', 'info');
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

        const saved = await saveManagerSettings({
            loginLimit,
            cooldownMinutes,
            sessionTimeout,
        });
        if (!saved) return;
        markSettingsFormClean(securitySettingsForm);
    });

    [activityLogSearch, activityLogTypeFilter, activityLogStartDate, activityLogEndDate].forEach((input) => {
        if (!input) return;
        const eventName = input === activityLogSearch ? 'input' : 'change';
        input.addEventListener(eventName, () => {
            activityLogPage = 1;
            void renderSettingsActivityLog();
        });
    });

    exportActivityLogBtn?.addEventListener('click', () => {
        void exportActivityLogToCsv();
    });

    const setProcurementModal = (modal, open) => {
        if (!modal) return;
        modal.classList.toggle('active', open);
        modal.setAttribute('aria-hidden', String(!open));
        document.body.classList.toggle('procurement-modal-open', open || Boolean(document.querySelector('.procurement-overlay.active')));
    };

    const setProcurementFeedback = (element, message = '', type = '') => {
        if (!element) return;
        element.textContent = message;
        element.className = 'form-feedback';
        if (type) element.classList.add(type);
    };

    const purchaseOrderStatusLabel = (status) => ({
        DRAFT: 'Draft', ORDERED: 'Submitted', PARTIALLY_RECEIVED: 'Partially Received',
        RECEIVED: 'Received', CLOSED: 'Closed Short', CANCELLED: 'Cancelled',
    }[String(status || '').toUpperCase()] || 'Unknown');

    const purchaseOrderStatusBadge = (status) => `<span class="procurement-status ${escapeHtml(String(status || '').toLowerCase().replaceAll('_', '-'))}">${escapeHtml(purchaseOrderStatusLabel(status))}</span>`;

    const procurementProductOptions = (selectedId = '') => {
        const supplierId = String(purchaseOrderSupplier?.value || '');
        const supplier = suppliersCache.find((item) => String(item.id) === supplierId);
        if (!supplierId || !supplier) return '<option value="">Select supplier first</option>';
        const supplierName = String(supplier.name || '').trim().toLowerCase();
        const available = productsCache.filter((product) => !product.is_archived
            && (String(product.supplier_id || '') === supplierId
                || (!product.supplier_id && String(product.supplier || '').trim().toLowerCase() === supplierName)));
        return '<option value="">Select product</option>' + available.map((product) =>
            `<option value="${product.id}"${String(product.id) === String(selectedId) ? ' selected' : ''}>${escapeHtml(product.product_code)} · ${escapeHtml(product.name)}${product.is_active ? '' : ' (Inactive)'}</option>`
        ).join('') + (available.length ? '' : '<option value="" disabled>No linked products found</option>');
    };

    const addPurchaseOrderLineState = (data = {}) => {
        purchaseOrderLineState.push({
            key: `${Date.now()}-${Math.random()}`,
            product_id: String(data.product_id || ''),
            ordered_quantity: String(data.ordered_quantity || '1'),
            unit_cost: String(data.unit_cost || ''),
        });
        renderPurchaseOrderLines();
    };

    const renderPurchaseOrderLines = () => {
        if (!purchaseOrderLines) return;
        if (!purchaseOrderLineState.length) {
            purchaseOrderLines.innerHTML = '<tr><td colspan="6" class="products-table-empty">Add at least one product.</td></tr>';
            if (purchaseOrderTotal) purchaseOrderTotal.textContent = formatMoney(0);
            return;
        }
        let total = 0;
        purchaseOrderLines.innerHTML = purchaseOrderLineState.map((line) => {
            const product = productsCache.find((item) => String(item.id) === String(line.product_id));
            const subtotal = Number(line.ordered_quantity || 0) * Number(line.unit_cost || 0);
            total += Number.isFinite(subtotal) ? subtotal : 0;
            const conversion = product
                ? `1 ${escapeHtml(product.purchase_unit || product.selling_unit || 'unit')} = ${escapeHtml(formatQuantityWithUnit(product.units_per_purchase || 1, product.selling_unit || 'unit'))}`
                : '—';
            return `<tr data-po-line="${escapeHtml(line.key)}">
                <td><select class="procurement-product-select" data-po-field="product_id" required>${procurementProductOptions(line.product_id)}</select></td>
                <td class="procurement-conversion">${conversion}</td>
                <td><input type="number" min="0.25" max="9999999999.99" step="0.25" data-po-field="ordered_quantity" value="${escapeHtml(line.ordered_quantity)}" required><small>${escapeHtml(product?.purchase_unit || '')}</small></td>
                <td><span class="money-input"><span>₱</span><input type="number" min="0.01" max="99999999.99" step="0.01" data-po-field="unit_cost" value="${escapeHtml(line.unit_cost)}" required></span></td>
                <td><strong data-po-subtotal>${formatMoney(subtotal)}</strong></td>
                <td><button type="button" class="procurement-remove-line" data-remove-po-line="${escapeHtml(line.key)}" aria-label="Remove product"><svg><use href="#icon-x"></use></svg></button></td>
            </tr>`;
        }).join('');
        if (purchaseOrderTotal) purchaseOrderTotal.textContent = formatMoney(total);
    };

    const populatePurchaseOrderSuppliers = (selectedId = '') => {
        if (!purchaseOrderSupplier) return;
        purchaseOrderSupplier.innerHTML = '<option value="">Select supplier</option>' + suppliersCache
            .filter((supplier) => supplier.is_active)
            .map((supplier) => `<option value="${supplier.id}"${String(supplier.id) === String(selectedId) ? ' selected' : ''}>${escapeHtml(supplier.name)}</option>`).join('');
    };

    const openPurchaseOrderEditor = async (order = null) => {
        if (!purchaseOrderModal || !purchaseOrderForm) return;
        if (!productsCache.length) await loadProducts();
        if (!suppliersCache.length) await loadSuppliers();
        purchaseOrderForm.reset();
        purchaseOrderLineState = [];
        if (purchaseOrderId) purchaseOrderId.value = order?.id || '';
        const title = document.getElementById('purchaseOrderModalTitle');
        if (title) title.textContent = order ? 'Edit Purchase Order' : 'New Purchase Order';
        const subtitle = document.getElementById('purchaseOrderModalSubtitle');
        if (subtitle) subtitle.textContent = order
            ? `Update ${order.po_number} while it is still a draft.`
            : 'Choose a supplier, add products, and save the order as a draft.';
        const saveButtonLabel = document.querySelector('#savePurchaseOrderBtn span');
        if (saveButtonLabel) saveButtonLabel.textContent = order ? 'Update Draft' : 'Save Draft';
        populatePurchaseOrderSuppliers(order?.supplier_id || '');
        if (purchaseOrderDate) purchaseOrderDate.value = order?.order_date || todayInputValue();
        if (purchaseOrderExpectedDate) purchaseOrderExpectedDate.value = order?.expected_date || '';
        if (purchaseOrderNotes) purchaseOrderNotes.value = order?.notes || '';
        (order?.items || []).forEach((line) => purchaseOrderLineState.push({
            key: `${line.id}-${Math.random()}`, product_id: String(line.product_id),
            ordered_quantity: String(line.ordered_quantity), unit_cost: String(line.unit_cost),
        }));
        if (!purchaseOrderLineState.length) addPurchaseOrderLineState(); else renderPurchaseOrderLines();
        setProcurementFeedback(purchaseOrderFeedback);
        setProcurementModal(purchaseOrderModal, true);
        purchaseOrderSupplier?.focus();
    };

    const purchaseOrderQuery = () => {
        const params = new URLSearchParams();
        if (purchaseOrderSearch?.value.trim()) params.set('search', purchaseOrderSearch.value.trim());
        if (purchaseOrderStatusFilter?.value) params.set('status', purchaseOrderStatusFilter.value);
        if (purchaseOrderStartDate?.value) params.set('start_date', purchaseOrderStartDate.value);
        if (purchaseOrderEndDate?.value) params.set('end_date', purchaseOrderEndDate.value);
        return params.toString();
    };

    const renderPurchaseOrderTables = (summary = {}) => {
        const setCount = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = formatQuantity(value); };
        setCount('poTotalCount', summary.total); setCount('poDraftCount', summary.draft);
        setCount('poSubmittedCount', summary.submitted);
        const totalValue = document.getElementById('poTotalValue');
        if (totalValue) totalValue.textContent = formatMoney(summary.total_value);
        const rows = purchaseOrdersCache.map((order) => `<tr class="purchase-order-row${order.status === 'DRAFT' ? ' is-draft' : ''}">
            <td><strong class="po-number">${escapeHtml(order.po_number)}</strong></td>
            <td><strong class="procurement-cell-title">${escapeHtml(order.supplier_name)}</strong></td>
            <td>${escapeHtml(formatDate(order.order_date))}</td>
            <td class="po-money-cell"><strong class="procurement-money">${formatMoney(order.total_order_cost)}</strong></td>
            <td>${purchaseOrderStatusBadge(order.status)}</td>
            <td><div class="purchase-order-row-actions">${order.status === 'DRAFT' ? `<button type="button" class="po-edit-btn icon-text-btn" data-edit-po="${order.id}"><svg><use href="#icon-pencil"></use></svg><span>Edit</span></button><button type="button" class="po-submit-btn icon-text-btn" data-order-po="${order.id}"><svg><use href="#icon-send"></use></svg><span>Submit</span></button>` : `<button type="button" class="po-view-btn icon-text-btn" data-view-po="${order.id}"><svg><use href="#icon-search"></use></svg><span>Details</span></button>`}</div></td>
        </tr>`).join('');
        if (purchaseOrdersTableBody) purchaseOrdersTableBody.innerHTML = rows || '<tr><td colspan="6" class="products-table-empty">No purchase orders found.</td></tr>';

        const receivingQuery = String(stockReceivingOrderSearch?.value || '').trim().toLowerCase();
        const receivable = purchaseOrdersCache.filter((order) => ['ORDERED', 'PARTIALLY_RECEIVED'].includes(order.status)
            && (!receivingQuery || String(order.po_number || '').toLowerCase().includes(receivingQuery)
                || String(order.supplier_name || '').toLowerCase().includes(receivingQuery)));
        if (receivableOrdersTableBody) receivableOrdersTableBody.innerHTML = receivable.map((order) => {
            return `<tr><td><strong class="receiving-po-number">${escapeHtml(order.po_number)}</strong></td><td><strong class="procurement-cell-title">${escapeHtml(order.supplier_name)}</strong></td><td class="receiving-money-cell"><strong class="procurement-money">${formatMoney(order.total_order_cost)}</strong></td><td>${formatQuantity(order.remaining_quantity)}</td><td>${purchaseOrderStatusBadge(order.status)}</td><td><div class="receiving-row-actions"><button type="button" class="receiving-view-btn icon-text-btn" data-view-po="${order.id}"><svg><use href="#icon-search"></use></svg><span>Details</span></button><button type="button" class="procurement-receive-btn icon-text-btn" data-receive-po="${order.id}"><svg><use href="#icon-package-plus"></use></svg><span>Receive</span></button></div></td></tr>`;
        }).join('') || '<tr><td colspan="6" class="products-table-empty">No purchase orders are ready to receive.</td></tr>';
        setCount('receivingOrderedCount', summary.ordered); setCount('receivingPartialCount', summary.partially_received);
        const pendingUnits = purchaseOrdersCache
            .filter((order) => ['ORDERED', 'PARTIALLY_RECEIVED'].includes(order.status))
            .reduce((total, order) => total + Number(order.remaining_quantity || 0), 0);
        const pendingUnitCount = document.getElementById('receivingPendingUnitCount');
        if (pendingUnitCount) pendingUnitCount.textContent = formatQuantity(pendingUnits);
    };

    const loadPurchaseOrders = async ({ unfiltered = false } = {}) => {
        if (!purchaseOrdersTableBody && !receivableOrdersTableBody) return;
        const loadController = startLatestManagerLoad('purchase-orders');
        if (purchaseOrdersStatus) { purchaseOrdersStatus.textContent = 'Loading purchase orders...'; purchaseOrdersStatus.className = 'products-status'; }
        if (unfiltered && receivableOrdersTableBody) {
            receivableOrdersTableBody.innerHTML = managerTableLoadingMarkup(6, 'Loading orders to receive...');
        } else if (purchaseOrdersTableBody) {
            purchaseOrdersTableBody.innerHTML = managerTableLoadingMarkup(6, 'Loading purchase orders...');
        }
        try {
            const response = await fetch(`api/purchase_orders/list.php?${unfiltered ? '' : purchaseOrderQuery()}`, {
                cache: 'no-store',
                signal: loadController.signal,
            });
            const result = await response.json();
            if (!isLatestManagerLoad('purchase-orders', loadController)) return;
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load purchase orders.');
            purchaseOrdersCache = result.orders || [];
            renderPurchaseOrderTables(result.summary || {});
            if (purchaseOrdersStatus) purchaseOrdersStatus.textContent = purchaseOrdersCache.length ? `Showing ${formatQuantity(purchaseOrdersCache.length)} purchase ${purchaseOrdersCache.length === 1 ? 'order' : 'orders'}` : 'No purchase orders found.';
        } catch (error) {
            if (isCancelledManagerLoad(error, 'purchase-orders', loadController)) return;
            purchaseOrdersCache = []; renderPurchaseOrderTables();
            if (purchaseOrdersTableBody) purchaseOrdersTableBody.innerHTML = managerTableErrorMarkup(6, error.message || 'Unable to load purchase orders.', 'purchase-orders');
            if (receivableOrdersTableBody) receivableOrdersTableBody.innerHTML = managerTableErrorMarkup(6, error.message || 'Unable to load orders for receiving.', 'receiving-orders');
            if (purchaseOrdersStatus) {
                purchaseOrdersStatus.textContent = error.message || 'Unable to load purchase orders.';
                purchaseOrdersStatus.className = 'products-status error';
            }
        } finally {
            finishLatestManagerLoad('purchase-orders', loadController);
        }
    };

    const refreshPurchaseOrdersForActivePage = () => loadPurchaseOrders({
        unfiltered: Boolean(stockReceivingPanel?.classList.contains('active')),
    });

    const fetchPurchaseOrder = async (id) => {
        const response = await fetch(`api/purchase_orders/get.php?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load purchase order.');
        return result.order;
    };

    const procurementPrintBrand = (documentName) => {
        const settings = getManagerSettings();
        const logo = settings.showStoreLogo && settings.storeLogo ? settings.storeLogo : 'assets/images/forgecast-mark-transparent.png';
        return `<div class="sales-report-print-brand"><img src="${escapeHtml(logo)}" alt="${escapeHtml(settings.storeName)} logo"><div><strong>${escapeHtml(settings.storeName)}</strong><span>${escapeHtml(documentName)}</span></div></div>`;
    };

    const purchaseOrderDocumentMarkup = (order) => `<div class="sales-report-print-header">${procurementPrintBrand('Purchase Order')}<div class="sales-report-print-meta"><strong>${escapeHtml(order.po_number)}</strong><span>Order date: ${escapeHtml(order.order_date)}</span><span>Expected: ${escapeHtml(order.expected_date || 'Not set')}</span><span>Status: ${escapeHtml(purchaseOrderStatusLabel(order.status))}</span></div></div><div class="sales-report-print-summary"><div><span>Supplier</span><strong>${escapeHtml(order.supplier_name)}</strong></div><div><span>Items</span><strong>${order.total_items}</strong></div><div><span>Prepared By</span><strong>${escapeHtml(order.created_by_name)}</strong></div><div><span>Total</span><strong>${formatMoney(order.total_order_cost)}</strong></div></div><table class="sales-report-print-table"><thead><tr><th>Product</th><th>Purchase Unit</th><th>Conversion</th><th>Ordered</th><th>Received</th><th>Unit Cost</th><th>Subtotal</th></tr></thead><tbody>${order.items.map((line) => `<tr><td>${escapeHtml(line.product_code)} · ${escapeHtml(line.product_name)}</td><td>${escapeHtml(line.purchase_unit)}</td><td>1 = ${escapeHtml(formatQuantityWithUnit(line.units_per_purchase, line.selling_unit))}</td><td>${escapeHtml(formatQuantityWithUnit(line.ordered_quantity, line.purchase_unit))}</td><td>${escapeHtml(formatQuantityWithUnit(line.received_quantity, line.purchase_unit))}</td><td>${formatMoney(line.unit_cost)}</td><td>${formatMoney(line.line_total)}</td></tr>`).join('')}</tbody></table>${order.notes ? `<p><strong>Notes:</strong> ${escapeHtml(order.notes)}</p>` : ''}`;

    const printMarkup = (markup, title) => {
        const area = document.createElement('div'); area.innerHTML = markup; printReportArea(area, title);
    };

    const renderPurchaseOrderDetails = (order) => {
        selectedPurchaseOrder = order;
        const title = document.getElementById('purchaseOrderDetailsTitle');
        if (title) title.textContent = order.po_number;
        const status = document.getElementById('purchaseOrderDetailsStatus');
        if (status) status.innerHTML = purchaseOrderStatusBadge(order.status);
        if (purchaseOrderDetailsBody) purchaseOrderDetailsBody.innerHTML = `<section class="po-view-overview"><div class="procurement-detail-hero"><div><span>Supplier</span><strong>${escapeHtml(order.supplier_name)}</strong><small>${Number(order.total_items || 0)} product ${Number(order.total_items || 0) === 1 ? 'line' : 'lines'}</small></div><div class="po-view-total"><span>Order Total</span><strong>${formatMoney(order.total_order_cost)}</strong></div></div><div class="procurement-detail-grid"><div><span>Order Date</span><strong>${escapeHtml(formatDate(order.order_date))}</strong></div><div><span>Expected Date</span><strong>${order.expected_date ? escapeHtml(formatDate(order.expected_date)) : 'Not set'}</strong></div><div><span>Prepared By</span><strong>${escapeHtml(order.created_by_name)}</strong></div></div></section><section class="po-view-items"><div class="procurement-detail-section-heading"><div><h3>Ordered Products</h3><p>Ordered, received, and remaining quantities.</p></div></div><div class="procurement-lines-wrap"><table class="products-table procurement-lines-table"><thead><tr><th>Product</th><th>Ordered</th><th>Received</th><th>Remaining</th><th>Unit Cost</th><th>Subtotal</th></tr></thead><tbody>${order.items.map((line) => `<tr><td><strong>${escapeHtml(line.product_name)}</strong><small>${escapeHtml(line.product_code)} · 1 ${escapeHtml(line.purchase_unit)} = ${escapeHtml(formatQuantityWithUnit(line.units_per_purchase, line.selling_unit))}</small></td><td>${escapeHtml(formatQuantityWithUnit(line.ordered_quantity, line.purchase_unit))}</td><td>${escapeHtml(formatQuantityWithUnit(line.received_quantity, line.purchase_unit))}</td><td>${escapeHtml(formatQuantityWithUnit(line.remaining_quantity, line.purchase_unit))}</td><td>${formatMoney(line.unit_cost)}</td><td><strong>${formatMoney(line.line_total)}</strong></td></tr>`).join('')}</tbody></table></div></section>${order.notes ? `<div class="procurement-detail-note"><span>Order Notes</span><p>${escapeHtml(order.notes)}</p></div>` : ''}${order.cancellation_reason ? `<div class="procurement-detail-note danger"><span>Cancellation Reason</span><p>${escapeHtml(order.cancellation_reason)}</p></div>` : ''}`;
        if (purchaseOrderDetailsActions) {
            const canReceiveHere = stockReceivingPanel?.classList.contains('active')
                && ['ORDERED', 'PARTIALLY_RECEIVED'].includes(order.status);
            // Nothing has been received against a Submitted order, so it can still
            // be called off - a supplier that cancels, or a delivery that never comes.
            const canCancelHere = order.status === 'ORDERED';
            // Part of it arrived and the rest never will. Receiving cannot end this
            // order because nothing more is coming, and cancelling would deny the
            // delivery already on the shelf, so it is closed instead.
            const canCloseHere = order.status === 'PARTIALLY_RECEIVED';
            purchaseOrderDetailsActions.innerHTML = `<div class="procurement-detail-action-start"><button type="button" class="modal-secondary-btn icon-text-btn" data-print-po><svg><use href="#icon-printer"></use></svg><span>Print PO</span></button></div><div class="procurement-detail-action-end">${canCloseHere ? `<button type="button" class="modal-secondary-btn icon-text-btn" data-close-po="${order.id}"><svg><use href="#icon-check"></use></svg><span>Close Order</span></button>` : ''}${canCancelHere ? `<button type="button" class="modal-secondary-btn danger icon-text-btn" data-cancel-po="${order.id}"><svg><use href="#icon-x"></use></svg><span>Cancel PO</span></button>` : ''}<button type="button" class="modal-secondary-btn" data-close-po-details>Close</button>${canReceiveHere ? `<button type="button" class="panel-primary-btn icon-text-btn" data-receive-po="${order.id}"><svg><use href="#icon-package-plus"></use></svg><span>Receive Stock</span></button>` : ''}</div>`;
        }
    };

    /**
     * The reason dialog, in one of its two moods.
     *
     * Cancelling calls off an order nothing has arrived against; closing ends one
     * that arrived in part and will not be completed. The outstanding quantity is
     * named in the summary, because that is the number the person is deciding to
     * write off.
     */
    const openPurchaseOrderReasonDialog = (mode, orderId, order) => {
        const closing = mode === 'close';
        const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
        const field = (id, value) => { const el = document.getElementById(id); if (el) el.value = value; };

        field('cancelPurchaseOrderId', orderId);
        field('cancelPurchaseOrderMode', mode);
        field('cancelPurchaseOrderReason', '');
        set('cancelPurchaseOrderTitle', closing ? 'Close Purchase Order' : 'Cancel Purchase Order');
        set('cancelPurchaseOrderReasonLabel', closing ? 'Why is it stopping here?' : 'Cancellation reason');
        setIconButtonLabel(document.getElementById('confirmCancelPurchaseOrder'),
            closing ? 'Close Order' : 'Cancel PO');

        const ordered = Number(order?.total_items || 0);
        set('cancelPurchaseOrderSummary', closing
            ? `${order?.po_number || 'This order'} - what has not arrived stays on record as never delivered.`
            : `${order?.po_number || 'This order'} - ${ordered} product ${ordered === 1 ? 'line' : 'lines'}.`);

        setProcurementFeedback(document.getElementById('cancelPurchaseOrderFeedback'));
        setProcurementModal(cancelPurchaseOrderDialog, true);
    };

    const openPurchaseOrderDetails = async (id) => {
        const cachedOrder = purchaseOrdersCache.find((order) => String(order.id) === String(id));
        if (cachedOrder?.status === 'DRAFT') return;
        try { const order = await fetchPurchaseOrder(id); if (order.status === 'DRAFT') return; renderPurchaseOrderDetails(order); setProcurementModal(purchaseOrderDetailsModal, true); }
        catch (error) { showManagerToast(error.message, 'error'); }
    };

    const renderReceivingLines = (order) => {
        if (!stockReceivingLines) return;
        const available = order.items.filter((line) => Number(line.remaining_quantity) > 0);
        stockReceivingLines.innerHTML = available.map((line) => {
            const currentStock = Number(line.current_stock || 0);
            const defaultQty = Number(line.remaining_quantity || 0);
            const after = currentStock + defaultQty * Number(line.units_per_purchase || 1);
            const unavailable = line.is_archived || line.is_deleted;
            const exceedsTarget = !unavailable && getManagerSettings().blockOverstock && Number(line.target_stock || 0) > 0 && after > Number(line.target_stock);
            return `<tr data-receive-line="${line.id}"${unavailable ? ' class="receiving-line-unavailable"' : ''}><td><input type="checkbox" data-receive-field="selected"${unavailable ? ' disabled' : ' checked'} aria-label="Receive ${escapeHtml(line.product_name)}"></td><td><strong>${escapeHtml(line.product_name)}</strong><small>${unavailable ? 'Restore product before receiving' : `${escapeHtml(line.product_code)} · ${escapeHtml(line.purchase_unit)}`}</small></td><td class="receiving-expected-quantity">${escapeHtml(formatQuantityWithUnit(line.remaining_quantity, line.purchase_unit))}</td><td><div class="receiving-quantity-field"><input type="number" data-receive-field="quantity" min="0.25" max="${escapeHtml(line.remaining_quantity)}" step="0.25" value="${escapeHtml(line.remaining_quantity)}"${unavailable ? ' disabled' : ''}><span>${escapeHtml(line.purchase_unit)}</span></div></td><td data-receive-stock-after class="receiving-stock-after${exceedsTarget ? ' receiving-overstock' : ''}"><strong>${escapeHtml(formatQuantityWithUnit(after, line.selling_unit))}</strong>${exceedsTarget ? '<small>Exceeds target</small>' : ''}</td></tr>`;
        }).join('') || '<tr><td colspan="5" class="products-table-empty">This purchase order has no remaining quantities.</td></tr>';
    };

    const openStockReceiving = async (id) => {
        try {
            const order = await fetchPurchaseOrder(id); selectedPurchaseOrder = order;
            if (!['ORDERED', 'PARTIALLY_RECEIVED'].includes(order.status)) throw new Error('This purchase order is not available for receiving.');
            stockReceivingForm?.reset();
            const orderId = document.getElementById('stockReceivingOrderId'); if (orderId) orderId.value = order.id;
            const date = document.getElementById('stockReceivingDate'); if (date) date.value = todayInputValue();
            const summary = document.getElementById('stockReceivingOrderSummary');
            if (summary) summary.innerHTML = `<span class="receiving-order-number">${escapeHtml(order.po_number)}</span><span class="receiving-order-separator" aria-hidden="true">&middot;</span><span class="receiving-from-label">Receiving from</span><strong class="receiving-supplier-highlight">${escapeHtml(order.supplier_name)}</strong>`;
            renderReceivingLines(order); setProcurementFeedback(stockReceivingFeedback); setProcurementModal(stockReceivingModal, true);
        } catch (error) { showManagerToast(error.message, 'error'); }
    };

    const stockReceiptMarkup = (receipt) => `<div class="sales-report-print-header">${procurementPrintBrand('Stock Receiving')}<div class="sales-report-print-meta"><strong>${escapeHtml(receipt.receipt_no)}</strong><span>PO: ${escapeHtml(receipt.po_number)}</span><span>Date: ${escapeHtml(receipt.received_date)}</span><span>Received by: ${escapeHtml(receipt.received_by_name)}</span></div></div><div class="sales-report-print-summary"><div><span>Supplier</span><strong>${escapeHtml(receipt.supplier)}</strong></div><div><span>Invoice / DR</span><strong>${escapeHtml(receipt.supplier_reference || 'Not provided')}</strong></div><div><span>Items</span><strong>${receipt.total_items}</strong></div><div><span>Total Cost</span><strong>${formatMoney(receipt.total_purchase_cost)}</strong></div></div><table class="sales-report-print-table"><thead><tr><th>Product</th><th>Received</th><th>Stock Added</th><th>Stock</th><th>Total</th></tr></thead><tbody>${receipt.items.map((line) => `<tr><td>${escapeHtml(line.product_code)} · ${escapeHtml(line.product_name)}</td><td>${escapeHtml(formatQuantityWithUnit(line.received_quantity, line.purchase_unit))}</td><td>+${escapeHtml(formatQuantityWithUnit(line.stock_added, line.selling_unit))}</td><td>${formatQuantity(line.previous_stock)} → ${formatQuantity(line.new_stock)}</td><td>${formatMoney(line.total_purchase_cost)}</td></tr>`).join('')}</tbody></table>${receipt.notes ? `<p><strong>Notes:</strong> ${escapeHtml(receipt.notes)}</p>` : ''}`;

    const stockReceiptDetailsMarkup = (receipt) => `<div class="procurement-detail-hero"><div><span>Supplier</span><strong>${escapeHtml(receipt.supplier)}</strong><small>${Number(receipt.total_items || 0)} received ${Number(receipt.total_items || 0) === 1 ? 'product line' : 'product lines'}</small></div><div class="stock-receipt-reference"><span>PO Number</span><strong>${escapeHtml(receipt.po_number)}</strong></div></div><div class="procurement-detail-grid"><div><span>Receiving Date</span><strong>${escapeHtml(formatDate(receipt.received_date))}</strong></div><div><span>Invoice / DR</span><strong>${escapeHtml(receipt.supplier_reference || 'Not provided')}</strong></div><div><span>Received By</span><strong>${escapeHtml(receipt.received_by_name)}</strong></div><div class="procurement-detail-total"><span>Total Cost</span><strong>${formatMoney(receipt.total_purchase_cost)}</strong></div></div><div class="procurement-detail-section-heading"><div><h3>Received Items</h3><p>Delivered quantities and resulting stock levels.</p></div></div><div class="procurement-lines-wrap"><table class="products-table procurement-lines-table stock-receipt-items-table"><thead><tr><th>Product</th><th>Received</th><th>Stock Added</th><th>Stock Change</th><th>Total</th></tr></thead><tbody>${receipt.items.map((line) => `<tr><td><strong>${escapeHtml(line.product_name)}</strong><small>${escapeHtml(line.product_code)}</small></td><td>${escapeHtml(formatQuantityWithUnit(line.received_quantity, line.purchase_unit))}</td><td>+${escapeHtml(formatQuantityWithUnit(line.stock_added, line.selling_unit))}</td><td>${formatQuantity(line.previous_stock)} → ${formatQuantity(line.new_stock)}</td><td><strong>${formatMoney(line.total_purchase_cost)}</strong></td></tr>`).join('')}</tbody></table></div>${receipt.notes ? `<div class="procurement-detail-note"><span>Notes</span><p>${escapeHtml(receipt.notes)}</p></div>` : ''}`;

    const openStockReceiptDetails = async (id) => {
        try {
            const response = await fetch(`api/stock_receiving/get.php?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
            const result = await response.json(); if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load stock receipt.');
            selectedStockReceipt = result.receipt;
            const title = document.getElementById('stockReceiptDetailsTitle'); if (title) title.textContent = selectedStockReceipt.receipt_no;
            if (stockReceiptDetailsBody) stockReceiptDetailsBody.innerHTML = stockReceiptDetailsMarkup(selectedStockReceipt);
            setProcurementModal(stockReceiptDetailsModal, true);
        } catch (error) { showManagerToast(error.message, 'error'); }
    };

    const postJson = async (url, payload) => {
        const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const result = await response.json(); if (!response.ok || !result.success) throw new Error(result.message || 'Request failed.');
        return result;
    };

    openPurchaseOrderModalBtn?.addEventListener('click', () => void openPurchaseOrderEditor());
    document.getElementById('addPurchaseOrderLine')?.addEventListener('click', () => {
        if (!purchaseOrderSupplier?.value) {
            showManagerToast('Select a supplier before adding products.', 'error');
            purchaseOrderSupplier?.focus();
            return;
        }
        addPurchaseOrderLineState();
    });
    purchaseOrderSupplier?.addEventListener('change', () => {
        const supplierId = String(purchaseOrderSupplier.value || '');
        const supplier = suppliersCache.find((item) => String(item.id) === supplierId);
        const supplierName = String(supplier?.name || '').trim().toLowerCase();
        purchaseOrderLineState = purchaseOrderLineState.map((line) => {
            const product = productsCache.find((item) => String(item.id) === String(line.product_id));
            const matches = product && (String(product.supplier_id || '') === supplierId
                || (!product.supplier_id && String(product.supplier || '').trim().toLowerCase() === supplierName));
            return matches ? line : { ...line, product_id: '', unit_cost: '' };
        });
        renderPurchaseOrderLines();
    });
    purchaseOrderLines?.addEventListener('input', (event) => {
        const row = event.target.closest('[data-po-line]'); const field = event.target.dataset.poField; if (!row || !field) return;
        const line = purchaseOrderLineState.find((item) => item.key === row.dataset.poLine); if (!line) return;
        line[field] = event.target.value;
        if (field === 'product_id') {
            const product = productsCache.find((item) => String(item.id) === String(line.product_id));
            if (product && !line.unit_cost) line.unit_cost = String(product.cost_per_purchase_unit || '');
            renderPurchaseOrderLines();
            return;
        }
        const subtotal = Number(line.ordered_quantity || 0) * Number(line.unit_cost || 0);
        const subtotalCell = row.querySelector('[data-po-subtotal]');
        if (subtotalCell) subtotalCell.textContent = formatMoney(subtotal);
        const total = purchaseOrderLineState.reduce((sum, item) => sum + (Number(item.ordered_quantity || 0) * Number(item.unit_cost || 0)), 0);
        if (purchaseOrderTotal) purchaseOrderTotal.textContent = formatMoney(total);
    });
    purchaseOrderLines?.addEventListener('click', (event) => { const button = event.target.closest('[data-remove-po-line]'); if (!button) return; purchaseOrderLineState = purchaseOrderLineState.filter((line) => line.key !== button.dataset.removePoLine); renderPurchaseOrderLines(); });
    purchaseOrderForm?.addEventListener('submit', async (event) => {
        event.preventDefault(); setProcurementFeedback(purchaseOrderFeedback);
        const button = document.getElementById('savePurchaseOrderBtn'); if (button) button.disabled = true;
        try {
            const result = await postJson('api/purchase_orders/save.php', {
                id: purchaseOrderId?.value || null, supplier_id: purchaseOrderSupplier?.value,
                order_date: purchaseOrderDate?.value, expected_date: purchaseOrderExpectedDate?.value,
                notes: purchaseOrderNotes?.value.trim(), items: purchaseOrderLineState.map((line) => ({ product_id: line.product_id, ordered_quantity: line.ordered_quantity, unit_cost: line.unit_cost })),
            });
            setProcurementModal(purchaseOrderModal, false); showManagerToast(result.message, 'success'); await refreshPurchaseOrdersForActivePage();
        } catch (error) { setProcurementFeedback(purchaseOrderFeedback, error.message, 'error'); } finally { if (button) button.disabled = false; }
    });

    const closeById = (buttonId, modal) => document.getElementById(buttonId)?.addEventListener('click', () => setProcurementModal(modal, false));
    closeById('closePurchaseOrderModal', purchaseOrderModal); closeById('cancelPurchaseOrderModal', purchaseOrderModal);
    closeById('closePurchaseOrderDetails', purchaseOrderDetailsModal); closeById('closeCancelPurchaseOrder', cancelPurchaseOrderDialog);
    closeById('cancelPurchaseOrderAction', cancelPurchaseOrderDialog); closeById('closeStockReceivingModal', stockReceivingModal);
    closeById('cancelStockReceivingModal', stockReceivingModal); closeById('closeStockReceiptDetails', stockReceiptDetailsModal);
    [purchaseOrderModal, purchaseOrderDetailsModal, cancelPurchaseOrderDialog, stockReceivingModal, stockReceiptDetailsModal].forEach((modal) => modal?.addEventListener('click', (event) => { if (event.target === modal) setProcurementModal(modal, false); }));

    const handlePurchaseOrderAction = async (event) => {
        if (event.target.closest('[data-close-po-details]')) { setProcurementModal(purchaseOrderDetailsModal, false); return; }
        const edit = event.target.closest('[data-edit-po]'); if (edit) { try { const order = await fetchPurchaseOrder(edit.dataset.editPo); setProcurementModal(purchaseOrderDetailsModal, false); await openPurchaseOrderEditor(order); } catch (error) { showManagerToast(error.message, 'error'); } return; }
        const receive = event.target.closest('[data-receive-po]'); if (receive) { setProcurementModal(purchaseOrderDetailsModal, false); await openStockReceiving(receive.dataset.receivePo); return; }
        const orderButton = event.target.closest('[data-order-po]');
        if (orderButton) {
            const order = purchaseOrdersCache.find((item) => String(item.id) === String(orderButton.dataset.orderPo));
            const confirmed = await showAccountConfirmDialog({
                title: 'Submit Purchase Order?',
                message: `${order?.po_number || 'This purchase order'} can no longer be edited once it is submitted. It can still be cancelled from its details, with a reason, until stock is received against it. Do you want to continue?`,
                confirmText: 'Submit Order',
            });
            if (!confirmed) return;
            orderButton.disabled = true;
            try {
                const result = await postJson('api/purchase_orders/mark_ordered.php', { id: orderButton.dataset.orderPo });
                showManagerToast(result.message, 'success');
                setProcurementModal(purchaseOrderDetailsModal, false);
                await refreshPurchaseOrdersForActivePage();
            } catch (error) {
                showManagerToast(error.message, 'error');
            } finally {
                orderButton.disabled = false;
            }
            return;
        }
        // Both actions ask the same question - why is this order stopping here - so
        // they share the dialog and differ only in the words and the endpoint.
        const close = event.target.closest('[data-close-po]');
        if (close) {
            const order = purchaseOrdersCache.find((row) => String(row.id) === String(close.dataset.closePo))
                || selectedPurchaseOrder;
            openPurchaseOrderReasonDialog('close', close.dataset.closePo, order);
            return;
        }
        const cancel = event.target.closest('[data-cancel-po]');
        if (cancel) {
            const order = purchaseOrdersCache.find((row) => String(row.id) === String(cancel.dataset.cancelPo))
                || selectedPurchaseOrder;
            openPurchaseOrderReasonDialog('cancel', cancel.dataset.cancelPo, order);
            return;
        }
        if (event.target.closest('[data-print-po]') && selectedPurchaseOrder) printMarkup(purchaseOrderDocumentMarkup(selectedPurchaseOrder), selectedPurchaseOrder.po_number);
        const view = event.target.closest('[data-view-po]'); if (view) { await openPurchaseOrderDetails(view.dataset.viewPo); }
    };
    purchaseOrdersTableBody?.addEventListener('click', handlePurchaseOrderAction);
    receivableOrdersTableBody?.addEventListener('click', handlePurchaseOrderAction);
    purchaseOrderDetailsActions?.addEventListener('click', handlePurchaseOrderAction);

    document.getElementById('cancelPurchaseOrderForm')?.addEventListener('submit', async (event) => {
        event.preventDefault(); const feedback = document.getElementById('cancelPurchaseOrderFeedback'); setProcurementFeedback(feedback);
        try { const closing = document.getElementById('cancelPurchaseOrderMode')?.value === 'close'; const result = await postJson(closing ? 'api/purchase_orders/close.php' : 'api/purchase_orders/cancel.php', { id: document.getElementById('cancelPurchaseOrderId')?.value, reason: document.getElementById('cancelPurchaseOrderReason')?.value.trim() }); setProcurementModal(cancelPurchaseOrderDialog, false); setProcurementModal(purchaseOrderDetailsModal, false); showManagerToast(result.message, 'success'); await refreshPurchaseOrdersForActivePage(); }
        catch (error) { setProcurementFeedback(feedback, error.message, 'error'); }
    });

    stockReceivingLines?.addEventListener('input', (event) => {
        const row = event.target.closest('[data-receive-line]'); if (!row || !selectedPurchaseOrder) return;
        const item = selectedPurchaseOrder.items.find((line) => String(line.id) === row.dataset.receiveLine); if (!item) return;
        const selected = row.querySelector('[data-receive-field="selected"]')?.checked;
        row.querySelectorAll('input:not([type="checkbox"])').forEach((input) => { input.disabled = !selected; });
        const quantity = Number(row.querySelector('[data-receive-field="quantity"]')?.value || 0);
        const after = Number(item.current_stock || 0) + (selected ? quantity : 0) * Number(item.units_per_purchase || 1);
        const exceedsTarget = selected && getManagerSettings().blockOverstock && Number(item.target_stock || 0) > 0 && after > Number(item.target_stock);
        const cell = row.querySelector('[data-receive-stock-after]');
        if (cell) { cell.classList.toggle('receiving-overstock', exceedsTarget); cell.innerHTML = `<strong>${escapeHtml(formatQuantityWithUnit(after, item.selling_unit))}</strong>${exceedsTarget ? '<small>Exceeds target</small>' : ''}`; }
    });
    stockReceivingForm?.addEventListener('submit', async (event) => {
        event.preventDefault(); setProcurementFeedback(stockReceivingFeedback);
        const lines = Array.from(stockReceivingLines?.querySelectorAll('[data-receive-line]') || []).filter((row) => row.querySelector('[data-receive-field="selected"]')?.checked).map((row) => ({ purchase_order_item_id: row.dataset.receiveLine, received_quantity: row.querySelector('[data-receive-field="quantity"]')?.value }));
        const button = document.getElementById('postStockReceivingBtn'); if (button) button.disabled = true;
        try {
            const result = await postJson('api/stock_receiving/create.php', { purchase_order_id: document.getElementById('stockReceivingOrderId')?.value, received_date: document.getElementById('stockReceivingDate')?.value, supplier_reference: document.getElementById('stockReceivingReference')?.value.trim(), notes: document.getElementById('stockReceivingNotes')?.value.trim(), items: lines });
            setProcurementModal(stockReceivingModal, false); showManagerToast(`${result.receipt_no} posted successfully.`, 'success');
            // The delivery is never refused, but a dearer cost can leave a product
            // selling below it; say so while the receipt is still in mind.
            const underwater = Array.isArray(result.below_cost) ? result.below_cost : [];
            if (underwater.length) {
                showManagerToast(underwater.length === 1
                    ? `${underwater[0].name} now sells below cost. Raise its retail price in Products.`
                    : `${formatQuantity(underwater.length)} products now sell below cost. Check Products, filtered by Below Cost.`, 'error');
            }
            await Promise.all([
                loadProducts(),
                loadPurchaseOrders({ unfiltered: stockReceivingPanel?.classList.contains('active') }),
                loadReceivingReceiptCount(),
                renderMovementHistory({ reset: true }),
                purchaseReportsPanel?.classList.contains('active') ? loadPurchaseReport() : Promise.resolve(),
            ]);
            renderDashboardStockAlerts();
        } catch (error) { setProcurementFeedback(stockReceivingFeedback, error.message, 'error'); } finally { if (button) button.disabled = false; }
    });
    purchaseReportTableBody?.addEventListener('click', (event) => { const row = event.target.closest('[data-view-stock-receipt]'); if (row) void openStockReceiptDetails(row.dataset.viewStockReceipt); });
    document.getElementById('printStockReceiptBtn')?.addEventListener('click', () => { if (selectedStockReceipt) printMarkup(stockReceiptMarkup(selectedStockReceipt), selectedStockReceipt.receipt_no); });

    let procurementSearchTimer = null;
    [purchaseOrderSearch, purchaseOrderStatusFilter, purchaseOrderStartDate, purchaseOrderEndDate].forEach((control) => control?.addEventListener(control === purchaseOrderSearch ? 'input' : 'change', () => { window.clearTimeout(procurementSearchTimer); procurementSearchTimer = window.setTimeout(() => void loadPurchaseOrders(), 180); }));
    stockReceivingOrderSearch?.addEventListener('input', () => { window.clearTimeout(procurementSearchTimer); procurementSearchTimer = window.setTimeout(() => void loadPurchaseOrders({ unfiltered: true }), 180); });

    void loadManagerSettings();
    void renderSettingsActivityLog();
    loadSuppliers();
    loadInventoryOptions();
    loadProducts();

    let requestedSection = '';
    try {
        requestedSection = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    } catch (error) {
        requestedSection = '';
    }
    const requestedMenuItem = Array.from(menuItems)
        .find((item) => item.dataset.section === requestedSection);
    if (requestedMenuItem && requestedMenuItem.dataset.section !== 'dashboard') {
        requestedMenuItem.click();
    }
    // the requested section is open (the switch is synchronous), so the page
    // manager-boot.js kept hidden can show
    delete document.documentElement.dataset.bootSection;
});
}
