#!/bin/bash

# VAKEM Logistics - Network Configuration Script

echo "Configuring network settings for VAKEM Logistics..."

# Get network interfaces
INTERFACES=$(ip link show | grep -E "^[0-9]+:" | awk '{print $2}' | sed 's/://')

echo "Available network interfaces:"
for iface in $INTERFACES; do
    echo "  - $iface"
done

# Get IP addresses
echo ""
echo "Current IP addresses:"
ip addr show | grep -E "inet " | awk '{print "  - " $2}'

# Get default gateway
echo ""
echo "Default gateway:"
ip route | grep default | awk '{print "  - " $3}'

# Check internet connectivity
echo ""
echo "Checking internet connectivity..."
if ping -c 1 8.8.8.8 > /dev/null 2>&1; then
    echo "  ✓ Internet connection: OK"
else
    echo "  ✗ Internet connection: FAILED"
fi

# Check DNS
echo ""
echo "Checking DNS resolution..."
if nslookup google.com > /dev/null 2>&1; then
    echo "  ✓ DNS resolution: OK"
else
    echo "  ✗ DNS resolution: FAILED"
fi

echo ""
echo "Network configuration check completed."
