# NUSA SPMB

Monorepo aplikasi informasi SPMB SMK Kristen Nusantara Kudus.

## Workspace

- `apps/web`: Next.js full-stack web application.
- `packages/content`: shared, canonical public content contract.

## Development

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

The local site is available at `http://localhost:3000`.

```bash
npm run lint
npm run typecheck
npm run build
```

Admission dates, quotas, requirements, registration links, and school contacts
remain unpublished until verified by the school. This initial release is a
public information site; it does not accept applications or store applicant data.

## Admin website

Open `/admin` to sign in and edit the homepage copy, school logo, cover image,
and program descriptions, topics, and images. Uploaded images must be JPG, PNG,
or WEBP and no larger than 6 MB. Production uploads require the Google Drive
service-account configuration used by the media API.

Configure these server-side environment variables before signing in:

- `ADMIN_USERNAME`: the admin account name.
- `ADMIN_PASSWORD_HASH`: a scrypt hash in `scrypt$<salt>$<hex-hash>` format.
  The hash is generated with Node.js `scryptSync(password, salt, 64)`.
- `ADMIN_SESSION_SECRET`: a private random secret of at least 32 characters.

For local development, provide the variables to the Next.js server process.
Do not commit passwords, password hashes, or session secrets to the repository.

Example PowerShell setup for a local session:

```powershell
$securePassword = Read-Host "Password admin" -AsSecureString
$env:ADMIN_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password
$env:ADMIN_USERNAME = "admin"
$env:ADMIN_PASSWORD_HASH = node -e "const c=require('node:crypto'),s=c.randomBytes(16).toString('hex');process.stdout.write(['scrypt',s,c.scryptSync(process.env.ADMIN_PASSWORD,s,64).toString('hex')].join(String.fromCharCode(36)))"
Remove-Item Env:ADMIN_PASSWORD
$env:ADMIN_SESSION_SECRET = node -p "require('node:crypto').randomBytes(32).toString('base64url')"
npm run dev
```

Set the generated hash and session secret in the hosting provider's protected
environment-variable settings for deployment; do not reuse development secrets.