# Deploy Frontend ke VPS

Setiap push ke `main` → GitHub Actions menjalankan lint & build, lalu meng-upload
`dist/` ke VPS dan mengaktifkannya. Pull request hanya menjalankan lint & build.

Frontend disajikan nginx di `https://backtest-platform.cloud/react-fe/`
(`base: '/react-fe/'` di `vite.config.js`), API Express tetap di
`https://backtest-platform.cloud/express/`.

## 1. Siapkan folder di VPS

```bash
sudo mkdir -p /var/www/frontend/releases
sudo chown -R deploy:deploy /var/www/frontend
```

Struktur setelah deploy:

```
/var/www/frontend/
├── current -> releases/<commit-sha>   # yang dilayani nginx
└── releases/                          # 5 release terakhir
```

## 2. Konfigurasi nginx

Ikuti [deploy/nginx.conf](deploy/nginx.conf): tambahkan isi file tersebut ke blok
`server` di konfigurasi `backtest-platform.cloud` (di samping `location /express/`),
lalu:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

## 3. GitHub Secrets

Repo → Settings → Secrets and variables → Actions → New repository secret.
SSH key boleh sama dengan yang dipakai project Express.

| Secret         | Isi                                        |
|----------------|--------------------------------------------|
| `VPS_HOST`     | IP atau domain VPS                         |
| `VPS_USER`     | `deploy`                                   |
| `VPS_SSH_KEY`  | private key (mis. `~/.ssh/gh_actions`)     |
| `VPS_PORT`     | `22` (opsional)                            |
| `FRONTEND_DIR` | `/var/www/frontend`                        |

Opsional, di tab **Variables**: `VITE_API_BASE_URL` jika API tidak berada di
`/express` pada domain yang sama.

## Rollback

```bash
cd /var/www/frontend
ls -1t releases/                       # lihat release yang tersedia
ln -sfn releases/<sha-lama> current
```
