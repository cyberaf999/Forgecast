if (!window.ForgecastApp.isFileRedirecting()) {
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const inventoryMenuToggle = document.getElementById('inventoryMenuToggle');
    const inventorySubmenu = document.getElementById('inventorySubmenu');
    const reportsMenuToggle = document.getElementById('reportsMenuToggle');
    const reportsSubmenu = document.getElementById('reportsSubmenu');
    const inventorySubmenuSections = new Set(['products', 'critical-item', 'inventory-categories', 'inventory-units']);
    const reportSubmenuSections = new Set(['sales-reports', 'wholesale-reports', 'return-reports']);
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
    const contentHeaderLabel = document.querySelector('.content-header-label');
    const adminHeaderDate = document.getElementById('adminHeaderDate');
    const adminNotificationBtn = document.getElementById('adminNotificationBtn');
    const adminNotificationBadge = document.getElementById('adminNotificationBadge');
    const adminNotificationDropdown = document.getElementById('adminNotificationDropdown');
    const adminNotificationList = document.getElementById('adminNotificationList');
    const markAllNotificationsRead = document.getElementById('markAllNotificationsRead');
    const clearAdminNotifications = document.getElementById('clearAdminNotifications');
    const adminToast = document.getElementById('adminToast');
    const stockAdjustmentModal = document.getElementById('stockAdjustmentModal');
    const closeStockAdjustmentModalBtn = document.getElementById('closeStockAdjustmentModal');
    const cancelStockAdjustmentBtn = document.getElementById('cancelStockAdjustmentBtn');
    const stockAdjustmentForm = document.getElementById('stockAdjustmentForm');
    const stockAdjustmentProductId = document.getElementById('stockAdjustmentProductId');
    const stockAdjustmentProductSummary = document.getElementById('stockAdjustmentProductSummary');
    const stockAdjustmentType = document.getElementById('stockAdjustmentType');
    const stockAdjustmentQuantity = document.getElementById('stockAdjustmentQuantity');
    const stockAdjustmentReason = document.getElementById('stockAdjustmentReason');
    const stockAdjustmentWarning = document.getElementById('stockAdjustmentWarning');
    const stockAdjustmentFeedback = document.getElementById('stockAdjustmentFeedback');
    const saveStockAdjustmentBtn = document.getElementById('saveStockAdjustmentBtn');
    const bulkRestockModal = null;
    const addItemModal = document.getElementById('addItemModal');
    const editItemModal = document.getElementById('editItemModal');
    const productDetailsModal = document.getElementById('productDetailsModal');
    const closeProductDetailsModal = document.getElementById('closeProductDetailsModal');
    const productDetailsName = document.getElementById('productDetailsName');
    const productDetailsCode = document.getElementById('productDetailsCode');
    const productDetailsBody = document.getElementById('productDetailsBody');
    const cashierAccountModal = document.getElementById('cashierAccountModal');
    const supplierModal = document.getElementById('supplierModal');
    const supplierDetailsModal = document.getElementById('supplierDetailsModal');
    const inventoryOptionModal = document.getElementById('inventoryOptionModal');
    const closeBulkRestockModal = null;
    const closeAddItemModal = document.getElementById('closeAddItemModal');
    const closeCashierAccountModal = document.getElementById('closeCashierAccountModal');
    const closeSupplierModal = document.getElementById('closeSupplierModal');
    const closeSupplierDetailsModal = document.getElementById('closeSupplierDetailsModal');
    const closeInventoryOptionModal = document.getElementById('closeInventoryOptionModal');
    const cancelCashierAccountBtn = document.getElementById('cancelCashierAccountBtn');
    const openCashierAccountModal = document.getElementById('openCashierAccountModal');
    const openSupplierModal = document.getElementById('openSupplierModal');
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
    const wholesalePriceUnitLabel = document.getElementById('wholesalePriceUnitLabel');
    const initialStockPurchaseUnitsInput = document.getElementById('initialStockPurchaseUnits');
    const initialStockUnitLabel = document.getElementById('initialStockUnitLabel');
    const initialStockPreview = document.getElementById('initialStockPreview');
    const targetStockInput = document.getElementById('targetStock');
    const itemSupplierInput = document.getElementById('itemSupplier');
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
    const editWholesalePriceInput = document.getElementById('editWholesalePrice');
    const editWholesalePriceUnitLabel = document.getElementById('editWholesalePriceUnitLabel');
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
    const dashboardTopRankingPanel = document.getElementById('dashboardTopRankingPanel');
    const dashboardRankingPeriod = document.getElementById('dashboardRankingPeriod');
    const dashboardRankingMode = document.getElementById('dashboardRankingMode');
    const dashboardRankingState = document.getElementById('dashboardRankingState');
    const dashboardRankingTableWrap = document.getElementById('dashboardRankingTableWrap');
    const dashboardRankingTableBody = document.getElementById('dashboardRankingTableBody');
    const dashboardSalesForecastPanel = document.getElementById('dashboardSalesForecastPanel');
    const dashboardForecastChart = document.getElementById('dashboardForecastChart');
    const forecastChartWrap = document.getElementById('forecastChartWrap');
    const forecastChartTooltip = document.getElementById('forecastChartTooltip');
    const forecastSummaryGrid = document.getElementById('forecastSummaryGrid');
    const forecastTotalSales = document.getElementById('forecastTotalSales');
    const forecastDailyAverage = document.getElementById('forecastDailyAverage');
    const forecastTrend = document.getElementById('forecastTrend');
    const forecastModelFit = document.getElementById('forecastModelFit');
    const forecastState = document.getElementById('forecastState');
    const forecastModelNote = document.getElementById('forecastModelNote');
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
    const purchaseReportsPanel = null;
    const returnReportsPanel = document.getElementById('returnReportsPanel');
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
    const stockReceivingOrderSearchField = document.getElementById('stockReceivingOrderSearchField');
    const stockReceivingStatus = document.getElementById('stockReceivingStatus');
    const stockReceivingTableBody = document.getElementById('stockReceivingTableBody');
    const stockReceivingTabButtons = document.querySelectorAll('[data-receiving-tab]');
    const stockReceivingTabPanels = document.querySelectorAll('[data-receiving-panel]');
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
    const expenseTableWrap = expenseTableBody?.closest('.expense-table-wrap');
    const adminExpenseModal = document.getElementById('adminExpenseModal');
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
    const settingsNewPhoneInput = document.getElementById('settingsNewPhone');
    const settingsVerifyEmailForm = document.getElementById('settingsVerifyEmailForm');
    const settingsPasswordForm = document.getElementById('settingsPasswordForm');
    let pendingSecurityAction = '';
    let verifiedSettingsPassword = '';
    const activityLogSearch = document.getElementById('activityLogSearch');
    const activityLogTypeFilter = document.getElementById('activityLogTypeFilter');
    const activityLogStartDate = document.getElementById('activityLogStartDate');
    const activityLogEndDate = document.getElementById('activityLogEndDate');
    const exportActivityLogBtn = document.getElementById('exportActivityLogBtn');
    const activityLogTableBody = document.getElementById('settingsActivityBody');
    const activityLogTableWrap = activityLogTableBody?.closest('.settings-activity-table-wrap');
    const movementHistoryTableBody = document.getElementById('movementHistoryTableBody');
    const movementHistoryTableWrap = movementHistoryTableBody?.closest('.movement-history-table-wrap');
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
    const criticalSearch = document.getElementById('criticalSearch');
    const criticalCategoryFilter = document.getElementById('criticalCategoryFilter');
    const criticalStatusFilter = document.getElementById('criticalStatusFilter');
    const bulkRestockBtn = null;
    const closePurchaseModal = null;
    const bulkRestockForm = null;
    const bulkPurchaseDateInput = null;
    const bulkInvoiceNoInput = null;
    const bulkSupplierInput = null;
    const bulkNotesInput = null;
    const bulkRestockRows = null;
    const addBulkRestockRowBtn = null;
    const bulkRestockFeedback = null;
    const saveBulkRestockBtn = null;
    const criticalTableBody = document.getElementById('criticalTableBody');
    const criticalTableWrap = criticalTableBody?.closest('.critical-table-wrap');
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
    const wholesaleReportTableWrap = wholesaleReportTableBody?.closest('.sales-report-table-wrap');
    const exportWholesaleReportBtn = document.getElementById('exportWholesaleReportBtn');
    const printWholesaleReportBtn = document.getElementById('printWholesaleReportBtn');
    const wholesaleReportPrintArea = document.getElementById('wholesaleReportPrintArea');
    const purchaseReportRangeButtons = document.querySelectorAll('[data-purchase-range]');
    const purchaseReportStartDate = null;
    const purchaseReportEndDate = null;
    const purchaseReportTotalCost = null;
    const purchaseReportRecords = null;
    const purchaseReportStockAdded = null;
    const purchaseReportSuppliers = null;
    const purchaseReportStatus = null;
    const purchaseReportTableBody = null;
    const purchaseReportTableWrap = purchaseReportTableBody?.closest('.purchase-report-table-wrap');
    const exportPurchaseReportBtn = null;
    const printPurchaseReportBtn = null;
    const purchaseReportPrintArea = null;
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
    const returnReportTableWrap = returnReportTableBody?.closest('.return-report-table-wrap');
    const exportReturnReportBtn = document.getElementById('exportReturnReportBtn');
    const printReturnReportBtn = document.getElementById('printReturnReportBtn');
    const returnReportPrintArea = document.getElementById('returnReportPrintArea');
    const purchasePanel = null;
    const adminExpenseForm = document.getElementById('adminExpenseForm');
    const adminExpenseFeedback = document.getElementById('adminExpenseFeedback');
    const saveAdminExpenseBtn = document.getElementById('saveAdminExpenseBtn');
    const purchaseForm = null;
    const purchaseModalTitle = null;
    const purchaseProductSelect = null;
    const purchaseSupplierInput = null;
    const purchaseDateInput = null;
    const purchaseReferenceNoInput = null;
    const purchaseQuantityReceivedInput = null;
    const purchaseCostReceivedInput = null;
    const purchaseSellingPriceInput = null;
    const purchaseNotesInput = null;
    const purchaseCurrentStock = null;
    const purchaseStockToAdd = null;
    const purchaseStockAfter = null;
    const purchaseConversionText = null;
    const purchaseFeedback = null;
    const savePurchaseBtn = null;
    const accountsStatus = document.getElementById('accountsStatus');
    const accountsTableBody = document.getElementById('accountsTableBody');
    const accountsTableWrap = document.getElementById('accountsTableWrap');
    const accountsSearch = document.getElementById('accountsSearch');
    const accountsStatusFilterBtn = document.getElementById('accountsStatusFilterBtn');
    const accountsStatusMenu = document.getElementById('accountsStatusMenu');
    const accountsStatusLabel = document.getElementById('accountsStatusLabel');
    const accountsViewOptions = document.querySelectorAll('[data-accounts-view]');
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
    const suppliersTableWrap = suppliersTableBody?.closest('.suppliers-table-wrap');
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
    let purchaseOrdersCache = [];
    let stockReceiptsCache = [];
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
    let purchaseItemsCache = [];
    let dashboardTopProductsRequestId = 0;
    let salesReportRows = [];
    let salesReportPage = 1;
    let salesReportTotalPages = 1;
    let salesReportLoading = false;
    let wholesaleReportRows = [];
    let wholesaleReportPage = 1;
    let wholesaleReportTotalPages = 1;
    let wholesaleReportLoading = false;
    let purchaseReportRows = [];
    let purchaseReportPage = 1;
    let purchaseReportTotalPages = 1;
    let purchaseReportLoading = false;
    let returnReportRows = [];
    let returnReportPage = 1;
    let returnReportTotalPages = 1;
    let returnReportLoading = false;
    let expenseRows = [];
    let expenseCurrentPage = 1;
    let expenseTotalPages = 1;
    let expenseLoading = false;
    let expenseSearchTimer = null;
    let pendingVoidExpense = null;
    let pendingRestoreExpense = null;
    let accountsCurrentView = 'active';
    let addItemInitialValue = '';
    let editItemInitialValue = '';
    let cashierAccountInitialValue = '';
    let lastPurchaseProductId = '';
    let selectedStockAdjustmentProduct = null;
    let adminToastTimer = null;
    let bulkRestockRowId = 0;
    let bulkRestockRowsState = [];
    let supplierShortcutTarget = null;
    let currentAdminUser = null;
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

    const showAdminToast = (message, type = 'success') => {
        if (!adminToast) return;

        window.clearTimeout(adminToastTimer);
        const normalizedType = ['success', 'error', 'info'].includes(type) ? type : 'info';
        const iconNames = {
            success: 'icon-check',
            error: 'icon-circle-slash',
            info: 'icon-bell'
        };

        const icon = document.createElement('span');
        icon.className = 'admin-toast-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = `<svg><use href="#${iconNames[normalizedType]}"></use></svg>`;

        const messageElement = document.createElement('span');
        messageElement.className = 'admin-toast-message';
        messageElement.textContent = String(message || '');

        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'admin-toast-close';
        closeButton.setAttribute('aria-label', 'Close notification');
        closeButton.innerHTML = '<svg aria-hidden="true"><use href="#icon-x"></use></svg>';

        adminToast.replaceChildren(icon, messageElement, closeButton);
        adminToast.className = `admin-toast ${normalizedType}`;
        adminToast.setAttribute('role', normalizedType === 'error' ? 'alert' : 'status');
        adminToast.setAttribute('aria-live', normalizedType === 'error' ? 'assertive' : 'polite');
        window.requestAnimationFrame(() => adminToast.classList.add('active'));

        const dismissToast = () => {
            window.clearTimeout(adminToastTimer);
            adminToast.classList.remove('active');
        };
        closeButton.addEventListener('click', dismissToast);

        adminToastTimer = window.setTimeout(() => {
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
        return `\u20b1 ${Number(value || 0).toFixed(2)}`;
    };

    const formatQuantity = (value) => {
        return Number(value || 0).toLocaleString('en-PH', {
            minimumFractionDigits: Number.isInteger(Number(value || 0)) ? 0 : 2,
            maximumFractionDigits: 2,
        });
    };

    const selectedPurchaseItem = () => {
        return purchaseItemsCache.find((item) => String(item.id) === String(purchaseProductSelect?.value || '')) || null;
    };

    const selectPurchaseProduct = (product) => {
        if (!product || !purchaseProductSelect) return;

        purchaseProductSelect.value = product.id;
        if (purchaseModalTitle) purchaseModalTitle.textContent = `Restock - ${product.name || 'Product'}`;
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
        if (purchaseModalTitle) purchaseModalTitle.textContent = 'Restock';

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

        if (purchaseConversionText) {
            purchaseConversionText.textContent = item
                ? `1 ${purchaseUnit} = ${formatQuantity(unitsPerPurchase)} ${sellingUnit}`
                : 'Select a product to preview conversion.';
        }

    };

    const loadPurchaseProducts = async () => {
        if (!purchaseProductSelect) return;

        try {
            const response = await fetch('api/items/list.php?view=restock', { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load products.');
            }

            purchaseItemsCache = result.items || [];
            updatePurchasePreview();
        } catch (error) {
            setPurchaseFeedback(error.message || 'Failed to load products.', 'error');
        }
    };


    const closeRestockModal = () => {
        if (!purchasePanel) return;

        purchasePanel.classList.remove('active', 'restock-modal-panel');
        document.body.classList.remove('restock-modal-open');
        resetPurchaseForm();
    };

    const openRestockModal = async (product = null) => {
        if (!purchasePanel) return;

        resetPurchaseForm();
        purchasePanel.classList.add('active', 'restock-modal-panel');
        document.body.classList.add('restock-modal-open');

        if (product) selectPurchaseProduct(product);
        await loadPurchaseProducts();

        if (product) {
            const selectedProduct = purchaseItemsCache.find((item) => String(item.id) === String(product.id)) || product;
            selectPurchaseProduct(selectedProduct);
        }

        purchaseQuantityReceivedInput?.focus();
    };

    const setStockAdjustmentFeedback = (message = '', type = '') => {
        if (!stockAdjustmentFeedback) return;
        stockAdjustmentFeedback.textContent = message;
        stockAdjustmentFeedback.className = 'form-feedback';
        if (type) stockAdjustmentFeedback.classList.add(type);
    };

    const syncStockAdjustmentType = () => {
        const isStockOut = stockAdjustmentType?.value === 'out';
        if (stockAdjustmentWarning) stockAdjustmentWarning.hidden = !isStockOut;
        if (stockAdjustmentReason) {
            stockAdjustmentReason.placeholder = isStockOut
                ? 'Example: Damaged item removed'
                : 'Example: Initial stock count';
        }
        if (saveStockAdjustmentBtn) {
            setIconButtonLabel(
                saveStockAdjustmentBtn,
                isStockOut ? 'Remove stock' : 'Add stock',
                isStockOut ? 'icon-download' : 'icon-upload'
            );
        }

        if (stockAdjustmentQuantity) {
            const currentStock = Number(selectedStockAdjustmentProduct?.stock || 0);
            stockAdjustmentQuantity.max = isStockOut ? String(Math.max(0, currentStock)) : '9999999999.99';
        }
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
        if (stockAdjustmentProductSummary) {
            const unit = product.selling_unit || 'unit';
            stockAdjustmentProductSummary.textContent = `${product.name || 'Product'} · Current quantity: ${formatQuantity(product.stock)} ${unit}`;
        }
        setStockAdjustmentFeedback();
        syncStockAdjustmentType();
        stockAdjustmentModal.classList.add('active');
        stockAdjustmentModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('stock-adjustment-modal-open');
        window.setTimeout(() => stockAdjustmentType?.focus(), 80);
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

        if (wholesalePriceUnitLabel) {
            wholesalePriceUnitLabel.textContent = purchaseUnit;
        }

        const initialPurchaseQuantity = numberValue(initialStockPurchaseUnitsInput);
        const openingStock = initialPurchaseQuantity * (unitsPerPurchase || 1);

        if (initialStockUnitLabel) {
            initialStockUnitLabel.textContent = `(${purchaseUnit})`;
        }

        if (initialStockPreview) {
            initialStockPreview.textContent = `Opening stock: ${formatQuantity(openingStock)} ${sellingUnit}`;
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
        if (productImportModal) {
            productImportModal.classList.remove('active');
            productImportModal.setAttribute('aria-hidden', 'true');
        }
        if (editItemModal) editItemModal.classList.remove('active');
        if (productDetailsModal) {
            productDetailsModal.classList.remove('active');
            productDetailsModal.setAttribute('aria-hidden', 'true');
        }
        if (cashierAccountModal) cashierAccountModal.classList.remove('active');
        if (supplierModal) supplierModal.classList.remove('active');
        if (supplierDetailsModal) supplierDetailsModal.classList.remove('active');
        if (bulkRestockModal) bulkRestockModal.classList.remove('active');
        if (stockAdjustmentModal) {
            stockAdjustmentModal.classList.remove('active');
            stockAdjustmentModal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('stock-adjustment-modal-open');
        }
        [purchaseOrderModal, purchaseOrderDetailsModal, cancelPurchaseOrderDialog, stockReceivingModal, stockReceiptDetailsModal]
            .forEach((modal) => {
                modal?.classList.remove('active');
                modal?.setAttribute('aria-hidden', 'true');
            });
        document.body.classList.remove('procurement-modal-open');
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
        if (initialStockPurchaseUnitsInput) initialStockPurchaseUnitsInput.value = '0';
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
        if (editWholesalePriceInput) editWholesalePriceInput.value = Number(product.wholesale_price || 0) > 0 ? Number(product.wholesale_price).toFixed(2) : '';
        if (editWholesalePriceUnitLabel) editWholesalePriceUnitLabel.textContent = `(Optional, per ${product.purchase_unit || 'Purchase Unit'})`;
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

        purchaseOrdersPanel?.classList.remove('active');
        stockReceivingPanel?.classList.remove('active');

        if (purchasePanel) {
            purchasePanel.classList.remove('active');
        }

        if (salesReportsPanel) {
            salesReportsPanel.classList.remove('active');
        }

        if (wholesaleReportsPanel) {
            wholesaleReportsPanel.classList.remove('active');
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

    const closeProductDetails = () => {
        if (productDetailsModal) {
            productDetailsModal.classList.remove('active');
            productDetailsModal.setAttribute('aria-hidden', 'true');
        }
    };

    const openProductDetails = (product) => {
        if (!productDetailsModal || !productDetailsBody || !product) return;

        const status = product.status || (product.is_archived ? 'archived' : (product.is_active ? 'active' : 'inactive'));
        const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
        const sellingUnit = String(product.selling_unit || 'unit');
        const purchaseUnit = String(product.purchase_unit || 'unit');
        const wholesalePrice = Number(product.wholesale_price || 0) > 0 ? formatMoney(product.wholesale_price) : '—';
        const barcode = String(product.barcode || '').trim() || '—';
        const supplier = String(product.supplier || '').trim() || '—';
        const archivedMarkup = product.archived_at
            ? `<div><dt>Archived</dt><dd>${escapeHtml(formatDateTime(product.archived_at))}</dd></div>`
            : '';

        if (productDetailsName) productDetailsName.textContent = product.name || 'Product';
        if (productDetailsCode) productDetailsCode.textContent = product.product_code || 'No product code';
        productDetailsBody.innerHTML = `
            <div class="product-details-summary">
                <div><span>Available Stock</span><strong>${formatQuantity(product.stock)} ${escapeHtml(sellingUnit)}</strong></div>
                <span class="product-lifecycle-badge ${escapeHtml(status)}">${escapeHtml(statusLabel)}</span>
            </div>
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
                    <h3>Pricing and Units</h3>
                    <dl>
                        <div><dt>Selling Price</dt><dd>${formatMoney(product.price)} / ${escapeHtml(sellingUnit)}</dd></div>
                        <div><dt>Wholesale Price</dt><dd>${wholesalePrice}${wholesalePrice === '—' ? '' : ` / ${escapeHtml(purchaseUnit)}`}</dd></div>
                        <div><dt>Purchase Cost</dt><dd>${formatMoney(product.cost_per_purchase_unit)} / ${escapeHtml(purchaseUnit)}</dd></div>
                        <div><dt>Unit Conversion</dt><dd>1 ${escapeHtml(purchaseUnit)} = ${formatQuantity(product.units_per_purchase)} ${escapeHtml(sellingUnit)}</dd></div>
                        <div><dt>Target Stock</dt><dd>${formatQuantity(product.target_stock)} ${escapeHtml(sellingUnit)}</dd></div>
                    </dl>
                </section>
            </div>
        `;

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

    const escapeHtml = (value) => {
        return String(value ?? '').replace(/[&<>"']/g, (character) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;',
        }[character]));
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
        if (productImportDropTitle) productImportDropTitle.textContent = 'Choose a CSV file or drop it here';
        if (productImportFileName) productImportFileName.textContent = 'No file selected';
        if (productImportProgress) productImportProgress.hidden = true;
        if (productImportResults) productImportResults.hidden = true;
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
                return `
                    <tr class="${errors.length > 0 ? 'import-row-invalid' : ''}">
                        <td>${escapeHtml(row.row_number)}</td>
                        <td>${escapeHtml(row.name || '—')}</td>
                        <td>${escapeHtml(row.category || '—')}</td>
                        <td>${escapeHtml(row.supplier || '—')}</td>
                        <td>${escapeHtml(formatQuantity(openingStock))} ${escapeHtml(row.selling_unit || '')}</td>
                        <td>${status}</td>
                    </tr>`;
            }).join('');
        }

        if (productImportResults) productImportResults.hidden = false;
        productImportCanCommit = Boolean(result.valid) && rows.length > 0;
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
        if (productImportFileName) productImportFileName.textContent = file.name;
        if (productImportDropTitle) productImportDropTitle.textContent = 'Selected CSV file';
        if (productImportResults) productImportResults.hidden = true;
        if (productImportProgress) productImportProgress.hidden = false;
        if (confirmProductImport) confirmProductImport.disabled = true;
        setProductImportFeedback();

        const formData = new FormData();
        formData.append('file', file, file.name);
        try {
            const response = await fetch('api/items/import_preview.php', { method: 'POST', body: formData });
            const result = await response.json();
            if (requestVersion !== productImportRequestVersion) return;
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to validate the CSV file.');
            renderProductImportResult(result);
        } catch (error) {
            if (requestVersion !== productImportRequestVersion) return;
            selectedProductImportFile = null;
            setProductImportFeedback(error.message || 'Unable to validate the CSV file.', 'error');
        } finally {
            if (requestVersion === productImportRequestVersion && productImportProgress) productImportProgress.hidden = true;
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

    const renderInventoryOptions = (type = activeInventoryOptionsTab, { preserveLimit = false } = {}) => {
        const tableBody = getInventoryOptionTableBody(type);
        if (!tableBody) return;
        if (!preserveLimit) tableBody.closest('.inventory-options-table-wrap')?.scrollTo({ top: 0 });
        const rows = inventoryOptionsCache[type] || [];
        const query = (getInventoryOptionSearch(type)?.value || '').trim().toLowerCase();
        const filtered = rows.filter((row) => row.name.toLowerCase().includes(query));
        const batch = lazyTableSlice(`inventory-${type}`, filtered, preserveLimit);
        inventoryOptionsTabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.inventoryOptionsTab === type));

        const label = inventoryOptionLabel(type);
        const addLabel = openInventoryOptionModalButtons[type]?.querySelector('span');
        if (addLabel) addLabel.textContent = `Add ${label}`;

        if (!filtered.length) {
            tableBody.innerHTML = `<tr><td colspan="3" class="products-table-empty">No ${escapeHtml(inventoryOptionPlural(type))} found.</td></tr>`;
            return;
        }

        tableBody.innerHTML = batch.visibleRows.map((row) => `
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
        `).join('') + (batch.hasMore ? lazyTableLoaderRow(3) : '');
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
        if (adminExpenseModal) adminExpenseModal.classList.remove('active');
        if (expenseVoidModal) expenseVoidModal.classList.remove('active');
        pendingVoidExpense = null;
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
        if (clearAdminNotifications) clearAdminNotifications.disabled = adminNotifications.length <= 0;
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
        const adminRoleOption = cashierRoleInput?.querySelector('option[value="admin"]');
        if (adminRoleOption) {
            adminRoleOption.hidden = false;
            adminRoleOption.disabled = false;
        }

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

    const renderSuppliers = ({ preserveLimit = false } = {}) => {
        if (!suppliersTableBody) return;
        if (!preserveLimit) suppliersTableWrap?.scrollTo({ top: 0 });
        const suppliers = filteredSuppliers();
        const batch = lazyTableSlice('suppliers', suppliers, preserveLimit);
        closeSupplierActionMenus();

        if (!suppliers.length) {
            suppliersTableBody.innerHTML = '<tr><td colspan="6" class="products-table-empty">No suppliers found.</td></tr>';
        } else {
            suppliersTableBody.innerHTML = batch.visibleRows.map((supplier) => `
                <tr data-supplier-row="${supplier.id}">
                    <td><button type="button" class="supplier-name-link" data-view-supplier="${supplier.id}" title="${escapeHtml(supplier.name || '-')}">${escapeHtml(supplier.name || '-')}</button></td>
                    <td>${truncateText(supplier.contact_person)}</td>
                    <td>${truncateText(supplier.contact_number)}</td>
                    <td>${truncateText(supplier.email)}</td>
                    <td><button type="button" class="supplier-products-cell" data-view-supplier="${supplier.id}" title="${escapeHtml(supplier.products || 'No linked products')}" aria-label="View ${Number(supplier.product_count || 0)} linked products">${Number(supplier.product_count || 0)}</button></td>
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
            `).join('') + (batch.hasMore ? lazyTableLoaderRow(6) : '');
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

        const lowStockThreshold = Number(getAdminSettings().lowStockThreshold || 30);
        if (percentage <= lowStockThreshold) {
            return { key: 'low-stock', label: 'Low Stock', percentage };
        }

        return { key: 'normal', label: 'Normal', percentage };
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

    const renderDashboardTopProducts = (rankings = []) => {
        if (!dashboardRankingTableBody || !dashboardRankingTableWrap || !dashboardRankingState) return;

        if (!rankings.length) {
            dashboardRankingTableBody.innerHTML = '';
            dashboardRankingTableWrap.hidden = true;
            dashboardRankingState.hidden = false;
            dashboardRankingState.className = 'dashboard-ranking-state empty';
            dashboardRankingState.textContent = 'No net product sales found for this period.';
            return;
        }

        dashboardRankingTableBody.innerHTML = rankings.map((item) => {
            const rank = Number(item.rank || 0);
            const rankClass = rank <= 3 ? ` top-${rank}` : '';
            const unit = String(item.selling_unit || '').trim();
            return `
                <tr>
                    <td><span class="dashboard-ranking-number${rankClass}">${rank}</span></td>
                    <td>
                        <strong class="dashboard-ranking-product" title="${escapeHtml(item.product_name || '-')}">${escapeHtml(item.product_name || '-')}</strong>
                        <small>${escapeHtml(item.product_code || '')}</small>
                    </td>
                    <td>${formatQuantity(item.net_quantity)}${unit ? ` ${escapeHtml(unit)}` : ''}</td>
                    <td>${formatMoney(item.net_sales)}</td>
                    <td class="dashboard-ranking-profit ${Number(item.gross_profit || 0) < 0 ? 'negative' : ''}">${formatMoney(item.gross_profit)}</td>
                </tr>
            `;
        }).join('');
        dashboardRankingState.hidden = true;
        dashboardRankingTableWrap.hidden = false;
    };

    const loadDashboardTopProducts = async () => {
        if (!dashboardTopRankingPanel) return;

        const requestId = ++dashboardTopProductsRequestId;
        const params = new URLSearchParams({
            period: dashboardRankingPeriod?.value || '30_days',
            mode: dashboardRankingMode?.value || 'all',
        });

        dashboardTopRankingPanel.setAttribute('aria-busy', 'true');
        if (dashboardRankingState) {
            dashboardRankingState.hidden = false;
            dashboardRankingState.className = 'dashboard-ranking-state loading';
            dashboardRankingState.innerHTML = '<span class="table-loading-spinner" aria-hidden="true"></span><span>Loading product rankings...</span>';
        }
        if (dashboardRankingTableWrap) dashboardRankingTableWrap.hidden = true;

        try {
            const response = await fetch(`api/dashboard/top_products.php?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();
            if (requestId !== dashboardTopProductsRequestId) return;
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load product rankings.');
            }
            renderDashboardTopProducts(Array.isArray(result.rankings) ? result.rankings : []);
        } catch (error) {
            if (requestId !== dashboardTopProductsRequestId) return;
            if (dashboardRankingTableBody) dashboardRankingTableBody.innerHTML = '';
            if (dashboardRankingTableWrap) dashboardRankingTableWrap.hidden = true;
            if (dashboardRankingState) {
                dashboardRankingState.hidden = false;
                dashboardRankingState.className = 'dashboard-ranking-state error';
                dashboardRankingState.textContent = error.message || 'Product rankings are temporarily unavailable.';
            }
        } finally {
            if (requestId === dashboardTopProductsRequestId) {
                dashboardTopRankingPanel.setAttribute('aria-busy', 'false');
            }
        }
    };

    dashboardRankingPeriod?.addEventListener('change', loadDashboardTopProducts);
    dashboardRankingMode?.addEventListener('change', loadDashboardTopProducts);

    const setForecastSummaryDefaults = () => {
        if (forecastTotalSales) forecastTotalSales.textContent = formatMoney(0);
        if (forecastDailyAverage) forecastDailyAverage.textContent = formatMoney(0);
        if (forecastTrend) {
            forecastTrend.textContent = '—';
            forecastTrend.className = '';
        }
        if (forecastModelFit) forecastModelFit.textContent = '—';
    };

    const showForecastState = (message, type = 'loading') => {
        if (!forecastState) return;
        forecastState.hidden = false;
        forecastState.className = `forecast-state ${type}`;
        forecastState.innerHTML = type === 'loading'
            ? `<span class="table-loading-spinner" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`
            : `<span>${escapeHtml(message)}</span>`;
        if (forecastSummaryGrid) forecastSummaryGrid.hidden = true;
        if (forecastChartWrap) forecastChartWrap.hidden = true;
        if (forecastModelNote) forecastModelNote.hidden = true;
    };

    const renderDashboardForecastChart = (history = [], forecast = []) => {
        if (!dashboardForecastChart || !forecastChartWrap) return;
        const actualRows = history.map((row) => ({
            ...row,
            kind: 'actual',
            plotAmount: Number(row.adjusted_amount ?? row.amount ?? 0),
        }));
        const forecastRows = forecast.map((row) => ({ ...row, kind: 'forecast', plotAmount: Number(row.amount || 0) }));
        const rows = [...actualRows, ...forecastRows];
        if (!actualRows.length || !forecastRows.length || rows.length < 2) return;

        const width = 920;
        const height = 300;
        const padding = { top: 38, right: 34, bottom: 48, left: 78 };
        const innerWidth = width - padding.left - padding.right;
        const innerHeight = height - padding.top - padding.bottom;
        const maxValue = Math.max(1, ...rows.map((row) => row.plotAmount));
        const xStep = innerWidth / (rows.length - 1);
        const pointX = (index) => padding.left + (index * xStep);
        const pointY = (value) => padding.top + innerHeight - ((Math.max(0, Number(value || 0)) / maxValue) * innerHeight);
        const actualPoints = actualRows.map((row, index) => `${pointX(index)},${pointY(row.plotAmount)}`).join(' ');
        const forecastStartIndex = actualRows.length;
        const forecastPoints = forecastRows.map((row, index) => `${pointX(forecastStartIndex + index)},${pointY(row.plotAmount)}`).join(' ');
        const dividerX = (pointX(actualRows.length - 1) + pointX(forecastStartIndex)) / 2;

        const grid = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = padding.top + (innerHeight * ratio);
            return `<line class="forecast-chart-grid" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line><text class="forecast-chart-axis" x="${padding.left - 12}" y="${y + 4}" text-anchor="end">${escapeHtml(formatMoney(maxValue * (1 - ratio)).replace('.00', ''))}</text>`;
        }).join('');

        const labelIndexes = new Set([
            0,
            Math.max(0, actualRows.length - 1),
            forecastStartIndex,
            forecastStartIndex + 6,
            forecastStartIndex + 13,
            forecastStartIndex + 20,
            rows.length - 1,
        ].filter((index) => index >= 0 && index < rows.length));
        const labels = [...labelIndexes].sort((a, b) => a - b).map((index) => `
            <text class="forecast-chart-axis" x="${pointX(index)}" y="${height - 15}" text-anchor="middle">${escapeHtml(shortChartDate(rows[index].date))}</text>
        `).join('');

        const hitWidth = Math.max(12, xStep);
        const hoverPoints = rows.map((row, index) => {
            const capped = row.kind === 'actual' && Boolean(row.was_capped);
            return `
                <g class="forecast-hover-point ${row.kind}" data-kind="${row.kind}" data-date="${escapeHtml(fullChartDate(row.date))}" data-amount="${escapeHtml(formatMoney(row.amount))}" data-adjusted="${escapeHtml(formatMoney(row.plotAmount))}" data-capped="${capped ? '1' : '0'}">
                    <line x1="${pointX(index)}" y1="${padding.top}" x2="${pointX(index)}" y2="${padding.top + innerHeight}"></line>
                    <circle cx="${pointX(index)}" cy="${pointY(row.plotAmount)}" r="4"></circle>
                    <rect x="${pointX(index) - (hitWidth / 2)}" y="${padding.top}" width="${hitWidth}" height="${innerHeight}" fill="transparent"></rect>
                </g>
            `;
        }).join('');

        dashboardForecastChart.innerHTML = `
            ${grid}
            ${labels}
            <line class="forecast-divider" x1="${dividerX}" y1="${padding.top}" x2="${dividerX}" y2="${padding.top + innerHeight}"></line>
            <text class="forecast-divider-label" x="${dividerX + 8}" y="${padding.top + 12}">Forecast</text>
            <polyline class="forecast-chart-line forecast-actual-line" points="${actualPoints}"></polyline>
            <polyline class="forecast-chart-line forecast-predicted-line" points="${forecastPoints}"></polyline>
            ${hoverPoints}
            <g class="forecast-chart-legend"><line x1="${width - 225}" y1="20" x2="${width - 201}" y2="20" class="forecast-actual-line"></line><text x="${width - 193}" y="24">Recent training</text><line x1="${width - 91}" y1="20" x2="${width - 67}" y2="20" class="forecast-predicted-line"></line><text x="${width - 59}" y="24">Prediction</text></g>
        `;
        forecastChartWrap.hidden = false;
    };

    const attachForecastChartHover = () => {
        if (!dashboardForecastChart || !forecastChartTooltip || !forecastChartWrap) return;
        const hide = () => {
            forecastChartTooltip.hidden = true;
            forecastChartTooltip.classList.remove('active');
        };
        dashboardForecastChart.querySelectorAll('.forecast-hover-point').forEach((point) => {
            point.addEventListener('mouseenter', () => {
                const isPrediction = point.dataset.kind === 'forecast';
                const cappedCopy = point.dataset.capped === '1'
                    ? `<span>Model value: ${point.dataset.adjusted} (capped)</span>`
                    : '';
                forecastChartTooltip.innerHTML = `<strong>${point.dataset.date || '—'}</strong><span>${isPrediction ? 'Predicted' : 'Actual'}: ${point.dataset.amount || formatMoney(0)}</span>${cappedCopy}`;
                forecastChartTooltip.hidden = false;
                forecastChartTooltip.classList.add('active');
            });
            point.addEventListener('mousemove', (event) => {
                const rect = forecastChartWrap.getBoundingClientRect();
                forecastChartTooltip.style.left = `${Math.min(rect.width - 190, Math.max(8, event.clientX - rect.left + 12))}px`;
                forecastChartTooltip.style.top = `${Math.max(8, event.clientY - rect.top - 24)}px`;
            });
            point.addEventListener('mouseleave', hide);
        });
        forecastChartWrap.addEventListener('pointerleave', hide);
    };

    const loadDashboardSalesForecast = async () => {
        if (!dashboardSalesForecastPanel) return;
        dashboardSalesForecastPanel.setAttribute('aria-busy', 'true');
        setForecastSummaryDefaults();
        showForecastState('Calculating sales prediction...', 'loading');
        try {
            const response = await fetch('api/dashboard/sales_forecast.php', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load sales prediction.');

            if (result.status !== 'ready') {
                const message = `Not enough sales history. Need at least ${Number(result.minimum_calendar_days || 14)} calendar days and ${Number(result.minimum_active_days || 7)} selling days; currently ${Number(result.training_days || 0)} and ${Number(result.active_sales_days || 0)}.`;
                showForecastState(message, 'insufficient');
                return;
            }

            if (forecastTotalSales) forecastTotalSales.textContent = formatMoney(result.predicted_total);
            if (forecastDailyAverage) forecastDailyAverage.textContent = formatMoney(result.average_per_day);
            if (forecastTrend) {
                const trend = String(result.trend || 'stable');
                forecastTrend.textContent = trend.charAt(0).toUpperCase() + trend.slice(1);
                forecastTrend.className = `forecast-trend-${trend}`;
            }
            if (forecastModelFit) forecastModelFit.textContent = `${(Number(result.r_squared || 0) * 100).toFixed(1)}%`;
            if (forecastSummaryGrid) forecastSummaryGrid.hidden = false;
            if (forecastState) forecastState.hidden = true;
            renderDashboardForecastChart(Array.isArray(result.history) ? result.history : [], Array.isArray(result.forecast) ? result.forecast : []);
            attachForecastChartHover();
            if (forecastModelNote) {
                const capCopy = Number(result.capped_outliers || 0) > 0
                    ? `${Number(result.capped_outliers)} extreme sales day(s) capped at ${formatMoney(result.outlier_cap)} for model training.`
                    : 'No extreme sales days required capping.';
                forecastModelNote.textContent = `Based on ${Number(result.training_days || 0)} calendar days and ${Number(result.active_sales_days || 0)} selling days. ${capCopy}`;
                forecastModelNote.hidden = false;
            }
        } catch (error) {
            showForecastState(error.message || 'Sales prediction is temporarily unavailable.', 'error');
        } finally {
            dashboardSalesForecastPanel.setAttribute('aria-busy', 'false');
        }
    };

    const loadDashboard = async () => {
        if (!dashboardPanel) return;

        renderDashboardStockAlerts();
        loadDashboardTopProducts();
        loadDashboardSalesForecast();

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
            const trendParams = new URLSearchParams({ start_date: lastSevenDays[0], end_date: today, all: '1' });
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

            return (!searchValue || searchableText.includes(searchValue))
                && (!categoryValue || product.category === categoryValue)
                && (statusValue === 'all' || product.status === statusValue);
        });
    };

    const closeProductActionMenus = () => {
        document.querySelectorAll('.product-action-menu.active, .product-status-menu.active').forEach((menu) => {
            menu.classList.remove('active');
            menu.classList.remove('opens-up');
        });
        document.querySelectorAll('[data-product-status-menu][aria-expanded="true"]').forEach((button) => {
            button.setAttribute('aria-expanded', 'false');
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

    const renderProducts = ({ preserveLimit = false } = {}) => {
        if (!productsTableBody) return;
        if (!preserveLimit) productsTableWrap?.scrollTo({ top: 0 });

        const products = filteredProducts();
        const batch = lazyTableSlice('products', products, preserveLimit);
        const visibleProducts = batch.visibleRows;
        closeProductActionMenus();

        if (!visibleProducts.length) {
            productsTableBody.innerHTML = '<tr><td colspan="7" class="products-table-empty">No products found.</td></tr>';
        } else {
            productsTableBody.innerHTML = visibleProducts.map((product) => {
                const status = product.status || (product.is_archived ? 'archived' : (product.is_active ? 'active' : 'inactive'));
                const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
                const actionButtons = status === 'archived'
                    ? `<button type="button" data-product-action="restore" data-product-id="${product.id}">Unarchive</button><button type="button" data-product-action="delete" data-product-id="${product.id}">Delete</button>`
                    : status === 'inactive'
                        ? `<button type="button" data-product-action="edit" data-product-id="${product.id}">Edit</button><button type="button" data-product-action="archive" data-product-id="${product.id}">Archive</button><button type="button" data-product-action="delete" data-product-id="${product.id}">Delete</button>`
                        : `<button type="button" data-product-action="edit" data-product-id="${product.id}">Edit</button><button type="button" data-product-action="delete" data-product-id="${product.id}">Delete</button>`;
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
                    <tr class="product-row-${status}" data-product-row="${product.id}" tabindex="0" aria-label="View details for ${escapeHtml(product.name || 'product')}">
                        <td>${truncateText(product.product_code)}</td>
                        <td>
                            <span class="product-item-copy">
                                <strong class="product-name-cell" title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong>
                            </span>
                        </td>
                        <td>${truncateText(product.category)}</td>
                        <td>${truncateText(product.supplier)}</td>
                        <td class="product-price-cell">${formatMoney(product.price)}</td>
                        <td class="product-status-cell">${statusControl}</td>
                        <td class="products-actions-cell">
                            <button type="button" class="product-table-action product-menu-btn" data-product-menu="${product.id}" aria-label="Product actions" title="Product actions">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <circle cx="5" cy="12" r="1.8"></circle>
                                    <circle cx="12" cy="12" r="1.8"></circle>
                                    <circle cx="19" cy="12" r="1.8"></circle>
                                </svg>
                            </button>
                            <div class="product-action-menu" data-product-menu-panel="${product.id}">
                                ${actionButtons}
                            </div>
                        </td>
                    </tr>
                `;
            }).join('') + (batch.hasMore ? lazyTableLoaderRow(7) : '');
        }

        if (productsStatus) {
            productsStatus.textContent = products.length
                ? `${products.length} item(s) loaded.`
                : 'No products found.';
            productsStatus.className = 'products-status';
        }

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
            .filter((product) => product.is_active && !product.is_archived)
            .map((product) => ({ product, status: productStockStatus(product) }));

        if (!preserveLimit) criticalVisibleLimit = stockBatchSize;

        if (normalStockCount) {
            normalStockCount.textContent = String(countedProducts.filter((row) => row.status.key === 'normal').length);
        }

        if (criticalOutCount) {
            criticalOutCount.textContent = String(countedProducts.filter((row) => row.status.key === 'out-of-stock').length);
        }

        if (lowStockCount) {
            lowStockCount.textContent = String(countedProducts.filter((row) => row.status.key === 'low-stock').length);
        }

        const visibleProducts = filtered.slice(0, criticalVisibleLimit);

        if (!filtered.length) {
            criticalTableBody.innerHTML = '<tr><td colspan="5" class="products-table-empty">No stock records found.</td></tr>';
        } else {
            criticalTableBody.innerHTML = visibleProducts.map((product) => {
                const status = productStockStatus(product);
                const stock = Number(product.stock || 0);

                return `
                    <tr class="${product.is_active ? '' : 'stock-row-inactive'}">
                        <td>
                            <span class="stock-product-name-line">
                                <strong class="product-name-cell" title="${escapeHtml(product.name || '-')}">${escapeHtml(product.name || '-')}</strong>
                                ${product.is_active ? '' : '<span class="stock-product-inactive-label">Inactive</span>'}
                            </span>
                        </td>
                        <td>${truncateText(product.category)}</td>
                        <td>${formatQuantity(stock)} ${escapeHtml(product.selling_unit || '')}</td>
                        <td><span class="stock-status-label ${status.key}">${status.label}</span></td>
                        <td>
                            <button type="button" class="stock-restock-btn stock-adjustment-btn" data-adjust-stock-product-id="${product.id}" aria-label="Adjust stock for ${escapeHtml(product.name || 'product')}" title="Adjust stock">
                                <svg aria-hidden="true"><use href="#icon-activity"></use></svg>
                                <span>Adjust Stock</span>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('') + (visibleProducts.length < filtered.length
                ? '<tr class="table-lazy-load-row"><td colspan="5"><span class="table-loading-spinner" aria-hidden="true"></span><span>Scroll to load more</span></td></tr>'
                : '');
        }

    };

    const renderSalesReport = ({ showLoader = false } = {}) => {
        if (!salesReportTableBody) return;

        const visibleRows = salesReportRows;

        if (!visibleRows.length) {
            salesReportTableBody.innerHTML = '<tr><td colspan="8" class="products-table-empty">No sales found.</td></tr>';
        } else {
            salesReportTableBody.innerHTML = visibleRows.map((sale) => `
                <tr>
                    <td>${escapeHtml(formatDateTime(sale.sold_at))}</td>
                    <td>${truncateText(sale.receipt_no)}</td>
                    <td>${truncateText(sale.cashier_name, 'Cashier')}</td>
                    <td>${formatQuantity(sale.quantity_sold)} item(s)</td>
                    <td>${formatMoney(sale.subtotal_amount)}</td>
                    <td>${formatMoney(sale.discount_amount)}</td>
                    <td>${formatMoney(sale.total_amount)}</td>
                    <td>${formatMoney(sale.gross_profit)}</td>
                </tr>
            `).join('') + (showLoader ? lazyTableLoaderRow(8) : '');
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

    const loadSalesReport = async ({ append = false } = {}) => {
        if (!salesReportTableBody || salesReportLoading) return;
        if (append && salesReportPage >= salesReportTotalPages) return;
        if (!append) salesReportTableWrap?.scrollTo({ top: 0 });

        if (!salesReportStartDate?.value || !salesReportEndDate?.value) {
            applySalesReportRange('today', false);
        }

        const today = todayInputValue();

        if (salesReportStatus && !append) {
            salesReportStatus.textContent = 'Loading sales report...';
            salesReportStatus.className = 'products-status';
        }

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

        try {
            const response = await fetch(`api/reports/sales.php?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();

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
                salesReportStatus.textContent = Number(result.pagination?.total_records || 0)
                    ? `${Number(result.pagination.total_records)} sale transaction(s) found.`
                    : 'No sales found.';
            }
        } catch (error) {
            if (!append) {
                salesReportRows = [];
                renderSalesReportSummary();
                renderSalesReportPrintArea();
            }
            renderSalesReport();

            if (salesReportStatus) {
                salesReportStatus.textContent = error.message || 'Failed to load sales report.';
                salesReportStatus.classList.add('error');
            }
        } finally {
            salesReportLoading = false;
        }
    };

    const renderSalesReportPrintArea = (summary = {}) => {
        if (!salesReportPrintArea) return;

        const startDate = salesReportStartDate?.value || todayInputValue();
        const endDate = salesReportEndDate?.value || startDate;

        salesReportPrintArea.innerHTML = `
            <div class="sales-report-print-header">
                <div class="sales-report-print-brand">
                    <img src="assets/images/forgecast-admin-mark-transparent.png" alt="FORGECAST logo">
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

    const csvCell = (value) => {
        const text = String(value ?? '').replace(/\r?\n|\r/g, ' ').trim();
        return `"${text.replace(/"/g, '""')}"`;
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
            ['Date', 'Receipt', 'Cashier', 'Items Sold', 'Subtotal', 'Discount', 'Total Sales', 'Cost', 'Profit'],
            ...rows.map((sale) => [
                formatDateTime(sale.sold_at),
                sale.receipt_no,
                sale.cashier_name || 'Cashier',
                formatQuantity(sale.quantity_sold),
                formatMoney(sale.subtotal_amount),
                formatMoney(sale.discount_amount),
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

    const renderWholesaleReport = ({ showLoader = false } = {}) => {
        if (!wholesaleReportTableBody) return;

        if (!wholesaleReportRows.length) {
            wholesaleReportTableBody.innerHTML = '<tr><td colspan="7" class="products-table-empty">No wholesale sales found.</td></tr>';
            return;
        }

        wholesaleReportTableBody.innerHTML = wholesaleReportRows.map((sale) => `
            <tr>
                <td>${escapeHtml(formatDateTime(sale.sold_at))}</td>
                <td>${truncateText(sale.receipt_no)}</td>
                <td>${truncateText(sale.cashier_name, 'Cashier')}</td>
                <td>${formatQuantity(sale.quantity_sold)} item(s)</td>
                <td>${formatMoney(sale.subtotal_amount)}</td>
                <td>${formatMoney(sale.discount_amount)}</td>
                <td>${formatMoney(sale.total_amount)}</td>
            </tr>
        `).join('') + (showLoader ? lazyTableLoaderRow(7) : '');
    };

    const renderWholesaleReportSummary = (summary = {}) => {
        if (wholesaleReportTotalSales) wholesaleReportTotalSales.textContent = formatMoney(summary.total_sales);
        if (wholesaleReportTransactions) wholesaleReportTransactions.textContent = String(summary.total_transactions || 0);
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
        if (!wholesaleReportTableBody || wholesaleReportLoading) return;
        if (append && wholesaleReportPage >= wholesaleReportTotalPages) return;
        if (!append) wholesaleReportTableWrap?.scrollTo({ top: 0 });

        if (!wholesaleReportStartDate?.value || !wholesaleReportEndDate?.value) {
            applyWholesaleReportRange('today', false);
        }

        if (wholesaleReportStatus && !append) {
            wholesaleReportStatus.textContent = 'Loading wholesale report...';
            wholesaleReportStatus.className = 'products-status';
        }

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

        try {
            const response = await fetch(`api/reports/sales.php?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Failed to load wholesale report.');

            const nextRows = Array.isArray(result.sales) ? result.sales : [];
            wholesaleReportRows = append ? [...wholesaleReportRows, ...nextRows] : nextRows;
            wholesaleReportPage = Math.max(1, Number(result.pagination?.page || targetPage));
            wholesaleReportTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            renderWholesaleReportSummary(result.summary || {});
            renderWholesaleReport();
            renderWholesaleReportPrintArea(result.summary || {});

            if (wholesaleReportStatus) {
                wholesaleReportStatus.textContent = Number(result.pagination?.total_records || 0)
                    ? `${Number(result.pagination.total_records)} wholesale transaction(s) found.`
                    : 'No wholesale sales found.';
            }
        } catch (error) {
            if (!append) {
                wholesaleReportRows = [];
                renderWholesaleReportSummary();
                renderWholesaleReportPrintArea();
            }
            renderWholesaleReport();
            if (wholesaleReportStatus) {
                wholesaleReportStatus.textContent = error.message || 'Failed to load wholesale report.';
                wholesaleReportStatus.classList.add('error');
            }
        } finally {
            wholesaleReportLoading = false;
        }
    };

    const renderWholesaleReportPrintArea = (summary = {}) => {
        if (!wholesaleReportPrintArea) return;
        const startDate = wholesaleReportStartDate?.value || todayInputValue();
        const endDate = wholesaleReportEndDate?.value || startDate;

        wholesaleReportPrintArea.innerHTML = `
            <div class="sales-report-print-header">
                <div class="sales-report-print-brand"><img src="assets/images/forgecast-admin-mark-transparent.png" alt="FORGECAST logo"><div><strong>FORGECAST</strong><span>Wholesale Sales Report</span></div></div>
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
            showAdminToast('No wholesale report data to export.', 'error');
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
        const lines = [
            ['FORGECAST Wholesale Sales Report'],
            [`Period: ${startDate} to ${endDate}`],
            [],
            ['Total Wholesale Sales', summary.totalSales],
            ['Transactions', summary.transactions],
            ['Items Sold', summary.itemsSold],
            ['Gross Profit', summary.grossProfit],
            [],
            ['Date', 'Receipt', 'Cashier', 'Items Sold', 'Subtotal', 'Discount', 'Total Sales', 'Cost', 'Profit'],
            ...rows.map((sale) => [formatDateTime(sale.sold_at), sale.receipt_no, sale.cashier_name || 'Cashier', formatQuantity(sale.quantity_sold), formatMoney(sale.subtotal_amount), formatMoney(sale.discount_amount), formatMoney(sale.total_amount), formatMoney(sale.total_cost), formatMoney(sale.gross_profit)]),
        ];
        const csv = lines.map((row) => row.map(csvCell).join(',')).join('\r\n');
        const blob = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `FORGECAST_Wholesale_Report_${startDate}_to_${endDate}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    };

    const renderPurchaseReport = ({ showLoader = false } = {}) => {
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
            `).join('') + (showLoader ? lazyTableLoaderRow(7) : '');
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
                    <img src="assets/images/forgecast-admin-mark-transparent.png" alt="FORGECAST logo">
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

    const exportPurchaseReportToCsv = (rows = purchaseReportRows) => {
        if (!rows.length) {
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
            ...rows.map((purchase) => [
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

    const loadPurchaseReport = async ({ append = false } = {}) => {
        if (!purchaseReportTableBody || purchaseReportLoading) return;
        if (append && purchaseReportPage >= purchaseReportTotalPages) return;
        if (!append) purchaseReportTableWrap?.scrollTo({ top: 0 });

        if (!purchaseReportStartDate?.value || !purchaseReportEndDate?.value) {
            applyPurchaseReportRange('today', false);
        }

        const today = todayInputValue();

        if (purchaseReportStatus && !append) {
            purchaseReportStatus.textContent = 'Loading purchase report...';
            purchaseReportStatus.className = 'products-status';
        }

        const targetPage = append ? purchaseReportPage + 1 : 1;
        purchaseReportLoading = true;
        if (append) renderPurchaseReport({ showLoader: true });

        const params = new URLSearchParams({
            start_date: purchaseReportStartDate?.value || today,
            end_date: purchaseReportEndDate?.value || today,
            page: String(targetPage),
            limit: String(reportBatchSize),
        });

        try {
            const response = await fetch(`api/reports/purchases.php?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to load purchase report.');
            }

            const nextRows = Array.isArray(result.purchases) ? result.purchases : [];
            purchaseReportRows = append ? [...purchaseReportRows, ...nextRows] : nextRows;
            purchaseReportPage = Math.max(1, Number(result.pagination?.page || targetPage));
            purchaseReportTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            renderPurchaseReportSummary(result.summary || {});
            renderPurchaseReport();
            renderPurchaseReportPrintArea(result.summary || {});

            if (purchaseReportStatus) {
                purchaseReportStatus.textContent = Number(result.pagination?.total_records || 0)
                    ? `${Number(result.pagination.total_records)} purchase record(s) found.`
                    : 'No purchases found.';
            }
        } catch (error) {
            if (!append) {
                purchaseReportRows = [];
                renderPurchaseReportSummary();
                renderPurchaseReportPrintArea();
            }
            renderPurchaseReport();

            if (purchaseReportStatus) {
                purchaseReportStatus.textContent = error.message || 'Failed to load purchase report.';
                purchaseReportStatus.classList.add('error');
            }
        } finally {
            purchaseReportLoading = false;
        }
    };

    const renderReturnReport = ({ showLoader = false } = {}) => {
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
            `).join('') + (showLoader ? lazyTableLoaderRow(9) : '');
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
                    <img src="assets/images/forgecast-admin-mark-transparent.png" alt="FORGECAST logo">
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

    const exportReturnReportToCsv = (rows = returnReportRows) => {
        if (!rows.length) {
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
            ...rows.map((row) => [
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

    const loadReturnReport = async ({ append = false } = {}) => {
        if (!returnReportTableBody || returnReportLoading) return;
        if (append && returnReportPage >= returnReportTotalPages) return;
        if (!append) returnReportTableWrap?.scrollTo({ top: 0 });

        if (!returnReportStartDate?.value || !returnReportEndDate?.value) {
            applyReturnReportRange('today', false);
        }

        const today = todayInputValue();

        if (returnReportStatus && !append) {
            returnReportStatus.textContent = 'Loading return report...';
            returnReportStatus.className = 'products-status';
        }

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
            const response = await fetch(`api/reports/returns.php?${params.toString()}`, { cache: 'no-store' });
            const result = await response.json();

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
                returnReportStatus.textContent = Number(result.pagination?.total_records || 0)
                    ? `${Number(result.pagination.total_records)} returned item(s) found.`
                    : 'No returns found.';
            }
        } catch (error) {
            if (!append) {
                returnReportRows = [];
                renderReturnReportSummary();
                renderReturnReportPrintArea();
            }
            renderReturnReport();

            if (returnReportStatus) {
                returnReportStatus.textContent = error.message || 'Failed to load return report.';
                returnReportStatus.classList.add('error');
            }
        } finally {
            returnReportLoading = false;
        }
    };


    const loadProducts = async () => {
        if (!productsStatus) return;

        productsStatus.textContent = 'Loading products...';
        productsStatus.className = 'products-status';

        try {
            const response = await fetch('api/items/list.php?view=management', { cache: 'no-store' });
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
        }
    };

    const formatRole = (role) => {
        return String(role || '').replace(/^./, (character) => character.toUpperCase());
    };

    const isOwnAccount = (account) => (
        Boolean(account?.id && currentAdminUser?.id)
        && String(account.id) === String(currentAdminUser.id)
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

    adminProfileNameInput?.addEventListener('input', () => {
        const sanitizedName = sanitizeAccountName(adminProfileNameInput.value);
        if (adminProfileNameInput.value !== sanitizedName) adminProfileNameInput.value = sanitizedName;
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

    const renderAccounts = (accounts = filteredAccounts(), { preserveLimit = false } = {}) => {
        if (!accountsTableBody) return;
        if (!preserveLimit) accountsTableWrap?.scrollTo({ top: 0 });

        closeAccountActionMenus();
        if (!accounts.length) {
            const emptyMessages = {
                archived: 'No archived accounts found.',
            };
            const emptyMessage = emptyMessages[accountsCurrentView] || 'No accounts found.';
            accountsTableBody.innerHTML = `<tr class="accounts-empty-row"><td colspan="7" class="accounts-table-empty"><div>${emptyMessage}</div></td></tr>`;
            return;
        }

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
                    <button type="button" data-account-action="edit" data-account-id="${account.id}">Edit</button>
                ` : (isArchived ? `
                    <button type="button" data-account-action="restore" data-account-id="${account.id}">Unarchive</button>
                ` : (isDisabled ? `
                    <button type="button" data-account-action="archive" data-account-id="${account.id}">Archive</button>
                ` : `
                    <button type="button" data-account-action="edit" data-account-id="${account.id}">Edit</button>
                    ${account.email_verified ? '' : `<button type="button" data-account-action="resend-activation" data-account-id="${account.id}">Resend Activation</button>`}
                    <button type="button" data-account-action="reset-password" data-account-id="${account.id}">Reset Password</button>
                    <button type="button" data-account-action="archive" data-account-id="${account.id}">Archive</button>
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
                    <td><div class="account-email-cell"><span>${truncateText(account.email)}</span>${!account.email_verified && !isArchived ? '<small>Pending activation</small>' : ''}</div></td>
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
        }).join('') + (batch.hasMore ? lazyTableLoaderRow(7) : '');
    };

    const isStrongPassword = (password) => {
        return password.length >= 8
            && /[a-z]/.test(password)
            && /[A-Z]/.test(password)
            && /[0-9]/.test(password)
            && /[^A-Za-z0-9]/.test(password);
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
        if (expenseRecordedCount) expenseRecordedCount.textContent = String(summary.recorded_count || 0);
        if (expenseVoidedCount) expenseVoidedCount.textContent = String(summary.voided_count || 0);
        if (expenseAverageAmount) expenseAverageAmount.textContent = formatMoney(summary.average_expense || 0);
    };

    const renderExpenseRows = ({ showLoader = false, preserveScroll = false } = {}) => {
        if (!expenseTableBody) return;
        if (!expenseRows.length) {
            expenseTableBody.innerHTML = '<tr><td colspan="7" class="products-table-empty">No expense records found.</td></tr>';
        } else {
            expenseTableBody.innerHTML = expenseRows.map((expense) => {
                const isVoided = expense.status === 'voided';
                const statusDetails = isVoided && expense.deleted_at
                    ? ` title="Voided ${escapeHtml(formatDateTime(expense.deleted_at))}${expense.voided_by ? ` by ${escapeHtml(expense.voided_by)}` : ''}${expense.delete_reason ? ` — ${escapeHtml(expense.delete_reason)}` : ''}"`
                    : '';
                const detailCell = (value, className = '') => {
                    const text = String(value || '').trim();
                    return `<td class="expense-detail-cell${className ? ` ${className}` : ''}"${text ? ` title="${escapeHtml(text)}"` : ''}>${text ? escapeHtml(text) : '&mdash;'}</td>`;
                };
                return `
                <tr class="${isVoided ? 'expense-row-voided' : ''}">
                    <td>${escapeHtml(formatDate(expense.expense_date))}</td>
                    ${detailCell(expense.description, 'expense-description-cell')}
                    <td><span class="expense-category-label">${escapeHtml(expense.category)}</span></td>
                    ${detailCell(expense.payment_method)}
                    <td class="expense-amount-cell">${formatMoney(expense.amount)}</td>
                    <td><span class="expense-status-badge ${isVoided ? 'voided' : 'recorded'}"${statusDetails}>${isVoided ? 'Voided' : 'Recorded'}</span></td>
                    <td class="expense-action-cell">${isVoided
                        ? `<button type="button" class="expense-restore-btn" data-restore-expense="${expense.id}"><svg aria-hidden="true"><use href="#icon-restore-bold"></use></svg><span>Restore</span></button>`
                        : `<button type="button" class="expense-void-btn" data-void-expense="${expense.id}"><svg aria-hidden="true"><use href="#icon-circle-slash-bold"></use></svg><span>Void</span></button>`}</td>
                </tr>`;
            }).join('') + (showLoader ? lazyTableLoaderRow(7) : '');
        }
        const tableWrap = expenseTableBody.closest('.expense-table-wrap');
        if (tableWrap && !preserveScroll) tableWrap.scrollTop = 0;
    };

    const loadExpenses = async ({ append = false } = {}) => {
        if (!expenseTableBody || expenseLoading) return;
        if (append && expenseCurrentPage >= expenseTotalPages) return;
        const targetPage = append ? expenseCurrentPage + 1 : 1;
        expenseLoading = true;
        if (expenseStatus) {
            expenseStatus.textContent = append ? '' : 'Loading expenses...';
            expenseStatus.className = 'products-status';
        }
        if (append) renderExpenseRows({ showLoader: true, preserveScroll: true });
        try {
            const response = await fetch(`api/expenses/list.php?${expenseQuery(targetPage)}`, { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load expenses.');
            const nextRows = Array.isArray(result.expenses) ? result.expenses : [];
            expenseRows = append ? [...expenseRows, ...nextRows] : nextRows;
            expenseTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));
            expenseCurrentPage = Math.min(Math.max(1, Number(result.pagination?.page || targetPage)), expenseTotalPages);
            renderExpenseSummary(result.summary || {});
            renderExpenseRows({ preserveScroll: append });
            if (expenseStatus) expenseStatus.textContent = '';
        } catch (error) {
            if (!append) expenseRows = [];
            renderExpenseRows({ preserveScroll: append });
            if (expenseStatus) {
                expenseStatus.textContent = error.message || 'Unable to load expenses.';
                expenseStatus.className = 'products-status error';
            }
        } finally {
            expenseLoading = false;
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

    const closeExpenseVoidModal = () => {
        expenseVoidModal?.classList.remove('active');
        expenseVoidForm?.reset();
        pendingVoidExpense = null;
        if (expenseVoidFeedback) {
            expenseVoidFeedback.textContent = '';
            expenseVoidFeedback.className = 'form-feedback';
        }
    };

    const openExpenseVoidModal = (expense) => {
        if (!expense || expense.status === 'voided') return;
        pendingVoidExpense = expense;
        expenseVoidForm?.reset();
        if (expenseVoidSummary) {
            expenseVoidSummary.textContent = `${expense.description} · ${formatMoney(expense.amount)}`;
        }
        if (expenseVoidFeedback) {
            expenseVoidFeedback.textContent = '';
            expenseVoidFeedback.className = 'form-feedback';
        }
        expenseVoidModal?.classList.add('active');
        window.setTimeout(() => expenseVoidReason?.focus(), 0);
    };

    const closeExpenseRestoreModal = () => {
        expenseRestoreModal?.classList.remove('active');
        expenseRestoreForm?.reset();
        pendingRestoreExpense = null;
        if (expenseRestoreFeedback) {
            expenseRestoreFeedback.textContent = '';
            expenseRestoreFeedback.className = 'form-feedback';
        }
    };

    const openExpenseRestoreModal = (expense) => {
        if (!expense || expense.status !== 'voided') return;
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

    const setAccountStatus = async (account, action) => {
        if (!account) return false;

        if (isOwnAccount(account) && ['disable', 'archive', 'restore'].includes(action)) {
            showAdminToast('You cannot disable or archive your own account.', 'error');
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
            archive: ['Archive product?', `${productName} will be removed from Products and Stock until it is unarchived.`, 'Archive'],
            restore: ['Unarchive product?', `${productName} will return as Inactive for review before activation.`, 'Unarchive'],
            delete: ['Delete product?', `${productName} will be removed from product lists. Existing transaction history will stay safe.`, 'Delete'],
        }[action];
        if (actionCopy) {
            const confirmed = await showAccountConfirmDialog({
                title: actionCopy[0],
                message: actionCopy[1],
                confirmText: actionCopy[2],
                variant: isDelete ? 'danger' : 'default',
            });

            if (!confirmed) return;
        }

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

            if (!result.authenticated || result.user?.role !== 'admin') {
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
        initialStockPurchaseUnitsInput,
    ].forEach((input) => {
        if (!input) return;

        input.addEventListener('input', updateItemSummary);
        input.addEventListener('change', updateItemSummary);
    });

    updateItemSummary();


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
        const labels = { all: 'All Status', active: 'Active', archived: 'Archived' };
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

    criticalTableWrap?.addEventListener('scroll', () => {
        if (criticalLoadScheduled) return;
        const nearBottom = criticalTableWrap.scrollTop + criticalTableWrap.clientHeight
            >= criticalTableWrap.scrollHeight - 80;
        if (!nearBottom || criticalVisibleLimit >= criticalProducts().length) return;

        criticalLoadScheduled = true;
        window.requestAnimationFrame(() => {
            criticalVisibleLimit += stockBatchSize;
            renderCriticalStock({ preserveLimit: true });
            criticalLoadScheduled = false;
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
                payee: document.getElementById('adminExpensePayee')?.value.trim(),
                payment_method: document.getElementById('adminExpensePaymentMethod')?.value,
                reference_no: document.getElementById('adminExpenseReference')?.value.trim(),
                notes: document.getElementById('adminExpenseNotes')?.value.trim(),
            };
            const response = await fetch('api/expenses/create.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to record expense.');
            adminExpenseModal?.classList.remove('active');
            adminExpenseForm.reset();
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
    document.getElementById('openAdminExpenseModal')?.addEventListener('click', openAdminExpenseForm);
    document.getElementById('closeAdminExpenseModal')?.addEventListener('click', () => closeModals(true));
    document.getElementById('cancelAdminExpenseModal')?.addEventListener('click', () => closeModals(true));
    adminExpenseModal?.addEventListener('click', (event) => {
        if (event.target === adminExpenseModal) closeModals(true);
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

    expenseTableWrap?.addEventListener('scroll', () => {
        const nearBottom = expenseTableWrap.scrollTop + expenseTableWrap.clientHeight
            >= expenseTableWrap.scrollHeight - 80;
        if (nearBottom) void loadExpenses({ append: true });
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
            showAdminToast(result.message, 'success');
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
            showAdminToast(result.message, 'success');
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
                    positionProductActionMenu(menu);
                }
                return;
            }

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
                if (actionButton.disabled) return;
                const product = productsCache.find((item) => String(item.id) === String(actionButton.dataset.productId));
                closeProductActionMenus();

                if (actionButton.dataset.productAction === 'edit') {
                    openEditItemModal(product);
                    return;
                }

                if (['activate', 'deactivate', 'archive', 'restore', 'delete'].includes(actionButton.dataset.productAction)) {
                    await setProductStatus(product, actionButton.dataset.productAction);
                }
                return;
            }

            const row = event.target.closest('[data-product-row]');
            if (row) {
                const product = productsCache.find((item) => String(item.id) === String(row.dataset.productRow));
                closeProductActionMenus();
                if (product) openProductDetails(product);
            }
        });

        productsTableBody.addEventListener('keydown', (event) => {
            if (!['Enter', ' '].includes(event.key) || event.target.closest('button, a, input, select')) return;
            const row = event.target.closest('[data-product-row]');
            if (!row) return;
            event.preventDefault();
            const product = productsCache.find((item) => String(item.id) === String(row.dataset.productRow));
            if (product) openProductDetails(product);
        });
    }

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
                showAdminToast(error.message || 'Unable to prepare the sales report.', 'error');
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
                showAdminToast(error.message || 'Unable to export the sales report.', 'error');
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
                showAdminToast(error.message || 'Unable to prepare the wholesale report.', 'error');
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
                showAdminToast(error.message || 'Unable to export the wholesale report.', 'error');
            }
        });
    }

    if (printPurchaseReportBtn) {
        printPurchaseReportBtn.addEventListener('click', async () => {
            try {
                const result = await fetchCompleteReport('api/reports/purchases.php', {
                    start_date: purchaseReportStartDate?.value || todayInputValue(),
                    end_date: purchaseReportEndDate?.value || todayInputValue(),
                });
                const loadedRows = purchaseReportRows;
                purchaseReportRows = Array.isArray(result.purchases) ? result.purchases : [];
                renderPurchaseReportPrintArea(result.summary || {});
                printReportArea(purchaseReportPrintArea, 'FORGECAST Purchase Report');
                purchaseReportRows = loadedRows;
            } catch (error) {
                showAdminToast(error.message || 'Unable to prepare the purchase report.', 'error');
            }
        });
    }

    if (exportPurchaseReportBtn) {
        exportPurchaseReportBtn.addEventListener('click', async () => {
            try {
                const result = await fetchCompleteReport('api/reports/purchases.php', {
                    start_date: purchaseReportStartDate?.value || todayInputValue(),
                    end_date: purchaseReportEndDate?.value || todayInputValue(),
                });
                exportPurchaseReportToCsv(Array.isArray(result.purchases) ? result.purchases : []);
            } catch (error) {
                showAdminToast(error.message || 'Unable to export the purchase report.', 'error');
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
                showAdminToast(error.message || 'Unable to prepare the return report.', 'error');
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
                exportReturnReportToCsv(Array.isArray(result.returns) ? result.returns : []);
            } catch (error) {
                showAdminToast(error.message || 'Unable to export the return report.', 'error');
            }
        });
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
            && getAdminSettings().blockOverstock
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
            showAdminToast(result.message || 'Product stock adjusted successfully.', 'success');
        } catch (error) {
            setStockAdjustmentFeedback(error.message || 'Unable to adjust product stock.', 'error');
        } finally {
            saveStockAdjustmentBtn.disabled = false;
            if (selectedStockAdjustmentProduct) {
                const isStockOut = stockAdjustmentType?.value === 'out';
                setIconButtonLabel(
                    saveStockAdjustmentBtn,
                    isStockOut ? 'Remove stock' : 'Add stock',
                    isStockOut ? 'icon-download' : 'icon-upload'
                );
            }
        }
    });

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
        backupTableBody.innerHTML = '<tr class="table-lazy-load-row"><td colspan="5"><span class="table-loading-spinner" aria-hidden="true"></span><span>Loading backups...</span></td></tr>';
        try {
            const response = await fetch('api/backups/list.php', { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load backups.');
            backupRows = Array.isArray(result.backups) ? result.backups : [];
            renderBackupHistory();
        } catch (error) {
            backupRows = [];
            backupTableBody.innerHTML = '<tr><td colspan="5" class="products-table-empty">Unable to load backups.</td></tr>';
            showAdminToast(error.message || 'Unable to load backups.', 'error');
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

        await loadAdminSettings();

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

        if (tabName === 'backup') {
            await loadBackupHistory();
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
        maxDiscountPercent: 20,
        loginLimit: 5,
        cooldownMinutes: 2,
        sessionTimeout: 30,
    };

    let adminSettingsCache = { ...defaultAdminSettings };

    const getAdminSettings = () => ({ ...defaultAdminSettings, ...adminSettingsCache });

    const saveAdminSettings = async (partialSettings = {}, options = {}) => {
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

            adminSettingsCache = { ...defaultAdminSettings, ...(result.settings || {}) };
            localStorage.removeItem('forgecastAdminSettings');
            if (!options.silent) showAdminToast(result.message || 'Settings saved successfully.', 'success');
            return getAdminSettings();
        } catch (error) {
            if (!options.silent) showAdminToast(error.message || 'Unable to save settings.', 'error');
            return null;
        }
    };

    const fetchAdminSettings = async () => {
        const response = await fetch('api/settings/get.php', { cache: 'no-store' });
        const result = await response.json();
        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Unable to load settings.');
        }

        if (!result.initialized) {
            try {
                const legacySettings = JSON.parse(localStorage.getItem('forgecastAdminSettings') || 'null');
                const hasLegacyChanges = legacySettings && typeof legacySettings === 'object'
                    && Object.keys(legacySettings).some((key) => Object.hasOwn(defaultAdminSettings, key)
                        && JSON.stringify(legacySettings[key]) !== JSON.stringify(defaultAdminSettings[key]));
                if (hasLegacyChanges) {
                    const migrated = await saveAdminSettings(legacySettings, { silent: true });
                    if (migrated) return migrated;
                }
            } catch (error) {
                localStorage.removeItem('forgecastAdminSettings');
            }
        }

        localStorage.removeItem('forgecastAdminSettings');
        adminSettingsCache = { ...defaultAdminSettings, ...(result.settings || {}) };
        return getAdminSettings();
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

    const buildMovementHistoryQuery = () => new URLSearchParams({
        page: String(movementHistoryPage),
        limit: String(stockBatchSize),
    }).toString();

    const movementHistoryMarkup = (showLoader = false) => {
        const rows = movementHistoryRows.map((row) => {
            const quantity = Number(row.quantity_change || 0);
            const quantityText = `${quantity > 0 ? '+' : ''}${formatQuantity(quantity)} ${escapeHtml(row.unit || '')}`.trim();
            const baseType = String(row.movement_type || '').toLowerCase().replace('_', '-');
            const type = baseType === 'adjustment' ? `${baseType} ${quantity < 0 ? 'stock-out' : 'stock-in'}` : baseType;
            const productText = row.product_name || '-';
            return `
                <tr>
                    <td>${escapeHtml(formatDateTime(row.created_at))}</td>
                    <td class="movement-product-cell" title="${escapeHtml(productText)}">${escapeHtml(row.product_name || '-')}</td>
                    <td><span class="movement-type movement-type-${escapeHtml(type)}">${escapeHtml(formatMovementType(row.movement_type, quantity))}</span></td>
                    <td class="movement-qty ${quantity < 0 ? 'is-out' : 'is-in'}">${quantityText}</td>
                    <td title="${escapeHtml(row.reference_no || '')}">${escapeHtml(row.reference_no || '—')}</td>
                    <td class="movement-reason-cell" title="${escapeHtml(row.remarks || '')}">${escapeHtml(row.remarks || '—')}</td>
                    <td title="${escapeHtml(row.user_name || '')}">${escapeHtml(row.user_name || 'System')}</td>
                </tr>
            `;
        }).join('');

        return rows + (showLoader
            ? '<tr class="table-lazy-load-row"><td colspan="7"><span class="table-loading-spinner" aria-hidden="true"></span><span>Loading more records...</span></td></tr>'
            : '');
    };

    const renderMovementHistory = async ({ reset = true } = {}) => {
        if (!movementHistoryTableBody || movementHistoryLoading) return;
        if (!reset && movementHistoryPage >= movementHistoryTotalPages) return;

        if (reset) {
            movementHistoryPage = 1;
            movementHistoryTotalPages = 1;
            movementHistoryRows = [];
            movementHistoryTableBody.innerHTML = '<tr class="table-lazy-load-row"><td colspan="7"><span class="table-loading-spinner" aria-hidden="true"></span><span>Loading movement history...</span></td></tr>';
        } else {
            movementHistoryPage += 1;
            movementHistoryTableBody.innerHTML = movementHistoryMarkup(true);
        }

        movementHistoryLoading = true;
        try {
            const response = await fetch(`api/stock_history/list.php?${buildMovementHistoryQuery()}`, { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to load movement history.');
            }

            const nextRows = Array.isArray(result.movements) ? result.movements : [];
            movementHistoryRows = reset ? nextRows : [...movementHistoryRows, ...nextRows];
            movementHistoryPage = Math.max(1, Number(result.pagination?.page || movementHistoryPage));
            movementHistoryTotalPages = Math.max(1, Number(result.pagination?.total_pages || 1));

            movementHistoryTableBody.innerHTML = movementHistoryRows.length
                ? movementHistoryMarkup(false)
                : '<tr><td colspan="7" class="products-table-empty">No movement history yet.</td></tr>';
        } catch (error) {
            console.error(error);
            if (!reset) movementHistoryPage = Math.max(1, movementHistoryPage - 1);
            movementHistoryTableBody.innerHTML = movementHistoryRows.length
                ? movementHistoryMarkup(false)
                : '<tr><td colspan="7" class="products-table-empty">Unable to load movement history.</td></tr>';
        } finally {
            movementHistoryLoading = false;
        }
    };

    const loadMovementHistory = () => renderMovementHistory({ reset: true });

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
        const userName = stripActivityEmoji(log.user_name) || 'Admin';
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
            body.innerHTML = '<tr class="table-lazy-load-row"><td colspan="7"><span class="table-loading-spinner" aria-hidden="true"></span><span>Loading activity logs...</span></td></tr>';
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
                : '<tr><td colspan="7" class="products-table-empty">Unable to load activity logs.</td></tr>';
        } finally {
            activityLogLoading = false;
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
                    stripActivityEmoji(log.user_name) || 'Admin',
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
            showAdminToast(`${rows.length} activity logs exported.`, 'success');
        } catch (error) {
            console.error(error);
            showAdminToast(error.message || 'Unable to export activity logs.', 'error');
        } finally {
            exportActivityLogBtn.disabled = false;
            exportActivityLogBtn.innerHTML = originalLabel;
        }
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
    const loadAdminSettings = async () => {
        let settings = getAdminSettings();
        try {
            settings = await fetchAdminSettings();
        } catch (error) {
            showAdminToast(error.message || 'Unable to load shared settings.', 'error');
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
        setChecked('settingsShowReceiptDateTime', settings.showReceiptDateTime);
        setChecked('settingsShowStoreContact', settings.showStoreContact);
        setChecked('settingsShowStoreAddress', settings.showStoreAddress);
        setValue('settingsLowStockThreshold', settings.lowStockThreshold);
        setChecked('settingsBlockOverstock', settings.blockOverstock);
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
        };

        if (action === 'add-product') {
            document.querySelector('.menu-item[data-section="products"]')?.click();
            window.setTimeout(() => openAddProductModal?.click(), 180);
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
            const isPurchase = item.dataset.section === 'purchase';
            const isCriticalStock = item.dataset.section === 'critical-item';
            const isPurchaseOrders = item.dataset.section === 'purchase-orders';
            const isStockReceiving = item.dataset.section === 'stock-receiving';
            const isSalesReports = item.dataset.section === 'sales-reports';
            const isWholesaleReports = item.dataset.section === 'wholesale-reports';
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
            inventoryMenuToggle?.classList.toggle('has-active-child', inventorySubmenuSections.has(item.dataset.section || ''));
            reportsMenuToggle?.classList.toggle('has-active-child', reportSubmenuSections.has(item.dataset.section || ''));
            if (contentHeaderTitle) contentHeaderTitle.textContent = item.dataset.title || 'Dashboard';
            if (contentHeaderLabel) {
                const sectionLabel = isDashboard ? 'Analytics'
                    : (isPurchaseOrders || isStockReceiving ? 'Procurement'
                    : (isSalesReports || isWholesaleReports || isPurchaseReports || isReturnReports ? 'Reports'
                    : (isExpenses ? 'Others' : (isAccounts || isSettings ? 'System' : 'Inventory'))));
                contentHeaderLabel.textContent = sectionLabel;
            }
            document.body.classList.toggle('products-page-active', isProducts);
            document.body.classList.toggle('stock-monitoring-page-active', isCriticalStock);
            document.body.classList.toggle('procurement-page-active', isPurchaseOrders || isStockReceiving);
            document.body.classList.toggle('reports-page-active', isSalesReports || isWholesaleReports || isPurchaseReports || isReturnReports);
            document.body.classList.toggle('expenses-page-active', isExpenses);
            document.body.classList.toggle('accounts-page-active', isAccounts);
            document.body.classList.toggle('suppliers-page-active', isSuppliers);
            document.body.classList.toggle('purchase-page-active', isPurchase);
            document.body.classList.toggle('settings-page-active', isSettings);
            document.body.classList.toggle('inventory-options-page-active', isInventoryOptions);
            closeModals(true);
            hideContentPanels();
            window.scrollTo(0, 0);
            const adminContent = document.querySelector('.admin-content');
            if (adminContent) {
                adminContent.scrollTop = 0;
                adminContent.scrollLeft = 0;
            }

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

            if (isPurchaseOrders && purchaseOrdersPanel) {
                purchaseOrdersPanel.classList.add('active');
                await loadPurchaseOrders();
            }

            if (isStockReceiving && stockReceivingPanel) {
                stockReceivingPanel.classList.add('active');
                switchStockReceivingTab('stock');
                await Promise.all([loadPurchaseOrders({ unfiltered: true }), loadStockReceipts()]);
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

            if (isWholesaleReports && wholesaleReportsPanel) {
                wholesaleReportsPanel.classList.add('active');
                loadWholesaleReport();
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

    openProductImportModal?.addEventListener('click', () => {
        resetProductImport();
        productImportModal?.classList.add('active');
        productImportModal?.setAttribute('aria-hidden', 'false');
    });

    closeProductImportModal?.addEventListener('click', () => closeProductImportDialog());
    cancelProductImport?.addEventListener('click', () => closeProductImportDialog());
    productImportModal?.addEventListener('click', (event) => {
        if (event.target === productImportModal) closeProductImportDialog();
    });

    downloadProductImportTemplate?.addEventListener('click', () => {
        const link = document.createElement('a');
        link.href = 'api/items/import_template.php';
        link.download = 'FORGECAST_Product_Import_Template.csv';
        document.body.appendChild(link);
        link.click();
        link.remove();
    });

    productImportFile?.addEventListener('change', () => {
        void previewProductImport(productImportFile.files?.[0]);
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
        confirmProductImport.disabled = true;
        if (closeProductImportModal) closeProductImportModal.disabled = true;
        if (cancelProductImport) cancelProductImport.disabled = true;
        setIconButtonLabel(confirmProductImport, 'Importing...');
        setProductImportFeedback('Importing products. Do not close this window...');

        const formData = new FormData();
        formData.append('file', currentFile, currentFile.name);
        try {
            const response = await fetch('api/items/import.php', { method: 'POST', body: formData });
            const result = await response.json();
            if (!response.ok || !result.success) {
                if (result.summary || result.rows || result.file_errors) renderProductImportResult(result);
                throw new Error(result.message || 'Product import failed.');
            }
            const successMessage = result.message || 'Products imported successfully.';
            closeProductImportDialog(true);
            showAdminToast(successMessage, 'success');
            await Promise.all([loadProducts(), loadPurchaseProducts()]);
        } catch (error) {
            setProductImportFeedback(error.message || 'Product import failed. No products were saved.', 'error');
        } finally {
            productImportIsImporting = false;
            if (closeProductImportModal) closeProductImportModal.disabled = false;
            if (cancelProductImport) cancelProductImport.disabled = false;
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

    const resendAccountActivation = async (account) => {
        if (!account?.id) return;

        try {
            const response = await fetch('api/users/resend_account_activation.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: account.id }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Unable to send the activation link.');
            }
            showAdminToast(result.message || 'Activation link sent.', 'success');
        } catch (error) {
            showAdminToast(error.message || 'Unable to send the activation link.', 'error');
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

            payload.full_name = String(payload.full_name || '').trim();
            payload.contact_number = String(payload.contact_number || '').replace(/\D/g, '').slice(0, 11);

            if (!isValidAccountName(payload.full_name)) {
                cashierAccountFeedback.textContent = 'Name can only contain letters, spaces, apostrophes, periods, and hyphens.';
                cashierAccountFeedback.classList.add('error');
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, 'Save');
                return;
            }

            if (!/^\d{11}$/.test(payload.contact_number)) {
                cashierAccountFeedback.textContent = 'Contact number must contain exactly 11 digits.';
                cashierAccountFeedback.classList.add('error');
                saveCashierAccountBtn.disabled = false;
                setIconButtonLabel(saveCashierAccountBtn, 'Save');
                cashierContactNumberInput?.focus();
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
                loadAccounts();
                showAdminToast(result.message || (isEditMode ? 'Account updated.' : 'Account created.'), 'success');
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

    clearAdminNotifications?.addEventListener('click', async () => {
        if (!adminNotifications.length) return;
        clearAdminNotifications.disabled = true;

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

            adminNotifications = [];
            adminNotificationUnreadCount = 0;
            renderAdminNotifications();
        } catch (error) {
            showAdminToast(error.message || 'Unable to clear notifications.', 'error');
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
            const title = document.getElementById('settingsPhoneModalTitle');
            const save = document.getElementById('saveSettingsPhoneBtn');
            if (settingsNewPhoneInput) settingsNewPhoneInput.value = phone.replace(/\D/g, '').slice(0, 11);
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

    cancelAdminProfileBtn?.addEventListener('click', () => closeModals(true));

    adminProfileForm?.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!adminProfileNameInput) return;

        const payload = {
            full_name: adminProfileNameInput.value.trim(),
        };

        if (!isValidAccountName(payload.full_name)) {
            if (adminProfileFeedback) {
                adminProfileFeedback.textContent = 'Name can only contain letters, spaces, apostrophes, periods, and hyphens.';
                adminProfileFeedback.className = 'form-feedback error';
            }
            adminProfileNameInput.focus();
            return;
        }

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

    if (cancelEditItemBtn) {
        cancelEditItemBtn.addEventListener('click', () => closeModals());
    }

    closeProductDetailsModal?.addEventListener('click', closeProductDetails);

    if (cancelCashierAccountBtn) {
        cancelCashierAccountBtn.addEventListener('click', async () => {
            if (await closeModals()) {
                resetCashierAccountForm();
            }
        });
    }

    [addItemModal, editItemModal, productDetailsModal, cashierAccountModal, supplierModal, supplierDetailsModal, inventoryOptionModal, bulkRestockModal].forEach((modal) => {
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

    bindLazyTableScroll(productsTableWrap, 'products', () => filteredProducts().length, () => renderProducts({ preserveLimit: true }));
    bindLazyTableScroll(suppliersTableWrap, 'suppliers', () => filteredSuppliers().length, () => renderSuppliers({ preserveLimit: true }));
    bindLazyTableScroll(accountsTableWrap, 'accounts', () => filteredAccounts().length, () => renderAccounts(filteredAccounts(), { preserveLimit: true }));
    salesReportTableWrap?.addEventListener('scroll', () => {
        const nearBottom = salesReportTableWrap.scrollTop + salesReportTableWrap.clientHeight >= salesReportTableWrap.scrollHeight - 80;
        if (nearBottom) void loadSalesReport({ append: true });
    });
    wholesaleReportTableWrap?.addEventListener('scroll', () => {
        const nearBottom = wholesaleReportTableWrap.scrollTop + wholesaleReportTableWrap.clientHeight >= wholesaleReportTableWrap.scrollHeight - 80;
        if (nearBottom) void loadWholesaleReport({ append: true });
    });
    purchaseReportTableWrap?.addEventListener('scroll', () => {
        const nearBottom = purchaseReportTableWrap.scrollTop + purchaseReportTableWrap.clientHeight >= purchaseReportTableWrap.scrollHeight - 80;
        if (nearBottom) void loadPurchaseReport({ append: true });
    });
    returnReportTableWrap?.addEventListener('scroll', () => {
        const nearBottom = returnReportTableWrap.scrollTop + returnReportTableWrap.clientHeight >= returnReportTableWrap.scrollHeight - 80;
        if (nearBottom) void loadReturnReport({ append: true });
    });
    Object.entries(inventoryOptionsTableWraps).forEach(([type, wrap]) => {
        bindLazyTableScroll(wrap, `inventory-${type}`, () => {
            const query = (getInventoryOptionSearch(type)?.value || '').trim().toLowerCase();
            return (inventoryOptionsCache[type] || []).filter((row) => row.name.toLowerCase().includes(query)).length;
        }, () => renderInventoryOptions(type, { preserveLimit: true }));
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

            if (action === 'resend-activation') {
                resendAccountActivation(account);
            }

            if (['disable', 'activate', 'archive', 'restore', 'delete'].includes(action)) {
                setAccountStatus(account, action);
            }
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeAdminNotificationDropdown();
            if (productImportModal?.classList.contains('active')) {
                closeProductImportDialog();
            }
            if (productDetailsModal?.classList.contains('active')) {
                closeProductDetails();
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
            showAdminToast(result.message || 'Backup created successfully.', 'success');
            await loadBackupHistory();
        } catch (error) {
            showAdminToast(error.message || 'Unable to create backup.', 'error');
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
            showAdminToast('Select a FORGECAST .tar.gz backup.', 'error');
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
                showAdminToast(error.message || 'Unable to download backup.', 'error');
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
            showAdminToast(result.message || 'Backup deleted.', 'success');
            await loadBackupHistory();
        } catch (error) {
            showAdminToast(error.message || 'Unable to delete backup.', 'error');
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
            showAdminToast('Store name contains invalid characters or emoji.', 'error');
            settingsStoreNameInput?.focus();
            return;
        }

        if (!/^\d{11}$/.test(storeContact)) {
            showAdminToast('Store contact number must contain exactly 11 digits.', 'error');
            settingsStoreContactInput?.focus();
            return;
        }

        if (storeEmail !== '' && !settingsStoreEmailInput?.checkValidity()) {
            showAdminToast('Enter a valid store email.', 'error');
            settingsStoreEmailInput?.focus();
            return;
        }

        if (!validStoreAddress) {
            showAdminToast('Store address contains invalid characters or emoji.', 'error');
            settingsStoreAddressInput?.focus();
            return;
        }

        if (getSettingsFormSignature(storeSettingsForm) === storeSettingsForm.dataset.initialSettings) {
            showAdminToast('No changes to save.', 'info');
            return;
        }

        const saved = await saveAdminSettings({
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
            showAdminToast('No changes to save.', 'info');
            return;
        }

        const maxDiscountPercent = Math.min(100, Math.max(0, Number(document.getElementById('settingsMaxDiscountPercent')?.value || 0)));
        const maxDiscountInput = document.getElementById('settingsMaxDiscountPercent');
        if (maxDiscountInput) maxDiscountInput.value = String(maxDiscountPercent);
        const saved = await saveAdminSettings({
            receiptPaperSize: document.getElementById('settingsReceiptPaperSize')?.value || '80mm',
            receiptFooter: document.getElementById('settingsReceiptFooter')?.value.trim() || 'Thank you for your purchase.',
            showStoreLogo: Boolean(document.getElementById('settingsShowStoreLogo')?.checked),
            showCashierName: Boolean(document.getElementById('settingsShowCashierName')?.checked),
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
            showAdminToast('No changes to save.', 'info');
            return;
        }

        const threshold = Math.min(100, Math.max(1, Number(document.getElementById('settingsLowStockThreshold')?.value || 30)));
        const thresholdInput = document.getElementById('settingsLowStockThreshold');
        if (thresholdInput) thresholdInput.value = threshold;
        const saved = await saveAdminSettings({
            lowStockThreshold: threshold,
            blockOverstock: Boolean(document.getElementById('settingsBlockOverstock')?.checked),
        });
        if (!saved) return;
        markSettingsFormClean(stockSettingsForm);
        renderCriticalStock();
    });

    securitySettingsForm?.addEventListener('submit', async (event) => {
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

        const saved = await saveAdminSettings({
            loginLimit,
            cooldownMinutes,
            sessionTimeout,
        });
        if (!saved) return;
        markSettingsFormClean(securitySettingsForm);
    });

    stockTabButtons.forEach((button) => {
        button.addEventListener('click', () => {
            switchStockTab(button.dataset.stockTab || 'records');
        });
    });

    movementHistoryTableWrap?.addEventListener('scroll', () => {
        const nearBottom = movementHistoryTableWrap.scrollTop + movementHistoryTableWrap.clientHeight
            >= movementHistoryTableWrap.scrollHeight - 80;
        if (nearBottom) void renderMovementHistory({ reset: false });
    });

    [activityLogSearch, activityLogTypeFilter, activityLogStartDate, activityLogEndDate].forEach((input) => {
        if (!input) return;
        const eventName = input === activityLogSearch ? 'input' : 'change';
        input.addEventListener(eventName, () => {
            activityLogPage = 1;
            void renderSettingsActivityLog();
        });
    });

    activityLogTableWrap?.addEventListener('scroll', () => {
        const nearBottom = activityLogTableWrap.scrollTop + activityLogTableWrap.clientHeight
            >= activityLogTableWrap.scrollHeight - 80;
        if (nearBottom) void renderSettingsActivityLog({ append: true });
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
        RECEIVED: 'Received', CANCELLED: 'Cancelled',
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
                ? `1 ${escapeHtml(product.purchase_unit || product.selling_unit || 'unit')} = ${formatQuantity(product.units_per_purchase || 1)} ${escapeHtml(product.selling_unit || 'unit')}`
                : '—';
            return `<tr data-po-line="${escapeHtml(line.key)}">
                <td><select class="procurement-product-select" data-po-field="product_id" required>${procurementProductOptions(line.product_id)}</select></td>
                <td class="procurement-conversion">${conversion}</td>
                <td><input type="number" min="0.01" max="9999999999.99" step="0.01" data-po-field="ordered_quantity" value="${escapeHtml(line.ordered_quantity)}" required><small>${escapeHtml(product?.purchase_unit || '')}</small></td>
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
        if (title) title.textContent = order ? `Edit ${order.po_number}` : 'Create Purchase Order';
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
        const setCount = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = String(Number(value || 0)); };
        setCount('poTotalCount', summary.total); setCount('poDraftCount', summary.draft);
        setCount('poSubmittedCount', summary.submitted);
        const totalValue = document.getElementById('poTotalValue');
        if (totalValue) totalValue.textContent = formatMoney(summary.total_value);
        const rows = purchaseOrdersCache.map((order) => `<tr class="purchase-order-row" data-view-po="${order.id}" tabindex="0" aria-label="View purchase order ${escapeHtml(order.po_number)}">
            <td><strong class="procurement-link">${escapeHtml(order.po_number)}</strong></td>
            <td><strong class="procurement-cell-title">${escapeHtml(order.supplier_name)}</strong></td>
            <td>${escapeHtml(formatDate(order.order_date))}</td>
            <td><strong class="procurement-money">${formatMoney(order.total_order_cost)}</strong></td>
            <td>${purchaseOrderStatusBadge(order.status)}</td>
            <td><div class="purchase-order-row-actions">${order.status === 'DRAFT' ? `<button type="button" class="po-edit-btn icon-text-btn" data-edit-po="${order.id}"><svg><use href="#icon-pencil"></use></svg><span>Edit</span></button><button type="button" class="po-submit-btn icon-text-btn" data-order-po="${order.id}"><svg><use href="#icon-send"></use></svg><span>Submit</span></button>` : '<span class="procurement-no-action">View details</span>'}</div></td>
        </tr>`).join('');
        if (purchaseOrdersTableBody) purchaseOrdersTableBody.innerHTML = rows || '<tr><td colspan="6" class="products-table-empty">No purchase orders found.</td></tr>';

        const receivingQuery = String(stockReceivingOrderSearch?.value || '').trim().toLowerCase();
        const receivable = purchaseOrdersCache.filter((order) => ['ORDERED', 'PARTIALLY_RECEIVED'].includes(order.status)
            && (!receivingQuery || String(order.po_number || '').toLowerCase().includes(receivingQuery)
                || String(order.supplier_name || '').toLowerCase().includes(receivingQuery)));
        if (receivableOrdersTableBody) receivableOrdersTableBody.innerHTML = receivable.map((order) => {
            return `<tr><td><button type="button" class="procurement-link" data-view-po="${order.id}">${escapeHtml(order.po_number)}</button></td><td><strong class="procurement-cell-title">${escapeHtml(order.supplier_name)}</strong></td><td>${escapeHtml(formatDate(order.order_date))}</td><td>${purchaseOrderStatusBadge(order.status)}</td><td><button type="button" class="panel-primary-btn icon-text-btn procurement-receive-btn" data-receive-po="${order.id}"><svg><use href="#icon-package-plus"></use></svg><span>Receive</span></button></td></tr>`;
        }).join('') || '<tr><td colspan="5" class="products-table-empty">No purchase orders are ready to receive.</td></tr>';
        setCount('receivingOrderedCount', summary.ordered); setCount('receivingPartialCount', summary.partially_received);
    };

    const loadPurchaseOrders = async ({ unfiltered = false } = {}) => {
        if (!purchaseOrdersTableBody && !receivableOrdersTableBody) return;
        if (purchaseOrdersStatus) { purchaseOrdersStatus.textContent = 'Loading purchase orders...'; purchaseOrdersStatus.className = 'products-status'; }
        try {
            const response = await fetch(`api/purchase_orders/list.php?${unfiltered ? '' : purchaseOrderQuery()}`, { cache: 'no-store' });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load purchase orders.');
            purchaseOrdersCache = result.orders || [];
            renderPurchaseOrderTables(result.summary || {});
            if (purchaseOrdersStatus) purchaseOrdersStatus.textContent = purchaseOrdersCache.length ? `${purchaseOrdersCache.length} purchase order(s) found.` : 'No purchase orders found.';
        } catch (error) {
            purchaseOrdersCache = []; renderPurchaseOrderTables();
            if (purchaseOrdersStatus) { purchaseOrdersStatus.textContent = error.message; purchaseOrdersStatus.classList.add('error'); }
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
        const settings = getAdminSettings();
        const logo = settings.showStoreLogo && settings.storeLogo ? settings.storeLogo : 'assets/images/forgecast-admin-mark-transparent.png';
        return `<div class="sales-report-print-brand"><img src="${escapeHtml(logo)}" alt="${escapeHtml(settings.storeName)} logo"><div><strong>${escapeHtml(settings.storeName)}</strong><span>${escapeHtml(documentName)}</span></div></div>`;
    };

    const purchaseOrderDocumentMarkup = (order) => `<div class="sales-report-print-header">${procurementPrintBrand('Purchase Order')}<div class="sales-report-print-meta"><strong>${escapeHtml(order.po_number)}</strong><span>Order date: ${escapeHtml(order.order_date)}</span><span>Expected: ${escapeHtml(order.expected_date || 'Not set')}</span><span>Status: ${escapeHtml(purchaseOrderStatusLabel(order.status))}</span></div></div><div class="sales-report-print-summary"><div><span>Supplier</span><strong>${escapeHtml(order.supplier_name)}</strong></div><div><span>Items</span><strong>${order.total_items}</strong></div><div><span>Prepared By</span><strong>${escapeHtml(order.created_by_name)}</strong></div><div><span>Total</span><strong>${formatMoney(order.total_order_cost)}</strong></div></div><table class="sales-report-print-table"><thead><tr><th>Product</th><th>Purchase Unit</th><th>Conversion</th><th>Ordered</th><th>Received</th><th>Unit Cost</th><th>Subtotal</th></tr></thead><tbody>${order.items.map((line) => `<tr><td>${escapeHtml(line.product_code)} · ${escapeHtml(line.product_name)}</td><td>${escapeHtml(line.purchase_unit)}</td><td>1 = ${formatQuantity(line.units_per_purchase)} ${escapeHtml(line.selling_unit)}</td><td>${formatQuantity(line.ordered_quantity)}</td><td>${formatQuantity(line.received_quantity)}</td><td>${formatMoney(line.unit_cost)}</td><td>${formatMoney(line.line_total)}</td></tr>`).join('')}</tbody></table>${order.notes ? `<p><strong>Notes:</strong> ${escapeHtml(order.notes)}</p>` : ''}`;

    const printMarkup = (markup, title) => {
        const area = document.createElement('div'); area.innerHTML = markup; printReportArea(area, title);
    };

    const renderPurchaseOrderDetails = (order) => {
        selectedPurchaseOrder = order;
        const title = document.getElementById('purchaseOrderDetailsTitle');
        if (title) title.textContent = order.po_number;
        if (purchaseOrderDetailsBody) purchaseOrderDetailsBody.innerHTML = `<div class="procurement-detail-hero"><div><span>Supplier</span><strong>${escapeHtml(order.supplier_name)}</strong><small>${Number(order.total_items || 0)} product line(s)</small></div></div><div class="procurement-detail-grid"><div><span>Order date</span><strong>${escapeHtml(formatDate(order.order_date))}</strong></div><div><span>Expected date</span><strong>${order.expected_date ? escapeHtml(formatDate(order.expected_date)) : 'Not set'}</strong></div><div><span>Prepared by</span><strong>${escapeHtml(order.created_by_name)}</strong></div><div class="procurement-detail-total"><span>Order total</span><strong>${formatMoney(order.total_order_cost)}</strong></div></div><div class="procurement-detail-section-heading"><div><h3>Order Items</h3><p>Ordered, received, and remaining quantities.</p></div></div><div class="procurement-lines-wrap"><table class="products-table procurement-lines-table"><thead><tr><th>Product</th><th>Ordered</th><th>Received</th><th>Remaining</th><th>Unit Cost</th><th>Subtotal</th></tr></thead><tbody>${order.items.map((line) => `<tr><td><strong>${escapeHtml(line.product_name)}</strong><small>${escapeHtml(line.product_code)} · 1 ${escapeHtml(line.purchase_unit)} = ${formatQuantity(line.units_per_purchase)} ${escapeHtml(line.selling_unit)}</small></td><td>${formatQuantity(line.ordered_quantity)} ${escapeHtml(line.purchase_unit)}</td><td>${formatQuantity(line.received_quantity)}</td><td>${formatQuantity(line.remaining_quantity)}</td><td>${formatMoney(line.unit_cost)}</td><td><strong>${formatMoney(line.line_total)}</strong></td></tr>`).join('')}</tbody></table></div>${order.notes ? `<div class="procurement-detail-note"><span>Notes</span><p>${escapeHtml(order.notes)}</p></div>` : ''}${order.cancellation_reason ? `<div class="procurement-detail-note danger"><span>Cancellation reason</span><p>${escapeHtml(order.cancellation_reason)}</p></div>` : ''}`;
        if (purchaseOrderDetailsActions) {
            const canReceiveHere = stockReceivingPanel?.classList.contains('active')
                && ['ORDERED', 'PARTIALLY_RECEIVED'].includes(order.status);
            purchaseOrderDetailsActions.innerHTML = `<div class="procurement-detail-action-start"><button type="button" class="modal-secondary-btn icon-text-btn" data-print-po><svg><use href="#icon-printer"></use></svg><span>Print</span></button></div><div class="procurement-detail-action-end">${order.status === 'DRAFT' ? `<button type="button" class="procurement-danger-btn" data-cancel-po="${order.id}">Cancel PO</button>` : ''}${canReceiveHere ? `<button type="button" class="panel-primary-btn icon-text-btn" data-receive-po="${order.id}"><svg><use href="#icon-package-plus"></use></svg><span>Receive Stock</span></button>` : ''}</div>`;
        }
    };

    const openPurchaseOrderDetails = async (id) => {
        try { const order = await fetchPurchaseOrder(id); renderPurchaseOrderDetails(order); setProcurementModal(purchaseOrderDetailsModal, true); }
        catch (error) { showAdminToast(error.message, 'error'); }
    };

    const renderReceivingLines = (order) => {
        if (!stockReceivingLines) return;
        const available = order.items.filter((line) => Number(line.remaining_quantity) > 0);
        stockReceivingLines.innerHTML = available.map((line) => {
            const currentStock = Number(line.current_stock || 0);
            const defaultQty = Number(line.remaining_quantity || 0);
            const after = currentStock + defaultQty * Number(line.units_per_purchase || 1);
            const unavailable = line.is_archived || line.is_deleted;
            const exceedsTarget = getAdminSettings().blockOverstock && Number(line.target_stock || 0) > 0 && after > Number(line.target_stock);
            return `<tr data-receive-line="${line.id}"${unavailable ? ' class="receiving-line-unavailable"' : ''}><td><input type="checkbox" data-receive-field="selected"${unavailable ? ' disabled' : ' checked'} aria-label="Receive ${escapeHtml(line.product_name)}"></td><td><strong>${escapeHtml(line.product_name)}</strong><small>${unavailable ? 'Restore product before receiving' : `${escapeHtml(line.product_code)} · ${escapeHtml(line.purchase_unit)}`}</small></td><td>${formatQuantity(line.remaining_quantity)} ${escapeHtml(line.purchase_unit)}</td><td><input type="number" data-receive-field="quantity" min="0.01" max="${escapeHtml(line.remaining_quantity)}" step="0.01" value="${escapeHtml(line.remaining_quantity)}"${unavailable ? ' disabled' : ''}></td><td data-receive-stock-after class="${exceedsTarget ? 'receiving-overstock' : ''}">${formatQuantity(after)} ${escapeHtml(line.selling_unit)}${exceedsTarget ? '<small>Exceeds target</small>' : ''}</td></tr>`;
        }).join('') || '<tr><td colspan="5" class="products-table-empty">This purchase order has no remaining quantities.</td></tr>';
    };

    const openStockReceiving = async (id) => {
        try {
            const order = await fetchPurchaseOrder(id); selectedPurchaseOrder = order;
            if (!['ORDERED', 'PARTIALLY_RECEIVED'].includes(order.status)) throw new Error('This purchase order is not available for receiving.');
            stockReceivingForm?.reset();
            const orderId = document.getElementById('stockReceivingOrderId'); if (orderId) orderId.value = order.id;
            const date = document.getElementById('stockReceivingDate'); if (date) date.value = todayInputValue();
            const summary = document.getElementById('stockReceivingOrderSummary'); if (summary) summary.textContent = `${order.po_number} · ${order.supplier_name}`;
            renderReceivingLines(order); setProcurementFeedback(stockReceivingFeedback); setProcurementModal(stockReceivingModal, true);
        } catch (error) { showAdminToast(error.message, 'error'); }
    };

    const renderStockReceipts = () => {
        const count = document.getElementById('receivingReceiptCount'); if (count) count.textContent = String(stockReceiptsCache.length);
        if (!stockReceivingTableBody) return;
        stockReceivingTableBody.innerHTML = stockReceiptsCache.map((receipt) => `<tr class="stock-receiving-history-row" data-view-stock-receipt="${receipt.id}" tabindex="0" aria-label="View receiving record ${escapeHtml(receipt.receipt_no)}"><td><strong class="procurement-cell-title">${escapeHtml(receipt.receipt_no)}</strong></td><td>${escapeHtml(receipt.po_number)}</td><td><strong class="procurement-cell-title">${escapeHtml(receipt.supplier)}</strong></td><td>${escapeHtml(formatDate(receipt.received_date))}</td><td>${receipt.total_items}</td><td><strong class="procurement-money">${formatMoney(receipt.total_purchase_cost)}</strong></td><td>${escapeHtml(receipt.received_by_name)}</td></tr>`).join('') || '<tr><td colspan="7" class="products-table-empty">No PO receiving records found.</td></tr>';
    };

    const loadStockReceipts = async () => {
        if (!stockReceivingTableBody) return;
        if (stockReceivingStatus) { stockReceivingStatus.textContent = 'Loading receiving history...'; stockReceivingStatus.className = 'products-status'; }
        try {
            const response = await fetch('api/stock_receiving/list.php', { cache: 'no-store' });
            const result = await response.json(); if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load receiving history.');
            stockReceiptsCache = result.receipts || []; renderStockReceipts();
            if (stockReceivingStatus) stockReceivingStatus.textContent = stockReceiptsCache.length ? `${stockReceiptsCache.length} receipt(s) found.` : 'No PO receiving records found.';
        } catch (error) { stockReceiptsCache = []; renderStockReceipts(); if (stockReceivingStatus) { stockReceivingStatus.textContent = error.message; stockReceivingStatus.classList.add('error'); } }
    };

    const switchStockReceivingTab = (tab = 'stock') => {
        const targetTab = tab === 'history' ? 'history' : 'stock';
        stockReceivingTabButtons.forEach((button) => {
            const active = button.dataset.receivingTab === targetTab;
            button.classList.toggle('active', active);
            button.setAttribute('aria-selected', String(active));
        });
        stockReceivingTabPanels.forEach((panel) => {
            const active = panel.dataset.receivingPanel === targetTab;
            panel.classList.toggle('active', active);
            panel.hidden = !active;
        });
        if (stockReceivingOrderSearchField) stockReceivingOrderSearchField.hidden = targetTab !== 'stock';
        if (targetTab === 'history') void loadStockReceipts();
    };

    const stockReceiptMarkup = (receipt) => `<div class="sales-report-print-header">${procurementPrintBrand('Stock Receiving')}<div class="sales-report-print-meta"><strong>${escapeHtml(receipt.receipt_no)}</strong><span>PO: ${escapeHtml(receipt.po_number)}</span><span>Date: ${escapeHtml(receipt.received_date)}</span><span>Received by: ${escapeHtml(receipt.received_by_name)}</span></div></div><div class="sales-report-print-summary"><div><span>Supplier</span><strong>${escapeHtml(receipt.supplier)}</strong></div><div><span>Invoice / DR</span><strong>${escapeHtml(receipt.supplier_reference || 'Not provided')}</strong></div><div><span>Items</span><strong>${receipt.total_items}</strong></div><div><span>Total Cost</span><strong>${formatMoney(receipt.total_purchase_cost)}</strong></div></div><table class="sales-report-print-table"><thead><tr><th>Product</th><th>Received</th><th>Stock Added</th><th>Actual Cost</th><th>Selling Price</th><th>Stock</th><th>Total</th></tr></thead><tbody>${receipt.items.map((line) => `<tr><td>${escapeHtml(line.product_code)} · ${escapeHtml(line.product_name)}</td><td>${formatQuantity(line.received_quantity)} ${escapeHtml(line.purchase_unit)}</td><td>+${formatQuantity(line.stock_added)} ${escapeHtml(line.selling_unit)}</td><td>${formatMoney(line.cost_per_purchase_unit)}</td><td>${formatMoney(line.selling_price)}</td><td>${formatQuantity(line.previous_stock)} → ${formatQuantity(line.new_stock)}</td><td>${formatMoney(line.total_purchase_cost)}</td></tr>`).join('')}</tbody></table>${receipt.notes ? `<p><strong>Notes:</strong> ${escapeHtml(receipt.notes)}</p>` : ''}`;

    const stockReceiptDetailsMarkup = (receipt) => `<div class="procurement-detail-hero"><div><span>Supplier</span><strong>${escapeHtml(receipt.supplier)}</strong><small>${Number(receipt.total_items || 0)} received product line(s)</small></div><div class="stock-receipt-reference"><span>PO Number</span><strong>${escapeHtml(receipt.po_number)}</strong></div></div><div class="procurement-detail-grid"><div><span>Receiving date</span><strong>${escapeHtml(formatDate(receipt.received_date))}</strong></div><div><span>Invoice / DR</span><strong>${escapeHtml(receipt.supplier_reference || 'Not provided')}</strong></div><div><span>Received by</span><strong>${escapeHtml(receipt.received_by_name)}</strong></div><div class="procurement-detail-total"><span>Total cost</span><strong>${formatMoney(receipt.total_purchase_cost)}</strong></div></div><div class="procurement-detail-section-heading"><div><h3>Received Items</h3><p>Delivered quantities and stock changes.</p></div></div><div class="procurement-lines-wrap"><table class="products-table procurement-lines-table stock-receipt-items-table"><thead><tr><th>Product</th><th>Received</th><th>Stock Added</th><th>Actual Cost</th><th>Selling Price</th><th>Stock Change</th><th>Total</th></tr></thead><tbody>${receipt.items.map((line) => `<tr><td><strong>${escapeHtml(line.product_name)}</strong><small>${escapeHtml(line.product_code)}</small></td><td>${formatQuantity(line.received_quantity)} ${escapeHtml(line.purchase_unit)}</td><td>+${formatQuantity(line.stock_added)} ${escapeHtml(line.selling_unit)}</td><td>${formatMoney(line.cost_per_purchase_unit)}</td><td>${formatMoney(line.selling_price)}</td><td>${formatQuantity(line.previous_stock)} → ${formatQuantity(line.new_stock)}</td><td><strong>${formatMoney(line.total_purchase_cost)}</strong></td></tr>`).join('')}</tbody></table></div>${receipt.notes ? `<div class="procurement-detail-note"><span>Notes</span><p>${escapeHtml(receipt.notes)}</p></div>` : ''}`;

    const openStockReceiptDetails = async (id) => {
        try {
            const response = await fetch(`api/stock_receiving/get.php?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
            const result = await response.json(); if (!response.ok || !result.success) throw new Error(result.message || 'Unable to load stock receipt.');
            selectedStockReceipt = result.receipt;
            const title = document.getElementById('stockReceiptDetailsTitle'); if (title) title.textContent = selectedStockReceipt.receipt_no;
            if (stockReceiptDetailsBody) stockReceiptDetailsBody.innerHTML = stockReceiptDetailsMarkup(selectedStockReceipt);
            setProcurementModal(stockReceiptDetailsModal, true);
        } catch (error) { showAdminToast(error.message, 'error'); }
    };

    const postJson = async (url, payload) => {
        const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const result = await response.json(); if (!response.ok || !result.success) throw new Error(result.message || 'Request failed.');
        return result;
    };

    openPurchaseOrderModalBtn?.addEventListener('click', () => void openPurchaseOrderEditor());
    document.getElementById('addPurchaseOrderLine')?.addEventListener('click', () => {
        if (!purchaseOrderSupplier?.value) {
            showAdminToast('Select a supplier before adding products.', 'error');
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
            setProcurementModal(purchaseOrderModal, false); showAdminToast(result.message, 'success'); await refreshPurchaseOrdersForActivePage();
        } catch (error) { setProcurementFeedback(purchaseOrderFeedback, error.message, 'error'); } finally { if (button) button.disabled = false; }
    });

    const closeById = (buttonId, modal) => document.getElementById(buttonId)?.addEventListener('click', () => setProcurementModal(modal, false));
    closeById('closePurchaseOrderModal', purchaseOrderModal); closeById('cancelPurchaseOrderModal', purchaseOrderModal);
    closeById('closePurchaseOrderDetails', purchaseOrderDetailsModal); closeById('closeCancelPurchaseOrder', cancelPurchaseOrderDialog);
    closeById('cancelPurchaseOrderAction', cancelPurchaseOrderDialog); closeById('closeStockReceivingModal', stockReceivingModal);
    closeById('cancelStockReceivingModal', stockReceivingModal); closeById('closeStockReceiptDetails', stockReceiptDetailsModal);
    [purchaseOrderModal, purchaseOrderDetailsModal, cancelPurchaseOrderDialog, stockReceivingModal, stockReceiptDetailsModal].forEach((modal) => modal?.addEventListener('click', (event) => { if (event.target === modal) setProcurementModal(modal, false); }));

    const handlePurchaseOrderAction = async (event) => {
        const edit = event.target.closest('[data-edit-po]'); if (edit) { try { const order = await fetchPurchaseOrder(edit.dataset.editPo); setProcurementModal(purchaseOrderDetailsModal, false); await openPurchaseOrderEditor(order); } catch (error) { showAdminToast(error.message, 'error'); } return; }
        const receive = event.target.closest('[data-receive-po]'); if (receive) { setProcurementModal(purchaseOrderDetailsModal, false); await openStockReceiving(receive.dataset.receivePo); return; }
        const orderButton = event.target.closest('[data-order-po]');
        if (orderButton) {
            const order = purchaseOrdersCache.find((item) => String(item.id) === String(orderButton.dataset.orderPo));
            const confirmed = await showAccountConfirmDialog({
                title: 'Submit Purchase Order?',
                message: `${order?.po_number || 'This purchase order'} can no longer be edited or cancelled after submission. Do you want to continue?`,
                confirmText: 'Submit Order',
                variant: 'warning',
            });
            if (!confirmed) return;
            orderButton.disabled = true;
            try {
                const result = await postJson('api/purchase_orders/mark_ordered.php', { id: orderButton.dataset.orderPo });
                showAdminToast(result.message, 'success');
                setProcurementModal(purchaseOrderDetailsModal, false);
                await refreshPurchaseOrdersForActivePage();
            } catch (error) {
                showAdminToast(error.message, 'error');
            } finally {
                orderButton.disabled = false;
            }
            return;
        }
        const cancel = event.target.closest('[data-cancel-po]'); if (cancel) { const input = document.getElementById('cancelPurchaseOrderId'); if (input) input.value = cancel.dataset.cancelPo; const summary = document.getElementById('cancelPurchaseOrderSummary'); if (summary) summary.textContent = selectedPurchaseOrder?.po_number || ''; document.getElementById('cancelPurchaseOrderForm')?.reset(); if (input) input.value = cancel.dataset.cancelPo; setProcurementModal(cancelPurchaseOrderDialog, true); return; }
        if (event.target.closest('[data-print-po]') && selectedPurchaseOrder) printMarkup(purchaseOrderDocumentMarkup(selectedPurchaseOrder), selectedPurchaseOrder.po_number);
        const view = event.target.closest('[data-view-po]'); if (view) { await openPurchaseOrderDetails(view.dataset.viewPo); }
    };
    purchaseOrdersTableBody?.addEventListener('click', handlePurchaseOrderAction);
    purchaseOrdersTableBody?.addEventListener('keydown', (event) => {
        if (event.target.closest('button')) return;
        if (!['Enter', ' '].includes(event.key)) return;
        const row = event.target.closest('[data-view-po]');
        if (!row) return;
        event.preventDefault();
        void openPurchaseOrderDetails(row.dataset.viewPo);
    });
    receivableOrdersTableBody?.addEventListener('click', handlePurchaseOrderAction);
    purchaseOrderDetailsActions?.addEventListener('click', handlePurchaseOrderAction);

    document.getElementById('cancelPurchaseOrderForm')?.addEventListener('submit', async (event) => {
        event.preventDefault(); const feedback = document.getElementById('cancelPurchaseOrderFeedback'); setProcurementFeedback(feedback);
        try { const result = await postJson('api/purchase_orders/cancel.php', { id: document.getElementById('cancelPurchaseOrderId')?.value, reason: document.getElementById('cancelPurchaseOrderReason')?.value.trim() }); setProcurementModal(cancelPurchaseOrderDialog, false); setProcurementModal(purchaseOrderDetailsModal, false); showAdminToast(result.message, 'success'); await refreshPurchaseOrdersForActivePage(); }
        catch (error) { setProcurementFeedback(feedback, error.message, 'error'); }
    });

    stockReceivingLines?.addEventListener('input', (event) => {
        const row = event.target.closest('[data-receive-line]'); if (!row || !selectedPurchaseOrder) return;
        const item = selectedPurchaseOrder.items.find((line) => String(line.id) === row.dataset.receiveLine); if (!item) return;
        const selected = row.querySelector('[data-receive-field="selected"]')?.checked;
        row.querySelectorAll('input:not([type="checkbox"])').forEach((input) => { input.disabled = !selected; });
        const quantity = Number(row.querySelector('[data-receive-field="quantity"]')?.value || 0);
        const after = Number(item.current_stock || 0) + quantity * Number(item.units_per_purchase || 1);
        const exceedsTarget = getAdminSettings().blockOverstock && Number(item.target_stock || 0) > 0 && after > Number(item.target_stock);
        const cell = row.querySelector('[data-receive-stock-after]');
        if (cell) { cell.classList.toggle('receiving-overstock', exceedsTarget); cell.innerHTML = `${formatQuantity(after)} ${escapeHtml(item.selling_unit)}${exceedsTarget ? '<small>Exceeds target</small>' : ''}`; }
    });
    stockReceivingForm?.addEventListener('submit', async (event) => {
        event.preventDefault(); setProcurementFeedback(stockReceivingFeedback);
        const lines = Array.from(stockReceivingLines?.querySelectorAll('[data-receive-line]') || []).filter((row) => row.querySelector('[data-receive-field="selected"]')?.checked).map((row) => ({ purchase_order_item_id: row.dataset.receiveLine, received_quantity: row.querySelector('[data-receive-field="quantity"]')?.value }));
        const button = document.getElementById('postStockReceivingBtn'); if (button) button.disabled = true;
        try {
            const result = await postJson('api/stock_receiving/create.php', { purchase_order_id: document.getElementById('stockReceivingOrderId')?.value, received_date: document.getElementById('stockReceivingDate')?.value, supplier_reference: document.getElementById('stockReceivingReference')?.value.trim(), notes: document.getElementById('stockReceivingNotes')?.value.trim(), items: lines });
            setProcurementModal(stockReceivingModal, false); showAdminToast(`${result.receipt_no} posted successfully.`, 'success');
            await Promise.all([loadProducts(), loadPurchaseOrders({ unfiltered: stockReceivingPanel?.classList.contains('active') }), loadStockReceipts(), renderMovementHistory({ reset: true })]); renderDashboardStockAlerts();
        } catch (error) { setProcurementFeedback(stockReceivingFeedback, error.message, 'error'); } finally { if (button) button.disabled = false; }
    });
    stockReceivingTableBody?.addEventListener('click', (event) => { const row = event.target.closest('[data-view-stock-receipt]'); if (row) void openStockReceiptDetails(row.dataset.viewStockReceipt); });
    stockReceivingTableBody?.addEventListener('keydown', (event) => {
        if (!['Enter', ' '].includes(event.key)) return;
        const row = event.target.closest('[data-view-stock-receipt]');
        if (!row) return;
        event.preventDefault();
        void openStockReceiptDetails(row.dataset.viewStockReceipt);
    });
    document.getElementById('printStockReceiptBtn')?.addEventListener('click', () => { if (selectedStockReceipt) printMarkup(stockReceiptMarkup(selectedStockReceipt), selectedStockReceipt.receipt_no); });

    let procurementSearchTimer = null;
    [purchaseOrderSearch, purchaseOrderStatusFilter, purchaseOrderStartDate, purchaseOrderEndDate].forEach((control) => control?.addEventListener(control === purchaseOrderSearch ? 'input' : 'change', () => { window.clearTimeout(procurementSearchTimer); procurementSearchTimer = window.setTimeout(() => void loadPurchaseOrders(), 180); }));
    stockReceivingOrderSearch?.addEventListener('input', () => { window.clearTimeout(procurementSearchTimer); procurementSearchTimer = window.setTimeout(() => void loadPurchaseOrders({ unfiltered: true }), 180); });
    stockReceivingTabButtons.forEach((button) => {
        button.addEventListener('click', () => switchStockReceivingTab(button.dataset.receivingTab || 'stock'));
    });

    void loadAdminSettings();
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
});
}
