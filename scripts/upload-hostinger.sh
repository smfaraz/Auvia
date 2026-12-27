#!/usr/bin/env bash
# Uploads dist-hostinger over an encrypted connection. Used by .github/workflows/hostinger.yml.
# It never deletes anything on the server, so auvia-config.php and other files there are safe.
set -euo pipefail

if [ -z "${FTP_HOST:-}" ] || [ -z "${FTP_USER:-}" ] || [ -z "${LFTP_PASSWORD:-}" ]; then
  echo "::error::Not uploaded: add HOSTINGER_FTP_HOST, HOSTINGER_FTP_USER and HOSTINGER_FTP_PASSWORD in the repository's Actions secrets."
  exit 1
fi
command -v lftp >/dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq lftp; }

# Hostinger shows only the server's IP number, but its security certificate is for *.hstgr.io.
# Giving the number a name of that kind, on this build machine only, lets the certificate be fully checked.
if [[ "$FTP_HOST" =~ ^[0-9.]+$ ]]; then
  echo "$FTP_HOST auvia-upload.hstgr.io" | sudo tee -a /etc/hosts >/dev/null
  FTP_HOST=auvia-upload.hstgr.io
fi

connect="set cmd:fail-exit yes; set ftp:ssl-force yes; set ftp:ssl-protect-data yes; set ssl:verify-certificate yes; set net:timeout 30; set net:max-retries 3; open --env-password -u '$FTP_USER' 'ftp://$FTP_HOST'"

# The login opens either in public_html or one folder above it. Stop if neither holds the Auvia website.
is_site() { lftp -c "$connect; cls -1 $1/api/_common.php" >/dev/null 2>&1; }
lftp -c "$connect; cls -1" >/dev/null || { echo "::error::Could not log in to Hostinger. Check the three secrets."; exit 1; }
if is_site public_html; then target=public_html
elif is_site .; then target=.
else echo "::error::Not uploaded: the Auvia website was not found on this server."; exit 1; fi

# New scripts and images first, then the pages that use them, so visitors never get a half-updated page.
lftp -c "$connect; mirror -R --no-perms --parallel=4 dist-hostinger/assets $target/assets; mirror -R --no-perms --parallel=4 --exclude-glob assets/ dist-hostinger $target"
echo "Uploaded to Hostinger."
