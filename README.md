# FORGECAST

PHP 8.2, MariaDB/MySQL, and vanilla JavaScript inventory/POS application for XAMPP.

## Local setup

1. Copy `.env.example` to `.env` and provide the database and mail credentials. `.env` is ignored by Git.
   Set `FORGECAST_APP_URL` to the public base URL used in account activation emails (for local XAMPP: `http://forgecast.local`).
2. Create the database named by `FORGECAST_DB_NAME`.
3. For a new, empty database, run `C:\xampp\php\php.exe api\setup\install.php` from this project directory. The installer is CLI-only, refuses non-empty databases, and prints a generated initial administrator password when none is configured. `--force` is destructive and should only be used when intentionally rebuilding a disposable database.
4. For an existing database that predates migration tracking, run `C:\xampp\php\php.exe database\migrate.php --baseline-existing` once. For later releases, run `C:\xampp\php\php.exe database\migrate.php`.
5. Configure the local Apache virtual host below, then open `http://forgecast.local/`.

Do not open the HTML files through `file://`. Browser requests and redirects use the configured web origin. For another local hostname, set `window.FORGECAST_APP_URL` before `JS/api.js`, or update the shared fallback in `JS/api.js`.

### Local Apache virtual host

Add `127.0.0.1 forgecast.local` to the Windows hosts file and make this project the *first* `*:80` virtual host, so it also answers whatever address the router gave this PC:

```apache
# Forgecast, and the host that answers an address no other host here names
<VirtualHost *:80>
    ServerName forgecast.local
    DocumentRoot "C:/xampp/htdocs/Forgecast"
    DirectoryIndex login.html

    <Directory "C:/xampp/htdocs/Forgecast">
        AllowOverride All
        Require local
        Require ip 192.168.0.0/16 10.0.0.0/8 172.16.0.0/12
    </Directory>
</VirtualHost>

# XAMPP's own pages, named so they answer http://localhost/ only
<VirtualHost *:80>
    ServerName localhost
    DocumentRoot "C:/xampp/htdocs"

    <Directory "C:/xampp/htdocs">
        AllowOverride All
        Require local
    </Directory>
</VirtualHost>
```

Drop the `Require ip` line for a single-machine install: `Require local` alone limits the host to this computer, and `forgecast.local` is a name only this computer knows.

A link sent by email - confirming a new address, or resetting a password - is opened on whatever device the person reads mail on, so `FORGECAST_APP_URL` must be an address that device can reach:

- serve the app from the first `*:80` host rather than binding a host to the address. `Listen 80` already binds every address, so an address in a `<VirtualHost>` only selects which host answers: the day DHCP hands out a different address, Apache still starts, that host silently stops matching, the request falls through to XAMPP's local-only dashboard, and the device gets a 403 that explains nothing. A host that names no address needs no change when the address does;
- set `FORGECAST_APP_URL` to the address the device can reach, such as `http://192.168.1.10`, and reserve that address on the router, because links already sent name the old one;
- allow inbound TCP 80 for the local subnet only (`netsh advfirewall firewall add rule name="Forgecast (Apache HTTP 80) LAN" dir=in action=allow protocol=TCP localport=80 remoteip=localsubnet`), and check the network's Windows profile, since a rule bound to Private does not apply on a network Windows classes as Public. Windows classes each network the first time it is joined, so joining a different one - another band of the same router counts - starts it as Public and the profile has to be set again;
- keep anything else under the document root off the network. XAMPP already limits its dashboard, phpMyAdmin and webalizer to the local machine;
- check for a `Block` rule on `httpd.exe` left by a dismissed Windows prompt. A block rule beats an allow rule, so the port looks open and nothing gets through.

That firewall rule, not the `Require ip` list, is what limits who can reach the app: the list only keeps it off a routable public address if this PC ever gets one.

When the server answers locally but a phone does not reach it, check the phone too: Android's Private DNS, when set to a provider rather than Off or Automatic, resolves names through that provider only and cannot see a name on this network. A bare address avoids it. A device that saved an older `http://<address>/Forgecast/...` link is asking for a path this host does not have, so the host answers it with a redirect rather than a 404.

Do not use `Require all granted` on an untrusted network.

The canonical clean-install schema is `database/schema.sql`. Historical migrations are retained for deployed databases and must not be replayed on top of the clean-install schema.

## Frontend structure

- `JS/api.js` owns same-origin API transport and CSRF headers.
- `css/admin.css` is the single stylesheet for `dashboard_admin.html`; `css/cashier.css` (with the shared `css/design-system.css`) covers `dashboard_cashier.html`, and `css/login.css` covers the sign-in and account-recovery pages. The earlier `admin-base`/`admin-components`/`admin-reports`/`admin-theme` split was superseded by `admin.css` and has been removed.
- HTML pages load css/js with a content-hash `?v=<hash>` query string so browsers never serve a stale cached copy after an edit. After changing any `css/*.css` or `JS/*.js` file, run `powershell -ExecutionPolicy Bypass -File scripts\bump-asset-versions.ps1` to resync every reference before committing; `scripts\check.ps1` fails the build if a reference is stale.
- PHPMailer 7.1.1 is vendored under `lib/phpmailer` so local XAMPP installs do not require Composer. If a Composer-managed copy is preferred (for example, to receive PHPMailer security updates via `composer update`), run `composer install`; `api/config/mailer.php` automatically prefers `vendor/autoload.php` when it exists and otherwise falls back to the vendored copy.
- Store, receipt, stock, and sign-in settings are shared through the single-row `store_settings` table. Store logos are saved under `uploads/store`; only their relative paths are stored in the database.
- Server-side errors are written as structured JSON lines under `storage/logs/app-YYYY-MM-DD.log` (size-rotated, kept out of Git) via `forgecast_log()` in `api/config/logger.php`, in addition to the existing `error_log()`/Apache error log output.

## System backups

Authenticated administrators can create, download, delete, and restore backups under `Settings > Backup & Restore`. A backup is a `.tar.gz` package containing a MySQL dump, uploaded store files, and a manifest with integrity checksums. `.env` and mail/database credentials are intentionally excluded.

Generated packages are kept under `storage/backups` and blocked from direct web access. Download important backups to a separate device or secured cloud location; a backup stored only on the application computer is not sufficient protection. Restore requires the current administrator password, validates the package and checksums, creates a safety backup, restores the data, then invalidates all active sessions.

XAMPP binaries are detected automatically. Non-XAMPP deployments may define `FORGECAST_MYSQLDUMP_PATH` and `FORGECAST_MYSQL_PATH` in `.env`.

## Product CSV imports

Administrators can import new products from the Products page using the downloadable CSV template. The server previews and validates the complete file before enabling import; imports are all-or-nothing and never update existing products.

Categories, units, and suppliers in the CSV must already be active master records. Product codes are generated by the server. An optional opening quantity is entered in purchase units, converted to selling units, and recorded as a `CSV_IMPORT` opening balance in Inventory Movements without creating a purchase record. Files are limited to 5 MB and 1,000 product rows.

## Procurement and stock receiving

Stock replenishment follows one workflow: create a draft purchase order, submit it to the supplier, then record full or partial deliveries under Stock Receiving. Confirmed receipts update product stock, purchase costs, purchase history, and stock history in one database transaction.

The former direct-restock flow has been removed. Stock Receiving is the operational queue for purchase orders awaiting delivery, Inventory Movements is the item-level stock audit trail, and Purchase Reports summarizes posted receiving records and their actual purchase costs.

## Security notes

- Never commit `.env`, SMTP app passwords, database passwords, generated temporary passwords, or logs.
- Revoke any credential that was committed before this cleanup; removing it from the latest file does not remove it from Git history.
- Serve production traffic over HTTPS, set `FORGECAST_APP_URL` to the HTTPS URL, then set `FORGECAST_FORCE_HTTPS=1`. HTTPS responses include HSTS and session cookies receive the `Secure` flag. For a store LAN with XAMPP, follow `docs/LAN-HTTPS.md`.
- Asking a signed-in user for their password again (email, phone, password and MFA changes) allows five wrong answers per 15 minutes.
- Signed-in sessions use both the configurable inactivity timeout and an absolute lifetime controlled by `FORGECAST_SESSION_ABSOLUTE_MINUTES` (480 minutes by default).
- MFA uses an authenticator app (TOTP, RFC 6238), so it works on a LAN with no internet: administrators turn it on under Settings > Security. It is for administrators only; a cashier signs in at the counter with a password alone. Setup shows a QR code drawn in the browser, and 10 one-use backup codes (stored hashed). Codes allow one 30-second step of clock drift, cannot be reused, and a sign-in gets five tries. The authenticator secrets are encrypted with the key in `FORGECAST_MFA_KEY` or, when that is unset, `storage/mfa.key` (created on first use). Back that key up with the database: without it every authenticator must be set up again.
- An administrator's Reset in User Accounts issues a temporary password and also turns the user's authenticator app off, which covers a lost phone. If the only administrator is locked out, run `C:\xampp\php\php.exe scripts\reset_account.php <username>` on the server PC: it prints a 24-hour temporary password, turns MFA off, re-enables the account and logs the recovery. The script refuses to run from the web.
- New and changed account passwords use Argon2id when available, accept 15-128 character passphrases, and transparently upgrade older password hashes after a successful login.
- Forgotten-password OTPs are sent by email to verified administrator accounts only (this needs the SMTP settings and an internet connection), rate-limited by account identifier and IP address. Cashiers ask an administrator for a reset. Email and contact number are optional for cashiers; administrators keep an email.
- A signed-in user changing Gmail must confirm a one-time link sent to the new address within 60 minutes. The current Gmail remains active for sign-in and password recovery until confirmation; confirming the new Gmail verifies it, invalidates the link, signs out existing sessions, and sends a security notice to the old Gmail.
- New accounts are created with a generated temporary password, shown to the administrator once at creation, valid for 24 hours, and required to be changed at first sign-in. An emailed activation-link flow was built for this but never reachable: no code path ever issued a token, so it has been removed rather than left as a claim the application does not honour.
- Account and expense records are archived/voided rather than physically deleted when audit history must be retained.
- Settings updates require an authenticated admin, are validated server-side, and are written to the activity log. Cashier receipts read the same shared settings.
- The activity log is for administrative and security events (settings, accounts, archive/restore, backups, sign-in activity) — low-volume actions that have no dedicated record of their own. Individual sales are deliberately **not** logged there: they are already the authoritative, never-deleted rows in `sales`/`sale_items` and are surfaced with discounts, reasons, and cashier names by the Transactions page and Sales Reports. Logging every sale would make routine transactions 95%+ of the table and bury the events the log exists to surface.

## Verification

Run `powershell -ExecutionPolicy Bypass -File scripts\check.ps1` before committing. It checks PHP syntax, sales-forecast, product-import and authentication-security tests, forbidden security patterns, login account-enumeration responses, runtime DDL, missing local assets, duplicate HTML IDs, missing API endpoints, stale `getElementById` references, stale asset-version query strings, and removed procurement UI stubs. It shells out to `rg` (ripgrep) for several checks; install it and put it on `PATH` if a run fails with `rg: command not found`. Test sales, returns, purchase orders, partial/full stock receiving, stock adjustments, account roles, OTP delivery, expenses, backup restore, and CSV imports against a non-production database before deployment.
