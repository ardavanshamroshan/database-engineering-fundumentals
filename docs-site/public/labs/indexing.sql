BEGIN;
CREATE TEMP TABLE invoices_lab AS
SELECT n AS id, n % 1000 AS customer_id, n % 3 = 0 AS paid
FROM generate_series(1, 60000) AS n;
ANALYZE invoices_lab;

EXPLAIN (ANALYZE, BUFFERS)
SELECT id FROM invoices_lab WHERE customer_id = 42 AND NOT paid;

CREATE INDEX unpaid_customer ON invoices_lab (customer_id) WHERE NOT paid;
ANALYZE invoices_lab;
EXPLAIN (ANALYZE, BUFFERS)
SELECT id FROM invoices_lab WHERE customer_id = 42 AND NOT paid;
SELECT count(*) AS matching_invoices FROM invoices_lab
WHERE customer_id = 42 AND NOT paid;
ROLLBACK;
