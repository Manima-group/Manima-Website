#!/usr/bin/env bash
# One-time setup on a fresh server: AlmaLinux 8/9 (GoDaddy VPS) or Ubuntu 22.04/24.04
# (GoDaddy VPS or Oracle Cloud Always Free, x86 or ARM).
# Run as root (or with sudo). Installs Docker and git, opens the firewall for
# SSH/HTTP/HTTPS, adds 2 GB swap, and clones the website into /opt/manima-website.
set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/Manima-group/Manima-Website.git}"
APP_DIR=/opt/manima-website
. /etc/os-release

if command -v dnf >/dev/null; then
  # AlmaLinux / RHEL family
  dnf -y install dnf-plugins-core git curl openssl firewalld
  if ! command -v docker >/dev/null; then
    dnf config-manager --add-repo https://download.docker.com/linux/rhel/docker-ce.repo
    dnf -y install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
  fi
  systemctl enable --now firewalld
  firewall-cmd --permanent --add-service=ssh --add-service=http --add-service=https
  firewall-cmd --permanent --add-port=443/udp
  firewall-cmd --reload
elif command -v apt-get >/dev/null; then
  # Ubuntu / Debian
  apt-get update
  apt-get install -y ca-certificates curl git ufw openssl
  if ! command -v docker >/dev/null; then
    curl -fsSL https://get.docker.com | sh
  fi
  if [ "$(cat /sys/class/dmi/id/chassis_asset_tag 2>/dev/null)" = "OracleCloud.com" ]; then
    # Oracle Cloud images ship their own iptables rules (needed for the boot
    # volume and metadata service); Oracle advises against ufw. Insert HTTP/HTTPS
    # before the image's final REJECT rule and persist it.
    apt-get install -y iptables-persistent netfilter-persistent
    for rule in "-p tcp --dport 80" "-p tcp --dport 443" "-p udp --dport 443"; do
      iptables -C INPUT $rule -m state --state NEW -j ACCEPT 2>/dev/null || \
        iptables -I INPUT 6 $rule -m state --state NEW -j ACCEPT
    done
    netfilter-persistent save
    echo "Oracle Cloud: opened 80/443 in iptables. Also add ingress rules in the VCN security list (see docs/GO_LIVE_ORACLE.md)."
  else
    ufw allow OpenSSH
    ufw allow 80/tcp
    ufw allow 443/tcp
    ufw allow 443/udp
    ufw --force enable
  fi
else
  echo "Unsupported OS: $PRETTY_NAME" >&2
  exit 1
fi
systemctl enable --now docker

if [ ! -f /swapfile ] && [ "$(awk '/SwapTotal/{print $2}' /proc/meminfo)" -lt 1000000 ]; then
  dd if=/dev/zero of=/swapfile bs=1M count=2048 status=none
  chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

if [ ! -d "$APP_DIR/.git" ]; then
  git clone "$REPO_URL" "$APP_DIR"
fi
cd "$APP_DIR"
if [ ! -f .env ]; then
  cp .env.example .env
  chmod 600 .env
  secret=$(openssl rand -base64 96 | tr -d '\n/+=' | cut -c1-80)
  dbpass=$(openssl rand -base64 48 | tr -d '\n/+=' | cut -c1-32)
  sed -i "s|^SECRET_KEY=.*|SECRET_KEY=$secret|; s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=$dbpass|" .env
  echo "Created $APP_DIR/.env with a random SECRET_KEY and database password."
fi
echo "Done on $PRETTY_NAME. Next: edit $APP_DIR/.env (see docs/GO_LIVE.md), then run deploy/deploy.sh"
