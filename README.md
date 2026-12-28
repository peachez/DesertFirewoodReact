# Desert Firewood website

## Run it
    npm install
    npm run dev

## Connect the Google Sheet (one time)
1. Create a new Google Sheet, then open **Extensions > Apps Script**.
2. Replace the editor contents with `google-apps-script/Code.gs` and save.
   Optional: put your email in `NOTIFY_EMAIL` to be told about new requests.
3. Choose the `setup` function, click **Run**, and approve access.
   This creates the `Submissions` and `Items` tabs.
4. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**.
5. Copy the URL ending in `/exec`.
6. Copy `.env.example` to `.env` and set `VITE_SCRIPT_URL=` to that URL.
7. Restart `npm run dev`, send a test request and check the `Submissions` tab.

If you edit the script later: **Deploy > Manage deployments > Edit > New version**, so the URL stays the same.

## Captcha and honeypot
The captcha is Cloudflare Turnstile (free).
1. In the Cloudflare dashboard, open **Turnstile** and add a widget. Add your site's domain, plus `localhost` for testing.
2. Put the **site key** in `.env` as `VITE_TURNSTILE_SITE_KEY=`.
3. In Apps Script, open **Project Settings > Script Properties** and add `TURNSTILE_SECRET` with the **secret key**.
4. Run `setup` again and approve the new permission to contact an external service.
5. **Deploy > Manage deployments > Edit > New version**, then rebuild the site.

The script rejects every submission until the secret is set.
The honeypot is a hidden `website` field. Anything that fills it in is silently discarded.

## Post a new item
Add a row to the `Items` tab (works from the Google Sheets phone app):

| Column | What to enter |
|---|---|
| Title | Required. Name the wood and type, e.g. `Pine bundle` or `Mesquite chunk tote` |
| Length | Bundle length with units. Shown as `12" x 12" bundle, ... long`. Leave blank for totes |
| Description | Short text |
| Price | e.g. `10` or `$10`. Blank shows "Ask for price"; no price is ever assumed |
| Status | e.g. `New`, `Available`, `Sold out` (anything with "sold" disables ordering) |
| Image URL | Optional. A direct public image link, or a file you put in `public/images` (`./images/name.jpg`, needs a rebuild) |
| Date Posted | Newest shows first |
| Show | Tick to publish, untick to hide |

No rebuild is needed; visitors see changes on their next page load.
Google Drive "share" links are not direct image links and may not display.

Only list wood that is ready to sell. Untick **Show** when it runs out or if it is still drying.

## Publish
    npm run build
Upload the contents of `dist/` to any static host (S3, Netlify, Cloudflare Pages, or a web server).
Set `.env` **before** building. Without it no listings show and the form doesn't send.

The `/exec` URL is visible to anyone who inspects the site. That is expected: it only returns
listings and accepts form submissions. Submissions are only saved after the captcha check passes.
