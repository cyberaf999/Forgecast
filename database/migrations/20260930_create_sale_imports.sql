-- Records that already happened, brought in from the books they were kept in.
--
-- An imported sale is a sale: it belongs in reports, in the day's charts and in
-- what the forecast learns from. What it is not is a sale happening now, so it
-- moves no stock - the shelf count already reflects it.
--
-- The batch exists so a wrong file can be taken back out. Sales are money, and an
-- import that cannot be reversed leaves hand-written SQL as the only way back.
CREATE TABLE `sale_imports` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `filename` varchar(255) NOT NULL,
  `sale_count` int(10) unsigned NOT NULL DEFAULT 0,
  `item_count` int(10) unsigned NOT NULL DEFAULT 0,
  `total_amount` decimal(14,2) NOT NULL DEFAULT 0.00,
  `earliest_sale_date` timestamp NULL DEFAULT NULL,
  `latest_sale_date` timestamp NULL DEFAULT NULL,
  `imported_by` int(10) unsigned DEFAULT NULL,
  `imported_by_name` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_sale_imports_user` (`imported_by`),
  CONSTRAINT `fk_sale_imports_user` FOREIGN KEY (`imported_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Nullable, because every sale rung up at the counter has no batch and never will.
-- ON DELETE is left alone on purpose: removing a batch has to check for returns
-- first, so it is a decision the code makes rather than one the database makes
-- quietly.
ALTER TABLE `sales`
  ADD COLUMN `import_batch_id` int(10) unsigned DEFAULT NULL AFTER `sale_date`,
  ADD KEY `idx_sales_import_batch` (`import_batch_id`),
  ADD CONSTRAINT `fk_sales_import_batch` FOREIGN KEY (`import_batch_id`) REFERENCES `sale_imports` (`id`);
