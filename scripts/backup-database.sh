#!/bin/bash

# VAKEM Logistics - Database Backup Script

BACKUP_DIR="./database/backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
DB_NAME="${DB_NAME:-vakem_db}"
DB_USER="${DB_USER:-vakem_user}"
DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

echo "Starting database backup..."

# PostgreSQL backup
if [ "$DB_TYPE" == "postgres" ] || [ -z "$DB_TYPE" ]; then
    BACKUP_FILE="$BACKUP_DIR/backup_${DB_NAME}_${TIMESTAMP}.sql"
    PGPASSWORD="$DB_PASSWORD" pg_dump -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" > "$BACKUP_FILE"
    
    if [ $? -eq 0 ]; then
        # Compress backup
        gzip "$BACKUP_FILE"
        echo "Backup completed: ${BACKUP_FILE}.gz"
        
        # Remove backups older than retention period
        RETENTION_DAYS="${BACKUP_RETENTION_DAYS:-30}"
        find "$BACKUP_DIR" -name "backup_*.sql.gz" -mtime +$RETENTION_DAYS -delete
        echo "Cleaned up backups older than $RETENTION_DAYS days"
    else
        echo "Backup failed!"
        exit 1
    fi
# MySQL backup
elif [ "$DB_TYPE" == "mysql" ]; then
    BACKUP_FILE="$BACKUP_DIR/backup_${DB_NAME}_${TIMESTAMP}.sql"
    mysqldump -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" > "$BACKUP_FILE"
    
    if [ $? -eq 0 ]; then
        # Compress backup
        gzip "$BACKUP_FILE"
        echo "Backup completed: ${BACKUP_FILE}.gz"
        
        # Remove backups older than retention period
        RETENTION_DAYS="${BACKUP_RETENTION_DAYS:-30}"
        find "$BACKUP_DIR" -name "backup_*.sql.gz" -mtime +$RETENTION_DAYS -delete
        echo "Cleaned up backups older than $RETENTION_DAYS days"
    else
        echo "Backup failed!"
        exit 1
    fi
else
    echo "Unsupported database type: $DB_TYPE"
    exit 1
fi

echo "Backup process completed successfully."
