# Teraplus Solutions — Deployment Guide

Production site: **https://teraplus.net**

## Stack ($0)

- **Hosting:** Vercel Hobby (free)
- **DNS:** Cloudflare (your account)
- **Repo:** `teraplussolutions/Teraplus` → https://github.com/teraplussolutions/Teraplus.git
- **Vercel project name:** `teraplus-website`

No environment variables required. Contact is mailto/tel only — no Resend or API keys.

---

## 1. GitHub

```powershell
cd C:\Users\ADMIN\Desktop\TeraPlus\website
git remote add origin https://github.com/teraplussolutions/Teraplus.git
git add -A
git commit -m "feat: Teraplus Solutions marketing website"
git push -u origin main
```

Create the repository on GitHub first if it does not exist.

---

## 2. Vercel

1. Log in to Vercel (teraplussolutions account).
2. **Add New Project** → Import `teraplussolutions/teraplus-website`.
3. Project name: **`teraplus-website`**
4. Framework: **Next.js** (auto-detected).
5. Deploy.

**Live preview:** https://teraplus-website.vercel.app

### Domains

In Vercel project **Settings → Domains**, add:

- `teraplus.net`
- `www.teraplus.net`

Vercel will show verification status once DNS is configured.

---

## 3. Cloudflare DNS (you configure)

In Cloudflare for **teraplus.net**, add or update:

| Type  | Name | Content              | Proxy        |
|-------|------|----------------------|--------------|
| A     | `@`  | `76.76.21.21`        | DNS only (grey cloud) recommended |
| CNAME | `www`| `cname.vercel-dns.com` | DNS only   |

**Important:** Do not remove existing MX or email records.

SSL/TLS mode: **Full (strict)** after Vercel certificate is active.

---

## 4. Post-deploy checks

- [ ] https://teraplus.net/en loads
- [ ] Language switcher works (8 locales)
- [ ] Contact links: `help@teraplus.net`, `legal@teraplus.net`, both phone numbers
- [ ] All 27 service pages render
- [ ] Projects filter works
- [ ] Hard refresh after deploy for UI changes (Ctrl+Shift+R)

---

## Local development

```powershell
npm install
npm run dev
```

Open http://localhost:3000/en

Regenerate service/project banner images:

```powershell
npm run images
```

Build for production:

```powershell
npm run build
npm start
```
