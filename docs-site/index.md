---
layout: home
markdownStyles: false
intro:
  name: Database Engineering
  text: Can a transfer lose money?
  tagline: Follow two balances through a rollback, read a query plan and watch two buyers compete for the last seat.
  actions:
    - theme: brand
      text: Start the free labs
      link: /fundamentals/
    - theme: alt
      text: View SQL on GitHub
      link: https://github.com/ardavanshamroshan/database-engineering-fundumentals/tree/main/docs-site/public/labs
lessons:
  - title: Transactions
    details: Stop a transfer after one debit. Predict the total and verify it after rollback.
    link: /fundamentals/02-acid
  - title: Indexes
    details: Use EXPLAIN ANALYZE to compare two plans for the same 40 invoices.
    link: /fundamentals/04-indexing
  - title: Concurrency
    details: Use two PostgreSQL sessions to see why only one reservation succeeds.
    link: /fundamentals/08-concurrency
  - title: Replication
    details: Trace an old balance to a delayed replica and choose where to read after a write.
    link: /fundamentals/09-replication
---
