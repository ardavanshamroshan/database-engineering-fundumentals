# Why does a paid invoice still look unpaid?

A checkout writes to a primary database. The confirmation page reads from an asynchronous replica. Trace invoice 42 through the following events.

| Time | Primary | Replica |
| --- | --- | --- |
| 10:00:00 | Unpaid | Unpaid |
| 10:00:01 | Payment committed | Unpaid |
| 10:00:02 | Paid | Confirmation reads unpaid |
| 10:00:04 | Paid | Payment replayed |

## Make a decision

Should the application ask the customer to pay again at 10:00:02?

<details><summary>Check the answer</summary>

No. The replica is behind. Read this checkout’s confirmation from the primary in a fresh transaction, or return the committed result directly. A retry should reuse the original payment key. A fixed two-second delay would still be too short in this example.

</details>

For a reporting dashboard, a small delay may be acceptable. For checkout, record which operation succeeded and distinguish a pending confirmation from a failed payment.

## Change the constraint

Suppose the primary becomes unavailable after the commit. Show a pending state while reconciling the payment. A replica that has yet to apply the write cannot tell you that the payment failed.

Continue with the [notification redelivery lab](https://ardavanshamroshan.github.io/system-design/labs/notification) or [return to the database track](/fundamentals/).
