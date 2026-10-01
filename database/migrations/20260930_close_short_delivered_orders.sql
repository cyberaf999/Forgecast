-- An order can end without everything arriving.
--
-- Two of a thing were ordered, one came, the other never will. Until now that order
-- had nowhere to go: it could not be received, because nothing more is coming, and
-- cancelling it would say the whole order was called off when half of it is already
-- on the shelf and paid for. So it sat at Partially Received for good.
--
-- CLOSED says what actually happened: no more deliveries are expected, and what
-- arrived is what the shop got. The short quantity stays on the line, because that
-- is the record - the supplier owes an explanation, not the database.
ALTER TABLE `purchase_orders`
  MODIFY `status` ENUM('DRAFT','ORDERED','PARTIALLY_RECEIVED','RECEIVED','CLOSED','CANCELLED')
    NOT NULL DEFAULT 'DRAFT';

ALTER TABLE `purchase_orders`
  ADD COLUMN `closed_reason` varchar(255) DEFAULT NULL AFTER `cancellation_reason`,
  ADD COLUMN `closed_by` int(10) unsigned DEFAULT NULL AFTER `cancelled_by`,
  ADD COLUMN `closed_at` datetime DEFAULT NULL AFTER `cancelled_at`,
  ADD CONSTRAINT `fk_purchase_orders_closed_by` FOREIGN KEY (`closed_by`) REFERENCES `users` (`id`);
