# Network Setup

## Internet Access

The system is accessible via internet through:
- Public IP address
- Domain name (if configured)
- Port forwarding (if behind firewall)

## Intranet Access

For intranet access:
1. Configure allowed networks in `.env`
2. Set `ALLOWED_NETWORKS` variable
3. Enable network validation

## Configuration

### Environment Variables
```
ALLOWED_NETWORKS=192.168.1.0/24,10.0.0.0/8
REQUIRE_WIFI=false
```

### Network Validation
- Validates client IP against allowed networks
- Blocks unauthorized access
- Logs network access attempts

## Firewall Rules

Configure firewall to allow:
- Port 5000 (API server)
- Port 3000 (Frontend)
- Port 5432 (PostgreSQL, if external)

## Troubleshooting

- Check network configuration script
- Verify firewall rules
- Review network logs
- Test connectivity
