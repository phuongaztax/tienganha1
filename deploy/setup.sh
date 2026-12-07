#!/usr/bin/env bash
# Cài Tiếng Anh A1 lên máy chủ Ubuntu/Debian (chạy bằng root). Chạy lại nhiều lần vẫn an toàn.
#   DOMAIN=tienganha1.soft-az.online bash setup.sh
# Biến tùy chọn: APP_PORT (mặc định 3010), EMAIL (email nhận thông báo chứng chỉ HTTPS), REPO, BRANCH
#   PROXY=nginx (mặc định: cài Nginx + HTTPS) hoặc PROXY=none (máy chủ đã có proxy khác như Caddy/Traefik: không cài Nginx)
#   BIND_HOST: địa chỉ ứng dụng nghe (mặc định 127.0.0.1; dùng IP cổng mạng Docker nếu proxy chạy trong Docker)
set -euo pipefail

DOMAIN="${DOMAIN:?Cần đặt DOMAIN, vd DOMAIN=tienganha1.soft-az.online}"
APP_PORT="${APP_PORT:-3010}"
PROXY="${PROXY:-nginx}"
BIND_HOST="${BIND_HOST:-127.0.0.1}"
REPO="${REPO:-https://github.com/phuongaztax/tienganha1.git}"
BRANCH="${BRANCH:-main}"
APP_USER=tienganh
BASE=/opt/tienganha1
APP_DIR=$BASE/app
DATA_DIR=/var/lib/tienganha1
BACKUP_DIR=/var/backups/tienganha1
SERVICE=tienganha1

log() { printf '\n\033[1;34m==> %s\033[0m\n' "$*"; }
[ "$(id -u)" = 0 ] || { echo "Hãy chạy bằng root."; exit 1; }
command -v apt-get >/dev/null || { echo "Script này dành cho Ubuntu/Debian."; exit 1; }

log "Kiểm tra cổng $APP_PORT"
if ss -ltn "( sport = :$APP_PORT )" | grep -q LISTEN && ! systemctl is-active --quiet $SERVICE; then
  echo "Cổng $APP_PORT đang có chương trình khác dùng. Chạy lại với APP_PORT=<cổng khác>."; exit 1
fi

log "Cài gói hệ thống"
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -y -q curl ca-certificates git sqlite3
[ "$PROXY" = nginx ] && apt-get install -y -q nginx certbot python3-certbot-nginx

log "Cài Node.js 24 (cần >= 22.13)"
need_node=1
if command -v node >/dev/null; then
  v=$(node -p 'process.versions.node'); IFS=. read -r ma mi _ <<<"$v"
  if [ "$ma" -gt 22 ] || { [ "$ma" -eq 22 ] && [ "$mi" -ge 13 ]; }; then need_node=0; echo "Đã có Node $v"; fi
fi
if [ $need_node = 1 ]; then
  curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
  apt-get install -y -q nodejs
fi
NODE_BIN=$(command -v node)

log "Tạo người dùng hệ thống '$APP_USER' và thư mục"
id $APP_USER >/dev/null 2>&1 || useradd --system --home $BASE --shell /usr/sbin/nologin $APP_USER
mkdir -p $BASE $DATA_DIR $BACKUP_DIR
chown $APP_USER:$APP_USER $BASE $DATA_DIR
chmod 750 $DATA_DIR $BACKUP_DIR

log "Lấy mã nguồn từ $REPO ($BRANCH)"
if [ -d $APP_DIR/.git ]; then
  sudo -u $APP_USER git -C $APP_DIR fetch -q origin $BRANCH
  sudo -u $APP_USER git -C $APP_DIR reset -q --hard origin/$BRANCH
else
  sudo -u $APP_USER git clone -q --branch $BRANCH $REPO $APP_DIR
fi

log "Tạo file cấu hình .env (giữ nguyên nếu đã có)"
if [ ! -f $APP_DIR/.env ]; then
  cat > $APP_DIR/.env <<EOF
PORT=$APP_PORT
HOST=$BIND_HOST
NODE_ENV=production
TRUST_PROXY=1
DB_PATH=$DATA_DIR/app.db
APP_TITLE=Tiếng Anh mỗi ngày
EOF
  chown $APP_USER:$APP_USER $APP_DIR/.env; chmod 600 $APP_DIR/.env
fi
APP_PORT=$(grep -E '^PORT=' $APP_DIR/.env | cut -d= -f2)
BIND_HOST=$(grep -E '^HOST=' $APP_DIR/.env | cut -d= -f2); BIND_HOST=${BIND_HOST:-127.0.0.1}

log "Dịch vụ systemd '$SERVICE'"
cat > /etc/systemd/system/$SERVICE.service <<EOF
[Unit]
Description=Tieng Anh A1 Moi Ngay
After=network.target docker.service

[Service]
User=$APP_USER
Group=$APP_USER
WorkingDirectory=$APP_DIR
ExecStart=$NODE_BIN --disable-warning=ExperimentalWarning --env-file-if-exists=.env server/server.js
Restart=always
RestartSec=3
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=$DATA_DIR

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable -q $SERVICE
systemctl restart $SERVICE
for i in $(seq 1 20); do curl -fs -o /dev/null "http://$BIND_HOST:$APP_PORT/" && break; sleep 0.5; done
curl -fs -o /dev/null "http://$BIND_HOST:$APP_PORT/" || { journalctl -u $SERVICE -n 30 --no-pager; echo "Ứng dụng không chạy được."; exit 1; }
echo "Ứng dụng chạy ở cổng $APP_PORT"

if [ "$PROXY" = nginx ]; then
log "Nginx cho $DOMAIN"
SITE=/etc/nginx/sites-available/$SERVICE
if [ ! -f $SITE ] || ! grep -q "proxy_pass http://127.0.0.1:$APP_PORT;" $SITE; then
  cat > $SITE <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN;

    client_max_body_size 1m;
    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;

    location / {
        proxy_pass http://127.0.0.1:$APP_PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 60s;
    }
}
EOF
fi
ln -sf $SITE /etc/nginx/sites-enabled/$SERVICE
nginx -t
systemctl reload nginx

log "Tường lửa"
if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then
  ufw allow OpenSSH >/dev/null; ufw allow 'Nginx Full' >/dev/null; echo "Đã mở cổng 80, 443."
else echo "ufw không bật, bỏ qua."; fi

log "Chứng chỉ HTTPS (Let's Encrypt)"
if [ -n "${EMAIL:-}" ]; then MAILOPT=(--email "$EMAIL"); else MAILOPT=(--register-unsafely-without-email); fi
certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos "${MAILOPT[@]}" --redirect --keep-until-expiring \
  || echo "!! Chưa lấy được chứng chỉ HTTPS. Kiểm tra tên miền đã trỏ về máy chủ và cổng 80 đã mở, rồi chạy lại script."

else
  log "Bỏ qua Nginx/HTTPS (PROXY=$PROXY): hãy trỏ proxy sẵn có tới http://$BIND_HOST:$APP_PORT"
fi

log "Sao lưu tự động hằng ngày (giữ 14 ngày)"
cat > /usr/local/bin/$SERVICE-backup <<EOF
#!/bin/sh
# Sao lưu CSDL an toàn khi ứng dụng đang chạy
set -e
f=$BACKUP_DIR/app-\$(date +%F-%H%M).db
sqlite3 $DATA_DIR/app.db ".backup '\$f'" && gzip -f "\$f"
find $BACKUP_DIR -name 'app-*.db.gz' -mtime +14 -delete
EOF
chmod 750 /usr/local/bin/$SERVICE-backup
echo "30 2 * * * root [ -f $DATA_DIR/app.db ] && /usr/local/bin/$SERVICE-backup" > /etc/cron.d/$SERVICE-backup

log "Xong"
echo "Trang web: https://$DOMAIN"
echo "Xem log:   journalctl -u $SERVICE -f"
echo "Cập nhật:  bash $APP_DIR/deploy/update.sh"
echo "Sao lưu:   /usr/local/bin/$SERVICE-backup   (tệp ở $BACKUP_DIR)"
