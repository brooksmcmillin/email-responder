# Manifest File Information

This extension includes two manifest files to support both Chrome and Firefox browsers.

## Why Two Manifests?

- **Chrome** uses Manifest V3 with `service_worker` for background scripts
- **Firefox** still primarily uses Manifest V2 with `scripts` array for background scripts

## Files

- `manifest.json` - Active manifest (currently configured for Chrome by default)
- `manifest.chrome.json` - Chrome/Manifest V3 format (backup)
- `manifest.firefox.json` - Firefox/Manifest V2 format

## Quick Switch

### For Firefox:
```bash
./use-firefox-manifest.sh
```

This will:
1. Backup the current manifest.json as manifest.chrome.json
2. Copy manifest.firefox.json to manifest.json
3. Extension is now ready for Firefox

### For Chrome:
```bash
./use-chrome-manifest.sh
```

This will:
1. Restore manifest.json from manifest.chrome.json
2. Extension is now ready for Chrome

## Manual Switch

### To Firefox:
```bash
cp manifest.firefox.json manifest.json
```

### To Chrome:
```bash
cp manifest.chrome.json manifest.json
```

## Key Differences

### Chrome Manifest (V3):
- `"manifest_version": 3`
- `"action"` instead of `"browser_action"`
- `"background": { "service_worker": "background.js" }`
- `"host_permissions"` separate from `"permissions"`

### Firefox Manifest (V2):
- `"manifest_version": 2`
- `"browser_action"`
- `"background": { "scripts": ["background.js"] }`
- Host permissions included in `"permissions"` array

## Browser Compatibility

The extension code is written to be compatible with both browsers:
- Uses `chrome.*` API which Firefox also supports
- Content scripts and popup work the same in both browsers
- Only the manifest format differs

## Future

Chrome is deprecating Manifest V2, so all Chrome extensions must use V3. Firefox is working on full Manifest V3 support, but V2 is still the most stable option for Firefox currently.
