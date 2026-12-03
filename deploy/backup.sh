#!/usr/bin/env bash
# Nightly backup of the database and uploaded files. Keeps 14 days locally.
# Cron (as root): 30 2 * * * /opt/manima-website/deploy/backup.sh >> /var/log/manima-backup.log 2>&1
# Copy /opt/manima-backups off the server too (e.g. object storage) so a lost server is not a lost backup.
set -euo pipefail
cd "$(dirname "$0")/.."
DEST=/opt/manima-backups
mkdir -p "$DEST"
stamp=$(date +%F)
compose="docker compose -f docker-compose.yml -f docker-compose.prod.yml"
$compose exec -T db pg_dump -U manima -Fc manima > "$DEST/db-$stamp.dump"
$compose exec -T api tar -C /data -czf - uploads > "$DEST/uploads-$stamp.tgz"
find "$DEST" -type f -mtime +14 -delete
echo "Backup written: $DEST/db-$stamp.dump"
