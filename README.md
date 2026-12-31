# Illustrasuite + Geoveld

One GitHub repo, three Vercel projects, three separate links.

| Folder | What it is | Suggested Vercel project name | Link |
|---|---|---|---|
| `illustrasuite/` | Illustrasuite website | `illustrasuite` | https://illustrasuite.vercel.app |
| `geoveld/` | Geoveld website | `geoveld` | https://geoveld.vercel.app |
| `admin/` | Admin dashboard (password + Google Authenticator, hidden from search engines) | `vsn-admin` (pick any private name) | add later |

Each site is plain HTML, CSS and JavaScript. There is no build step.

## 1. Put it on GitHub
1. Create a new empty repository on GitHub (private is fine).
2. Upload everything from this folder (GitHub: Add file, then Upload files), or from a terminal:
   ```
   git init && git add . && git commit -m "First commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
   git push -u origin main
   ```

## 2. Put each site on Vercel (repeat once per folder)
1. Vercel dashboard, Add New, Project, import the same GitHub repo.
2. Click Edit next to **Root Directory** and choose the folder (`illustrasuite`, then `geoveld`, then `admin`).
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Deploy.
4. Set the project name to get the link, e.g. `illustrasuite` gives `illustrasuite.vercel.app`. If a name is taken, change it in Project Settings, Domains.

Every push to GitHub redeploys all three projects.

## 3. If your links are different from the ones above
Search the repo and replace these two addresses:
- `https://geoveld.vercel.app` (in `illustrasuite/index.html` footer and `admin/js/admin.js`)
- `https://illustrasuite.vercel.app` (in `geoveld/index.html` and `admin/js/admin.js`)

## 4. Still placeholders (replace before launch)
- Sample images in each `assets/images/` folder (keep file names, or update the lists in `js/main.js`)
- "Project title", client names, and the SAMPLE testimonials on Illustrasuite
- Contact details and social links on both sites ("To be added")
- Geoveld community button: set `VSN_LINK` at the top of `geoveld/js/main.js` to the WhatsApp group invite link (starts with `https://chat.whatsapp.com/`)
- Website Design screenshots on Illustrasuite (`assets/images/website-design-placeholder.svg`)

## 5. Admin and Supabase (real sign-in)
The admin signs in with your email and password, then a 6-digit Google Authenticator code (Supabase TOTP). The database only accepts changes from an admin whose session passed that code step.

Set up once:
1. Create a Supabase project, then run `docs/supabase-setup.sql` in its SQL Editor.
   If the project was set up before hero-slide support, also run `docs/migrations/20261231-add-hero-collection.sql`.
2. Authentication: turn OFF "Allow new users to sign up", create your own user, then make yourself admin:
   `insert into public.admins (user_id) select id from auth.users where email = 'YOUR_EMAIL';`
3. Authentication: check that Multi-Factor (authenticator app / TOTP) is on.
4. Authentication, URL Configuration: set the Site URL to your admin address and add it to Redirect URLs (needed for "Forgot password").
5. Open `admin/js/config.js` and fill in the **Project URL** and the **publishable key** (starts with `sb_publishable_`). Commit and let Vercel redeploy.
6. Open your admin address, sign in, and **scan the QR code straight away** with Google Authenticator. Do this before anyone else could, and add a second device afterwards as a backup.
7. On the dashboard, click **Load starter content** for each site, then edit.
8. Open `illustrasuite/js/config.js` and `geoveld/js/config.js` and paste the **same two public values** (Project URL and publishable key). Commit, and Vercel redeploys both sites.

Safety rules:
- **Never** put the secret key (`sb_secret_...`) in any file in this repo. The admin refuses to start if it finds one.
- Only the Project URL and publishable key may appear in website code.
- The admin signs you out after 30 minutes of inactivity.
- If you use a custom Supabase domain instead of `*.supabase.co`, update `connect-src` in `admin/vercel.json`.

How the sites use it: each site loads only **published** content and settings from Supabase when a visitor opens it. If Supabase is not set up, is empty, or is unreachable, the site shows its built-in content, so it never goes blank. Change something in the admin, set it to Published, and it appears on the site at the next page load. The **Site Settings** page lets you edit the About text for both sites, and Illustrasuite’s experience, how-I-work, education and About-page metrics. For Illustrasuite’s How I work field, enter each card as a block with its heading on the first line and its description on the following line(s), leaving a blank line between cards.
