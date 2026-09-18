-- Expenses older than this many days (by expense date) can no longer be voided
-- or restored, so totals already reported for a past period stay as they were.
ALTER TABLE store_settings
    ADD COLUMN expense_lock_days SMALLINT UNSIGNED NOT NULL DEFAULT 30 AFTER max_discount_percent;
