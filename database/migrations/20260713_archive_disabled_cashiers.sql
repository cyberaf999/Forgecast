UPDATE users
SET is_archived = 1,
    archived_at = COALESCE(archived_at, NOW()),
    disabled_at = COALESCE(disabled_at, NOW())
WHERE role = 'cashier'
  AND is_active = 0
  AND is_archived = 0;