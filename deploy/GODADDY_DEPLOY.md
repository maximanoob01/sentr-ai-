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

Upload **all contents** of `frontend/dist/` into `public_html/` via cPanel File Manager or SFTP.
> **Important:** If you already configured cPanel's Python App on `sentrai.in/api`, **merge** `frontend/dist/.htaccess` with cPanel's auto-generated `PassengerAppRoot` / `PassengerBaseURI` lines in `public_html/.htaccess` instead of overwriting them.

---

## 2. Deploy the Django Backend (cPanel → Setup Python App)
1. Upload `backend/` (excluding `db.sqlite3` and `__pycache__`) to `/home/<cpanel_user>/sentrai_backend/`.
2. In cPanel **Setup Python App**:
   - **Python version:** **3.12+** (required by `Django==6.0.6`; if your cPanel only offers 3.11, pin `Django==5.2.*` in `requirements.txt`).
   - **Application root:** `sentrai_backend`
   - **Application URL:** `sentrai.in/api` (`passenger_wsgi.py` automatically preserves `/api` in `PATH_INFO` so `/api/health/`, `/api/blogs/`, etc. route cleanly).
   - **Application startup file:** `passenger_wsgi.py`
   - **Application Entry point:** `application`
3. Copy `backend/.env.example` to `backend/.env` and fill in `DJANGO_SECRET_KEY`, MySQL credentials (`DB_*` from cPanel MySQL Databases, `DB_PORT=3306`), `RESEND_API_KEY`, and `TURNSTILE_SECRET_KEY`.
4. Open the cPanel Python App virtual environment terminal and run:
   ```bash
   pip install -r requirements.txt
   python manage.py migrate --noinput
   python manage.py collectstatic --noinput
   python manage.py createsuperuser
   ```
5. **Media uploads (`/media/*`) & Resume Privacy:**
   - Symlink `public_html/media` → `/home/<cpanel_user>/sentrai_backend/media` so uploaded blog images and media library files are served at `https://sentrai.in/media/...`.
   - Create `/home/<cpanel_user>/sentrai_backend/media/resumes/.htaccess` containing `Require all denied` so applicant resumes are never directly downloadable by the public.
6. Restart the Python App in cPanel and verify `https://sentrai.in/api/health/` returns `{"status": "ok"}`.
