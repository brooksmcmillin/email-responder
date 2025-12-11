#!/bin/bash

# Script to switch to Chrome-compatible manifest

echo "Switching to Chrome manifest..."

# Check if we have a Chrome backup
if [ -f "manifest.chrome.json" ]; then
    cp manifest.chrome.json manifest.json
    echo "Restored Chrome manifest from manifest.chrome.json"
else
    echo "Error: manifest.chrome.json not found"
    echo "The current manifest.json is already the Chrome version"
    exit 1
fi

echo ""
echo "✓ Done! The extension is now configured for Chrome."
echo ""
echo "To load in Chrome:"
echo "1. Open Chrome"
echo "2. Go to chrome://extensions/"
echo "3. Enable 'Developer mode'"
echo "4. Click 'Load unpacked'"
echo "5. Select this directory"
echo ""
echo "To switch back to Firefox, run: ./use-firefox-manifest.sh"
