# HTTPS on the store LAN (XAMPP)

Forgecast runs on the store's own network. Over plain HTTP, anyone on the same
network (the shop Wi-Fi included) can read passwords and session cookies as
they travel. HTTPS encrypts that traffic. The application is ready for it; what
remains is setting up the server PC, once.

This is optional on a wired network that only staff devices use. Do it first
if the Wi-Fi the POS uses is shared with customers or other businesses.

## 1. Give the server PC a fixed address

In the router (or in Windows network settings), reserve a fixed IP for the
server PC, for example `192.168.1.10`. The certificate names this address, so
it must not change.

## 2. Make a certificate for that address

Open a terminal in `C:\xampp\apache` and run (replace the IP):

```bat
bin\openssl.exe req -x509 -newkey rsa:2048 -sha256 -days 825 -nodes ^
  -keyout conf\ssl.key\forgecast.key -out conf\ssl.crt\forgecast.crt ^
  -subj "/CN=Forgecast POS" ^
  -addext "subjectAltName=IP:192.168.1.10,DNS:localhost" ^
  -config conf\openssl.cnf
```

The certificate lasts about two years (825 days); repeat this step before it
runs out.

## 3. Point Apache at it

In `C:\xampp\apache\conf\extra\httpd-ssl.conf`, inside the
`<VirtualHost _default_:443>` block, set:

```apache
DocumentRoot "C:/xampp/htdocs"
SSLCertificateFile "conf/ssl.crt/forgecast.crt"
SSLCertificateKeyFile "conf/ssl.key/forgecast.key"
```

Restart Apache from the XAMPP Control Panel. Allow port 443 through Windows
Firewall for private networks if Windows asks.

## 4. Trust the certificate on each device

Copy `forgecast.crt` to every counter PC and phone that opens Forgecast and
install it as a trusted root certificate:

- Windows: double-click the file > Install Certificate > Local Machine >
  "Trusted Root Certification Authorities".
- Android: Settings > Security > Encryption & credentials > Install a
  certificate > CA certificate.

Without this the browser shows a warning page on every visit.

## 5. Turn it on in Forgecast

In the project's `.env`:

```ini
FORGECAST_APP_URL=https://192.168.1.10/Forgecast
FORGECAST_FORCE_HTTPS=1
```

From then on, plain HTTP addresses redirect to HTTPS, session cookies are sent
only over HTTPS, and browsers remember to use HTTPS (HSTS). Open
`https://192.168.1.10/Forgecast/login.html` from a counter PC to check that
there is no warning.

To undo: set `FORGECAST_FORCE_HTTPS=0`. Browsers that already saw the HSTS
header keep using HTTPS for a year, so keep the certificate in place.
