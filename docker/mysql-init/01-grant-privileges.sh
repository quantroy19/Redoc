#!/bin/bash
set -e

# Wait for MySQL to be ready
until mysql -u root -p"$MYSQL_ROOT_PASSWORD" -e "SELECT 1" >/dev/null 2>&1; do
  sleep 1
done

# Grant necessary privileges to the user
mysql -u root -p"$MYSQL_ROOT_PASSWORD" <<-EOSQL
  GRANT ALL PRIVILEGES ON \`prisma_migrate_shadow_db_%\`.* TO '$MYSQL_USER'@'%';
  GRANT CREATE ON *.* TO '$MYSQL_USER'@'%';
  FLUSH PRIVILEGES;
EOSQL

echo "Granted shadow database privileges to $MYSQL_USER"
