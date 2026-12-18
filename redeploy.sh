#!/usr/bin/env bash
# Redeploys the portfolio on Hack Club Nest.
# Run on the nest container as root:  bash /root/redeploy.sh
set -euo pipefail

APP_DIR="/root/website"
LEGACY_DIR="/root/Sahils-Website"
PORT="5173"
SERVICE_NAME="website.service"
REPO_URL="https://github.com/sahilchess/website.git"
TARBALL_URL="https://github.com/sahilchess/website/archive/refs/heads/main.tar.gz"

echo "==> stopping website service"
systemctl stop "$SERVICE_NAME" 2>/dev/null || true
systemctl disable "$SERVICE_NAME" 2>/dev/null || true

echo "==> removing pm2 app (leaving any unrelated pm2 apps alone)"
pm2 delete sahils-website 2>/dev/null || true
pm2 save 2>/dev/null || true

echo "==> killing stray servers"
pkill -f "serve -s" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true
sleep 1

echo "==> removing old files"
rm -rf "$APP_DIR" "$LEGACY_DIR"

echo "==> fetching latest code"
if git clone --depth 1 "$REPO_URL" "$APP_DIR" 2>/dev/null; then
  echo "    cloned via git"
else
  echo "    git clone failed, falling back to tarball"
  mkdir -p "$APP_DIR"
  curl -fsSL "$TARBALL_URL" | tar xz --strip-components=1 -C "$APP_DIR"
fi

echo "==> installing dependencies and building"
cd "$APP_DIR"
npm ci
npm run build

echo "==> installing systemd service"
NPM_BIN="$(command -v npx || echo /usr/bin/npx)"
cat > "/etc/systemd/system/$SERVICE_NAME" <<EOF
[Unit]
Description=Sahil Website
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
WorkingDirectory=$APP_DIR
ExecStart=$NPM_BIN serve -s dist --listen tcp://0.0.0.0:$PORT
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable --now "$SERVICE_NAME"

echo "==> verifying"
sleep 2
if curl -sf "http://localhost:$PORT" | grep -q 'id="root"'; then
  echo "done: site is live on port $PORT"
  echo "make sure dashboard.hackclub.app -> Domains maps your domain to port $PORT"
else
  echo "warning: health check failed. debug with:"
  echo "  systemctl status $SERVICE_NAME"
  echo "  journalctl -eu $SERVICE_NAME --no-pager | tail -30"
  exit 1
fi
