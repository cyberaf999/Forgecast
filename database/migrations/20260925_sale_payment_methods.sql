-- A sale is paid one way, and the counter should be able to say which. Until
-- now every sale was cash, which is what the existing rows become.
--
-- The reference is whatever the method leaves behind: a GCash reference, a bank
-- transaction number, the last digits of a card. It stays optional.
ALTER TABLE sales
    ADD COLUMN payment_method ENUM('cash','gcash','card','bank_transfer') NOT NULL DEFAULT 'cash' AFTER total_amount,
    ADD COLUMN payment_reference VARCHAR(60) NULL AFTER payment_method;

-- A refund goes back the way the sale came in, so the return records it too.
ALTER TABLE returns
    ADD COLUMN refund_method ENUM('cash','gcash','card','bank_transfer') NOT NULL DEFAULT 'cash' AFTER total_return_amount;

UPDATE returns r
    JOIN sales s ON s.id = r.sale_id
    SET r.refund_method = s.payment_method;

-- Which methods the Point of Sale offers. Bank transfer is in the list above so
-- it can be switched on later without another migration; the store starts with
-- the three it actually takes.
ALTER TABLE store_settings
    ADD COLUMN payment_methods VARCHAR(120) NOT NULL DEFAULT 'cash,gcash,card' AFTER max_discount_percent;
