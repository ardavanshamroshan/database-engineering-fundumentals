---
layout: home
markdownStyles: false
intro:
  name: Database Engineering
  text: Can a transfer lose money?
  tagline: I use four SQL labs to explore transactions, indexes, concurrency and replication. Roll back a transfer and check both balances.
  actions:
    - theme: brand
      text: Start the free labs
      link: /fundamentals/
    - theme: alt
      text: View SQL on GitHub
      link: https://github.com/ardavanshamroshan/database-engineering-fundumentals/tree/main/docs-site/public/labs
groups:
- name: Transactions and indexes
  tab: Queries
  count: 2
- name: Concurrent writes
  tab: Concurrency
  count: 1
- name: Replication
  tab: Replication
  count: 1
shortcuts:
- - Transactions
  - Roll back a transfer
  - /fundamentals/02-acid
  - 0
- - Indexes
  - Read a query plan
  - /fundamentals/04-indexing
  - 2
- - Concurrency
  - Reserve a seat
  - /fundamentals/08-concurrency
  - 1
- - SQL files
  - View on GitHub
  - https://github.com/ardavanshamroshan/database-engineering-fundumentals/tree/main/docs-site/public/labs
  - 4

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
