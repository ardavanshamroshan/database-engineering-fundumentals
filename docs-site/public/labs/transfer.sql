CREATE TEMP TABLE accounts_lab (
    id integer PRIMARY KEY, balance integer NOT NULL CHECK (balance >= 0)
);
INSERT INTO accounts_lab VALUES (1, 50), (2, 20);
BEGIN;
UPDATE accounts_lab SET balance = balance - 10 WHERE id = 1;
SELECT sum(balance) AS unfinished_total FROM accounts_lab;
ROLLBACK;
SELECT * FROM accounts_lab ORDER BY id;
BEGIN;
UPDATE accounts_lab SET balance = balance - 10 WHERE id = 1;
UPDATE accounts_lab SET balance = balance + 10 WHERE id = 2;
COMMIT;
SELECT * FROM accounts_lab ORDER BY id;
SELECT sum(balance) AS committed_total FROM accounts_lab;
