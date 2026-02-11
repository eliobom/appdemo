#!/bin/bash

# Increase file descriptor limit
ulimit -n 4096

# Set environment variables for Expo
export WATCH_FPOLL=1
export NODE_OPTIONS="--max-old-space-size=4096"

# Clear Metro cache
rm -rf node_modules/.cache/metro

# Start Expo
cd "$(dirname "$0")"
npx expo start --ios --offline
