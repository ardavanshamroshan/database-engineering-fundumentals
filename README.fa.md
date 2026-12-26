<div align="center">
  <img src=".github/readme/banner.png" alt="Database Engineering Fundamentals" width="100%">
</div>

<p align="center"><a href="README.md">English</a> · <a href="https://ardavanshamroshan.github.io/database-engineering-fundumentals/fa/">معرفی فارسی دوره</a> · <a href="https://ardavanshamroshan.github.io/system-design/fa/database/transactions-acid">درس فارسی تراکنش‌ها</a></p>

<h1 dir="rtl" lang="fa">مبانی مهندسی پایگاه داده</h1>

<p dir="rtl" lang="fa">این چهار تمرین SQL را برای بررسی تراکنش‌ها، ایندکس‌گذاری، دسترسی هم‌زمان و تکثیر داده آماده کردم. در تمرین اول، انتقال وجه را پس از برداشت از حساب اول متوقف می‌کنیم. قبل از اجرای دستور بازگشت، مجموع موجودی دو حساب را پیش‌بینی کنید.</p>

<h2 dir="rtl" lang="fa">لغو انتقال وجه</h2>

<p dir="rtl" lang="fa">در یک نشست تمرینی تازه در SQLite یا PostgreSQL، همهٔ این دستورها را در همان اتصال اجرا کنید.</p>

```sql
CREATE TEMP TABLE demo_accounts (id INTEGER PRIMARY KEY, balance INTEGER);
INSERT INTO demo_accounts VALUES (1, 50), (2, 20);

BEGIN;
UPDATE demo_accounts SET balance = balance - 10 WHERE id = 1;
SELECT SUM(balance) FROM demo_accounts;
ROLLBACK;

SELECT id, balance FROM demo_accounts ORDER BY id;
```

<p dir="rtl" lang="fa">در تمرین‌های بعدی، برنامهٔ اجرای کوئری ۴۰ فاکتور را مقایسه کنید، آخرین صندلی را از دو نشست رزرو کنید و ببینید چرا نسخهٔ ثانویهٔ پایگاه داده گاهی موجودی قبلی را نشان می‌دهد. متن اصلی تمرین‌ها انگلیسی است.</p>
