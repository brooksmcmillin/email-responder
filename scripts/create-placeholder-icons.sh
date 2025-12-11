#!/bin/bash

# Create simple placeholder PNG icons
# These are minimal 1x1 pixel images that will be stretched
# Use generate-icons.html for proper icons

cd icons

# Create a simple 1x1 blue pixel PNG and resize it
# This creates a valid PNG file that Chrome will accept

# Base64 encoded 1x1 blue pixel PNG
BLUE_PIXEL="iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="

echo "Creating placeholder icons..."

# Create 16x16 icon
echo "$BLUE_PIXEL" | base64 -d > icon16.png
echo "Created icon16.png (placeholder)"

# Create 48x48 icon
echo "$BLUE_PIXEL" | base64 -d > icon48.png
echo "Created icon48.png (placeholder)"

# Create 128x128 icon
echo "$BLUE_PIXEL" | base64 -d > icon128.png
echo "Created icon128.png (placeholder)"

echo ""
echo "Placeholder icons created successfully!"
echo "These are minimal placeholders. For proper icons:"
echo "1. Open ../generate-icons.html in your browser"
echo "2. Or run: python3 ../generate-icons.py (requires Pillow)"
