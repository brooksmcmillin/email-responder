#!/bin/bash

# Script to switch to Firefox-compatible manifest

echo "Switching to Firefox manifest..."

# Backup the Chrome manifest
if [ ! -f "manifest.chrome.json" ]; then
    cp manifest.json manifest.chrome.json
    echo "Backed up Chrome manifest to manifest.chrome.json"
fi

# Copy Firefox manifest
cp manifest.firefox.json manifest.json
echo "Copied Firefox manifest to manifest.json"

echo ""
echo "✓ Done! The extension is now configured for Firefox."
echo ""
echo "To load in Firefox:"
echo "1. Open Firefox"
echo "2. Go to about:debugging#/runtime/this-firefox"
echo "3. Click 'Load Temporary Add-on'"
echo "4. Select manifest.json from this directory"
echo ""
echo "To switch back to Chrome, run: ./use-chrome-manifest.sh"
