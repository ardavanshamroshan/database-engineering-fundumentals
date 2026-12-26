<div align="center">
  <img src=".github/readme/banner.png" alt="Database Engineering Fundamentals" width="100%">
</div>

# Database Engineering Fundamentals

I put together four SQL labs to study how a database behaves when a transfer stops midway, a query needs an index, two buyers compete for one seat or a replica falls behind. Start with one question. If the application stops between a debit and a credit, what happens to the money?

[Read the ACID lesson](https://ardavanshamroshan.github.io/database-engineering-fundumentals/fundamentals/02-acid) · [Browse the syllabus](https://ardavanshamroshan.github.io/database-engineering-fundumentals/fundamentals/) · [مرور فارسی تراکنش‌ها](https://ardavanshamroshan.github.io/system-design/fa/database/transactions-acid) · [معرفی فارسی](README.fa.md)

## Try a rollback in two minutes

Use a fresh SQLite or PostgreSQL practice session. Run the whole block in the same connection. The table lasts only for that session.

```sql
CREATE TEMP TABLE demo_accounts (id INTEGER PRIMARY KEY, balance INTEGER);
INSERT INTO demo_accounts VALUES (1, 50), (2, 20);

BEGIN;
UPDATE demo_accounts SET balance = balance - 10 WHERE id = 1;
SELECT SUM(balance) FROM demo_accounts;
ROLLBACK;

SELECT id, balance FROM demo_accounts ORDER BY id;
```

The unfinished transfer totals **60** inside the transaction. Rolling back restores **50** and **20**. Now try the successful path in the same session.

```sql
BEGIN;
UPDATE demo_accounts SET balance = balance - 10 WHERE id = 1;
UPDATE demo_accounts SET balance = balance + 10 WHERE id = 2;
COMMIT;

SELECT id, balance FROM demo_accounts ORDER BY id;
```

You should see **40** and **30**. Both changes committed together and the total is still **70**. What would happen if you committed just the first update? The transaction protects the group of statements you supply. The application still has to include both sides of the transfer.

## More free labs

[Compare query plans](docs-site/fundamentals/04-indexing.md) · [Reserve the last seat](docs-site/fundamentals/08-concurrency.md) · [Trace replica lag](docs-site/fundamentals/09-replication.md)

Run the [transfer](docs-site/public/labs/transfer.sql) and [indexing](docs-site/public/labs/indexing.sql) scripts in fresh practice sessions. Each lab includes expected results.

## Continue learning

1. [ACID and PostgreSQL](docs-site/fundamentals/02-acid.md) explores what happens when a session ends without committing.
2. [Transactions in System Design](https://ardavanshamroshan.github.io/system-design/database/transactions-acid) connects database guarantees with application behavior.
3. The [syllabus](https://ardavanshamroshan.github.io/database-engineering-fundumentals/fundamentals/) lists the four free exercises.

## Preview the public site

From the repository root, use Node.js and npm.

```bash
cd docs-site
npm ci
npm run docs:dev
```

Open the address printed by VitePress. Stop the server and run `npm run docs:build` to check the static site.
