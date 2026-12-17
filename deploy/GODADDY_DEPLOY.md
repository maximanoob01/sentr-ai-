# GoDaddy Shared (cPanel) Deployment Guide — `sentrai.in`

## 1. Build the Frontend (`frontend/dist/`)
Run locally before uploading:
```powershell
# Optional: set VITE_TURNSTILE_SITE_KEY in frontend/.env.production if using Turnstile
npm ci --prefix frontend
npm run build --prefix frontend
```
This produces `frontend/dist/` containing:
- Prerendered HTML for all 40 public routes
- `.htaccess` (HTTPS redirect, `/api` & `/media` passthrough, SPA fallback, security & cache headers)
- `robots.txt`, `sitemap.xml`, `llms.txt`, and `videos/`

Upload **all contents** of `frontend/dist/` (including hidden `.htaccess`) into `public_html/` via cPanel File Manager or SFTP.

---

## 2. Deploy the Django Backend (cPanel → Setup Python App)
1. Upload `backend/` (excluding `db.sqlite3` and `__pycache__`) to `/home/<cpanel_user>/sentrai_backend/`.
2. In cPanel **Setup Python App**:
   - **Python version:** 3.11+ (matching your cPanel selector)
   - **Application root:** `sentrai_backend`
   - **Application URL:** `sentrai.in/api` (or mount at `/` with Passenger if routing `/api` via cPanel; if mounted at `sentrai.in/api`, keep `backend/api/urls.py` or adjust `Application URL` to match `/api/`).
   - **Application startup file:** `passenger_wsgi.py`
   - **Application Entry point:** `application`
3. Copy `backend/.env.example` to `backend/.env` and fill in `DJANGO_SECRET_KEY`, MySQL credentials (`DB_*` from cPanel MySQL Databases), `RESEND_API_KEY`, and optional `TURNSTILE_SECRET_KEY`.
4. Open the cPanel Python App virtual environment terminal and run:
   ```bash
   pip install -r requirements.txt
   python manage.py migrate --noinput
   python manage.py collectstatic --noinput
   python manage.py createsuperuser
   ```
5. **Media uploads (`/media/*`):** Symlink `public_html/media` → `/home/<cpanel_user>/sentrai_backend/media` so uploaded blog images and media library files are served directly by Apache at `https://sentrai.in/media/...`.
6. Restart the Python App in cPanel.
