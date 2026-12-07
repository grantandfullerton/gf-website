# Grant & Fullerton Property Group Ltd

Static website for [grantandfullertonpropertygroupltd.com](https://grantandfullertonpropertygroupltd.com). Plain HTML and CSS. There is no build step and no server.

The contact form opens the visitor’s own email app (`mailto:`). It does not store messages.

## Preview locally

From this folder:

```bash
python3 -m http.server 8080
```

Open http://127.0.0.1:8080/

## Deploy on Vercel

1. Push this repository to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New… → Project** and import the repository.
3. Framework preset: **Other**. Leave the build command empty. The output is the root of the repository. Deploy.
4. Open **Project → Settings → Domains** and add:
   - `grantandfullertonpropertygroupltd.com`
   - `www.grantandfullertonpropertygroupltd.com`
5. Set one of them as the primary domain (the apex is a sensible primary) and redirect the other to it.
6. At the domain registrar, add the DNS records **shown on that Vercel Domains screen**. Vercel assigns the values per project. Copy them from the dashboard rather than from an old guide. They are usually:
   - **Apex** `grantandfullertonpropertygroupltd.com`: an **A** record to the IPv4 address Vercel shows. On many projects that is `76.76.21.21`. Newer projects are sometimes shown a different anycast address, such as `216.198.79.1`. Use the one on your screen.
   - **www**: a **CNAME** to the project-specific hostname Vercel shows. It looks like `xxxxxxxx.vercel-dns-0xx.com`. It is not one shared name for every customer.
7. Remove any other **A** or **AAAA** records for those same hostnames so they do not conflict.
8. Leave **MX** records, and the TXT records used for email (SPF, DKIM), in place. Vercel does not host email. The mailbox `info@grantandfullertonpropertygroupltd.com` has to be set up with the registrar or an email host. If you move the domain onto Vercel’s nameservers, recreate the MX and email TXT records there before the mailbox breaks. Keeping DNS at the registrar, and only adding the A and CNAME records above, avoids that.
9. Wait until Vercel reports the domain as valid and has issued the certificate. DNS often updates within a few minutes and can occasionally take up to 24 hours.
10. Check the home page, the landlords page, and the contact form (submitting it should open an email).

`vercel.json` sets a few security headers. There is a matching `_headers` file for Netlify and Cloudflare Pages.

## Any other static host

Upload this folder as the site root, or connect the Git repository with no build command. Pages are `.html` files, so they work without rewrite rules.

Suggested production URL: `https://grantandfullertonpropertygroupltd.com/`

## Wording

Copy is taken from the company’s business outline and landlord FAQ.

- Do not describe the company as already holding business insurance or Property Redress Scheme membership. Both are to be in place **before any agreement starts**.
- Do not add testimonials, review scores, occupancy figures, portfolio photographs, or a count of properties.
- Do not mention holiday lets.

Fonts are [Source Serif 4](fonts/source-serif-4-OFL.txt) and [Source Sans 3](fonts/source-sans-3-OFL.txt), both Adobe, under the SIL Open Font License.
