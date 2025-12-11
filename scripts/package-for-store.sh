#!/bin/bash

# Script to package the extension for Chrome Web Store submission

echo "📦 Packaging Gmail Response Assistant for Chrome Web Store..."
echo ""

# Check if running from the correct directory
if [ ! -f "manifest.json" ]; then
    echo "❌ Error: manifest.json not found. Run this script from the extension directory."
    exit 1
fi

# Check for proper icons
if [ ! -f "icons/icon16.png" ] || [ ! -f "icons/icon48.png" ] || [ ! -f "icons/icon128.png" ]; then
    echo "❌ Error: Icon files missing. Please create proper icons first."
    echo "   Run: open generate-icons.html in your browser and save the icons"
    exit 1
fi

# Check if placeholder values are still in manifest
if grep -q "YOUR_NAME_HERE\|YOUR_GITHUB_OR_WEBSITE_HERE" manifest.json; then
    echo "⚠️  Warning: manifest.json still contains placeholder values!"
    echo "   Please update 'author' and 'homepage_url' before submitting."
    echo ""
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Create output filename with version
VERSION=$(grep '"version"' manifest.json | sed 's/.*"version": "\(.*\)".*/\1/')
OUTPUT_FILE="gmail-response-assistant-v${VERSION}.zip"

echo "Creating ${OUTPUT_FILE}..."

# Remove old package if exists
rm -f "$OUTPUT_FILE"

# Create ZIP with only necessary files
zip -r "$OUTPUT_FILE" \
  manifest.json \
  background.js \
  content.js \
  content.css \
  popup.html \
  popup.js \
  popup.css \
  icons/ \
  -x "*.DS_Store" "icons/README.md"

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Package created successfully!"
    echo ""
    echo "📄 File: ${OUTPUT_FILE}"
    echo "📊 Size: $(ls -lh "$OUTPUT_FILE" | awk '{print $5}')"
    echo ""
    echo "Next steps:"
    echo "1. Upload ${OUTPUT_FILE} to Chrome Web Store Developer Dashboard"
    echo "2. Fill out store listing (see CHROME_WEB_STORE_SUBMISSION.md)"
    echo "3. Host PRIVACY_POLICY.md online and add the URL"
    echo "4. Submit for review"
    echo ""
    echo "⚠️  Reminder: Update manifest.json placeholders before final submission!"
else
    echo "❌ Error creating package"
    exit 1
fi
