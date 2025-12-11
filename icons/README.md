# Extension Icons

## Quick Start

You have three options to create icons for the extension:

### Option 1: Use the HTML Generator (Easiest)
1. Open `generate-icons.html` in your web browser
2. The icons will be generated automatically
3. Right-click each icon and "Save image as..."
4. Save them to this folder with the correct filenames:
   - icon16.png
   - icon48.png
   - icon128.png

### Option 2: Use the Python Script
If you have Python and Pillow installed:
```bash
pip install Pillow
python3 generate-icons.py
```

### Option 3: Create Custom Icons
Create your own icons using design software (Figma, Photoshop, etc.):
- icon16.png - 16x16 pixels
- icon48.png - 48x48 pixels
- icon128.png - 128x128 pixels

## Icon Requirements

- Format: PNG with transparency
- Sizes: 16x16, 48x48, 128x128 pixels
- The 16px icon appears in the browser toolbar
- The 48px icon appears in the extension management page
- The 128px icon is used in the Chrome Web Store

## Note

The extension will work with placeholder icons, but custom icons are recommended for a better user experience.
