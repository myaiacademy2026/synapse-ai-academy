# Synapse — Supabase + GitHub Pages setup

## 1. Create a Supabase project
1. Go to https://supabase.com and create a new project.
2. Open **SQL Editor → New query**.
3. Paste the contents of `supabase/schema.sql` and run it.
   This creates the `user_progress` table with Row Level Security so each user can only read/write their own progress.

## 2. Enable email signup
1. In Supabase go to **Authentication → Providers** and make sure **Email** is enabled.
2. In **Authentication → Settings**:
   - To let users sign in immediately, turn **Confirm email** OFF.
   - If you leave it ON, users must click the confirmation email before signing in (the app already handles this and shows the right message).

## 3. Add your project keys
Supabase's newer dashboard has no **Settings → API** page. Use one of these paths:

**Easiest — Connect dialog**
1. Open your Supabase project.
2. Click **Connect** near the top right.
3. Select a framework (or leave the default).
4. You'll see the **Project URL** and the **publishable key** (`sb_publishable_...`) ready to copy.

**Or — API Keys page**
1. Go to **Project Settings → API Keys**.
2. Copy the **publishable key** (`sb_publishable_...`). A legacy `anon` key also works.
3. The **Project URL** is shown in the Connect dialog, or under **Project Settings → General**.

Then open `config.js` in this repo and replace:

```js
window.SYNAPSE_SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
window.SYNAPSE_SUPABASE_ANON_KEY = 'YOUR-ANON-KEY';
```

Use the **publishable key** (`sb_publishable_...`), not the secret key (`sb_secret_...`). The publishable key is safe to commit — Supabase RLS protects the data. Never put a secret/service_role key in this file.

## 4. Push to GitHub
```bash
git init
git add .
git commit -m "Synapse AI Academy"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## 5. Enable GitHub Pages
1. In your GitHub repo go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` will publish the site.
4. Your site will be available at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

## 6. Email delivery and sender
Supabase's default SMTP sends from `noreply@mail.app.supabase.io` and only to email addresses belonging to your Supabase organization members. For public signups you should configure custom SMTP.

The `From` address cannot be `...@myaiacademy2026.github.io` because GitHub Pages does not send email and you do not control that domain's mail. You need a domain you own and an email provider.

1. Buy/use a domain you control, e.g. `myaiacademy.com`.
2. Sign up with an SMTP provider such as Resend, SendGrid, Postmark, AWS SES or Brevo.
3. Verify your domain in that provider and set up SPF, DKIM and DMARC.
4. In Supabase go to **Authentication → SMTP** and enable custom SMTP.
5. Enter the provider's SMTP host, port, username and password.
6. Set the sender name (e.g. `Synapse Academy`) and sender address (e.g. `no-reply@myaiacademy.com`).

To make the confirmation link return to your GitHub Pages site:
1. Go to **Authentication → URL Configuration**.
2. Set **Site URL** to `https://myaiacademy2026.github.io/synapse-ai-academy/`.
3. Add redirect URL `https://myaiacademy2026.github.io/synapse-ai-academy/**`.

You can also edit the confirmation email content under **Authentication → Email Templates → Confirm signup**.

## Notes
- There are no demo accounts. Anyone signs up with their own email and password.
- Progress (lessons, XP, badges, plan, theme) is saved to Supabase automatically after changes.
- Passwords are never stored in this repo or in localStorage — Supabase handles authentication.
- For custom domains, add a `CNAME` file in the repo root and configure it in GitHub Pages settings.
