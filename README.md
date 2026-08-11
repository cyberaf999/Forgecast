# FORGECAST

PHP 8.2, MariaDB/MySQL, and vanilla JavaScript inventory/POS application for XAMPP.

## Local setup

1. Copy `.env.example` to `.env` and provide the database and mail credentials. `.env` is ignored by Git.
   Set `FORGECAST_APP_URL` to the public base URL used in account activation emails (for local XAMPP: `http://forgecast.local`).
2. Create the database named by `FORGECAST_DB_NAME`.
3. For a new, empty database, run `C:\xampp\php\php.exe api\setup\install.php` from this project directory. The installer is CLI-only, refuses non-empty databases, and prints a generated initial super-admin password when none is configured. `--force` is destructive and should only be used when intentionally rebuilding a disposable database.
4. For an existing database that predates migration tracking, run `C:\xampp\php\php.exe database\migrate.php --baseline-existing` once. For later releases, run `C:\xampp\php\php.exe database\migrate.php`.
5. Configure the local Apache virtual host below, then open `http://forgecast.local/`.

Do not open the HTML files through `file://`. Browser requests and redirects use the configured web origin. For another local hostname, set `window.FORGECAST_APP_URL` before `JS/api.js`, or update the shared fallback in `JS/api.js`.

### Local Apache virtual host

Add `127.0.0.1 forgecast.local` to the Windows hosts file and point an Apache virtual host at this project directory:

```apache
<VirtualHost *:80>
    ServerName forgecast.local
    DocumentRoot "C:/xampp/htdocs/Forgecast"
    DirectoryIndex login.html

    <Directory "C:/xampp/htdocs/Forgecast">
        AllowOverride All
        Require local
    </Directory>
</VirtualHost>
```

`Require local` intentionally limits this virtual host to the same computer. For LAN/mobile testing, use a separate development virtual host bound to the laptop's LAN address, allow only the private subnet, set `FORGECAST_APP_URL` to that reachable HTTP address, and allow Apache through the private-network firewall. Do not use `Require all granted` on an untrusted network.

The canonical clean-install schema is `database/schema.sql`. Historical migrations are retained for deployed databases and must not be replayed on top of the clean-install schema.

## Frontend structure

- `JS/api.js` owns same-origin API transport and CSRF headers.
- `css/admin-base.css` contains the original layout and shared admin primitives.
- `css/admin-reports.css` contains report and product workflow styling.
- `css/admin-components.css` contains dashboard, supplier, settings, and modal components.
- `css/admin-theme.css` contains stock history, light-theme overrides, security controls, notifications, and expenses.
- PHPMailer 7.1.1 is vendored under `lib/phpmailer` so local XAMPP installs do not require Composer.

## Security notes

- Never commit `.env`, SMTP app passwords, database passwords, generated temporary passwords, or logs.
- Revoke any credential that was committed before this cleanup; removing it from the latest file does not remove it from Git history.
- Serve production traffic over HTTPS so session cookies receive the `Secure` flag.
- Password recovery for active admin and cashier accounts sends OTPs to the registered Gmail and is rate-limited by account identifier and IP address. Gmail verification is not required for password-reset delivery.
- A signed-in user changing Gmail must confirm a one-time link sent to the new address within 60 minutes. The current Gmail remains active for sign-in and password recovery until confirmation; confirming the new Gmail verifies it, invalidates the link, signs out existing sessions, and sends a security notice to the old Gmail.
- New accounts receive a one-time activation link that expires after 24 hours. Completing activation confirms the registered Gmail and lets the user create the initial password. Administrators can resend the link or issue a temporary-password fallback.
- Account and expense records are archived/voided rather than physically deleted when audit history must be retained.

## Verification

Run `powershell -ExecutionPolicy Bypass -File scripts\check.ps1` before committing. It checks PHP syntax, forbidden security patterns, runtime DDL, missing local assets, duplicate HTML IDs, and stale `getElementById` references. Test sales, returns, stock, account roles, OTP delivery, and expenses against a non-production database before deployment.
