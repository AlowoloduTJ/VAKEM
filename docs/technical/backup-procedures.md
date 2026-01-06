# Backup Procedures

## Automated Backups

- Frequency: Every 30 minutes
- Location: `./database/backups/`
- Format: SQL dump files
- Retention: 30 days (configurable)

## Manual Backup

### Using Script
```bash
./scripts/backup-database.sh
```

### Using API
```
POST /api/admin/data/backup
```

## Restore Procedure

1. Navigate to **Admin > Data Management > Restore**
2. Select backup file
3. Review backup details
4. Confirm restore
5. Wait for completion

## Backup Verification

- Check backup file size
- Verify backup timestamp
- Test restore on test environment
- Monitor backup job logs

## Best Practices

- Regular backup testing
- Off-site backup storage
- Encrypted backups
- Document restore procedures
- Monitor backup success
