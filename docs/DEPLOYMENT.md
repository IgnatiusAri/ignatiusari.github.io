# Deployment guide

This site is plain HTML, CSS and JavaScript, so it can be hosted for free on
**GitHub Pages**. Because the repository is named `ignatiusari.github.io`, GitHub
serves it at the root address:

**https://ignatiusari.github.io**

---

## 1. Requirements

- A GitHub account (`IgnatiusAri`)
- [Git](https://git-scm.com/downloads) installed. Check with:
  ```bash
  git --version
  ```
- [VS Code](https://code.visualstudio.com/) (optional, for editing)

## 2. Get the project onto your computer

Put the project folder in your home directory:

| System  | Home folder                   | Project path                                  |
|---------|-------------------------------|-----------------------------------------------|
| Windows | `C:\Users\<you>`              | `C:\Users\<you>\ignatiusari.github.io`         |
| macOS   | `/Users/<you>`                | `~/ignatiusari.github.io`                      |
| Linux   | `/home/<you>`                 | `~/ignatiusari.github.io`                      |

Then open it in VS Code: **File → Open Folder… → ignatiusari.github.io**.

Open the VS Code terminal (**Terminal → New Terminal**) and check the history:

```bash
git log --oneline
```

## 3. Preview the site locally

Option A: double-click `index.html` to open it in your browser.

Option B (closer to the real server): install the VS Code extension
**Live Server**, then right-click `index.html` → **Open with Live Server**.

Option C, with Python installed:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

> The 404 page uses absolute paths (`/assets/...`), so it only looks right on a
> server (options B and C) or on GitHub Pages.

## 4. Create the repository on GitHub

1. Go to <https://github.com/new>.
2. **Repository name:** `ignatiusari.github.io` (must match your username, lowercase is fine).
3. **Description:** `My freelance developer portfolio`.
4. Choose **Public**. Free GitHub Pages needs a public repository.
5. Leave **Add a README**, **.gitignore** and **licence** all **unticked**.
   The project already has them, and an empty repo avoids a merge conflict.
6. Click **Create repository**.

## 5. Push your code

In the VS Code terminal, inside the project folder:

```bash
git remote add origin https://github.com/IgnatiusAri/ignatiusari.github.io.git
git branch -M main
git push -u origin main
```

The first push may open a browser window asking you to sign in to GitHub.
Refresh the repository page: all files and commits should appear.

## 6. Turn on GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. **Branch:** `main`, folder `/ (root)`, then **Save**.
4. Wait 1 to 3 minutes. Open the **Actions** tab to watch the
   "pages build and deployment" run turn green.
5. Visit **https://ignatiusari.github.io**.
6. Back in **Settings → Pages**, tick **Enforce HTTPS** if it is not already on.

### Activate the contact form

1. Open your live site on your phone and send a test request through the
   **Request a quotation** form.
2. Check your Gmail (and the Spam folder) for an email from **FormSubmit**
   titled *Activate Form*. Click **Activate Form**.
3. Send a second test request. It should arrive in your inbox within a minute.

## 7. Updating the site later

Every push to `main` redeploys the site automatically:

```bash
git add .
git commit -m "Update Starter package price"
git push
```

Keep commits small, with a clear message that says what changed.

## 8. Get found on Google

### Google Search Console
1. Go to <https://search.google.com/search-console> and sign in.
2. **Add property → URL prefix** → `https://ignatiusari.github.io/`.
3. Choose **HTML tag** verification. Copy the
   `<meta name="google-site-verification" ...>` tag.
4. Paste it inside `<head>` in `index.html`, commit and push.
5. Click **Verify** in Search Console.
6. Open **Sitemaps**, type `sitemap.xml` and click **Submit**. The status should
   change to **Success** within a day.
7. Open **URL inspection**, paste your homepage URL, and click **Request indexing**.

Check it worked: after a few days, search Google for
`site:ignatiusari.github.io`. Your pages should be listed.

### Check your share preview
Paste `https://ignatiusari.github.io` into a WhatsApp chat with yourself.
A card with your photo and name should appear. If the old preview sticks,
use <https://www.opengraph.xyz> to check the tags.

### Google Business Profile
1. Go to <https://business.google.com> and click **Manage now**.
2. Business name: `Arinaitwe Ignatius, Software Developer`.
3. Category: **Website designer** (add **Software company** as a second category).
4. Choose a service-area business (Kampala and nearby) if you don't want a public address.
5. Add your phone number and website `https://ignatiusari.github.io`.
6. Complete Google's verification (video, phone or postcard).
7. Add your photo, services with prices, and opening hours. Ask your first clients for reviews.

### Share the link
- Add the URL to your GitHub profile (**Edit profile → Website**).
- Add it to WhatsApp Business, LinkedIn, Facebook and your email signature.
- Pin the repository on your GitHub profile.

## 9. Optional: custom domain (e.g. `ignatius.dev`)

1. Buy a domain from a registrar.
2. In **Settings → Pages → Custom domain**, enter it and save (GitHub adds a `CNAME` file).
3. At your registrar, add the DNS records shown in
   [GitHub's custom domain docs](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
4. Update the `canonical` and `og:url` tags in `index.html` to the new domain.

## Troubleshooting

| Problem | Fix |
|---|---|
| `git push` is rejected with "fetch first" | The GitHub repo was created with a README. Run `git pull origin main --allow-unrelated-histories`, then push again. |
| Site shows a 404 right after enabling Pages | Wait a few minutes and check the **Actions** tab. |
| Styles are missing | Check that `assets/css/styles.css` is committed and the path in `index.html` is correct. |
| Changes don't appear | Hard refresh (`Ctrl + F5`), or wait for the Pages action to finish. |
