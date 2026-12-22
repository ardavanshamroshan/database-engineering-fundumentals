# Two buyers, one seat

Open two sessions connected to the same disposable PostgreSQL practice database. Use a new database with no table called `course_seat_84`. Commit the setup before starting the competing transactions.

## Session A

```sql
CREATE TABLE course_seat_84 (id integer PRIMARY KEY, buyer text);
INSERT INTO course_seat_84 VALUES (1, NULL);
BEGIN ISOLATION LEVEL READ COMMITTED;
UPDATE course_seat_84 SET buyer = 'A'
WHERE id = 1 AND buyer IS NULL RETURNING buyer;
```

Leave the transaction open. A has changed the row and holds its lock.

## Session B

```sql
BEGIN ISOLATION LEVEL READ COMMITTED;
UPDATE course_seat_84 SET buyer = 'B'
WHERE id = 1 AND buyer IS NULL RETURNING buyer;
```

B waits. Return to A and run `COMMIT;`. PostgreSQL checks B’s condition again against the updated row. The seat has a buyer, so B gets **UPDATE 0**. The application should report that the seat is unavailable.

In B, run `COMMIT;` followed by `SELECT * FROM course_seat_84;`. The buyer is A.

## Try a rollback

Reset the seat with `UPDATE course_seat_84 SET buyer = NULL WHERE id = 1;` outside any transaction. Repeat the two transactions starting at BEGIN. This time roll back A. B should receive one row and can commit. When both sessions finish, remove the practice table you created with `DROP TABLE course_seat_84;`.

[Next exercise on replication](/fundamentals/09-replication)
