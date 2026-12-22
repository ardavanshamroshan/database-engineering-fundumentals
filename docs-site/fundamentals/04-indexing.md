# Find 40 unpaid invoices

One customer has 60 invoices among 60,000. Every third invoice is paid. Predict how many rows the first plan scans to return the 40 unpaid ones.

Run the script in an empty PostgreSQL practice session. It creates a temporary table and rolls back the experiment.

```sql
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
```

## Read the evidence

The first plan normally shows a sequential scan with **59,960 rows removed by the filter**. The partial index stores entries for unpaid invoices only. PostgreSQL can use the customer ID to locate candidates and then fetch the matching rows. Look for an index scan or a bitmap index scan beneath a bitmap heap scan.

Compare the actual row counts and buffers. Both plans should produce **40 rows**. Timings vary with caching, hardware and planner choices.

## Change one input

Remove the customer filter from both queries. Now 40,000 rows qualify. When most table pages have to be visited, a sequential scan can be cheaper. The index also costs space and work when invoices change.

[SQL file](https://github.com/ardavanshamroshan/database-engineering-fundumentals/blob/main/docs-site/public/labs/indexing.sql) · [Next exercise on concurrency](/fundamentals/08-concurrency)
