-- The emailed account-activation flow was never reachable: account creation
-- issues a temporary password and no code path ever wrote an activation
-- token. The endpoints, pages and helpers have been removed, so this table
-- holds nothing and can never be written to again.
DROP TABLE IF EXISTS `account_activation_tokens`;
