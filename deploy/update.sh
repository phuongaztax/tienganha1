#!/usr/bin/env bash
# Cập nhật bản mới nhất từ GitHub và khởi động lại (chạy bằng root trên máy chủ).
#   bash /opt/tienganha1/app/deploy/update.sh
set -euo pipefail
APP_DIR=/opt/tienganha1/app
SERVICE=tienganha1
BRANCH="${BRANCH:-main}"

[ -x /usr/local/bin/$SERVICE-backup ] && [ -f /var/lib/tienganha1/app.db ] && /usr/local/bin/$SERVICE-backup && echo "Đã sao lưu CSDL trước khi cập nhật."
sudo -u tienganh git -C $APP_DIR fetch -q origin $BRANCH
echo "Bản hiện tại: $(sudo -u tienganh git -C $APP_DIR log -1 --format='%h %s')"
sudo -u tienganh git -C $APP_DIR reset -q --hard origin/$BRANCH
echo "Bản mới:      $(sudo -u tienganh git -C $APP_DIR log -1 --format='%h %s')"
systemctl restart $SERVICE
PORT=$(grep -E '^PORT=' $APP_DIR/.env | cut -d= -f2)
HOST=$(grep -E '^HOST=' $APP_DIR/.env | cut -d= -f2); HOST=${HOST:-127.0.0.1}
for i in $(seq 1 20); do curl -fs -o /dev/null "http://$HOST:$PORT/" && { echo "Đã chạy bản mới."; exit 0; }; sleep 0.5; done
journalctl -u $SERVICE -n 30 --no-pager; echo "Ứng dụng không khởi động được!"; exit 1
