# Chrome Web Store Submission Checklist

Use this checklist to ensure everything is ready before submitting your extension.

## Pre-Submission Tasks

### 1. Update Manifest Metadata
- [ ] Open `manifest.json`
- [ ] Replace `"YOUR_NAME_HERE"` with your name
- [ ] Replace `"YOUR_GITHUB_OR_WEBSITE_HERE"` with your GitHub repo or website URL
- [ ] Save the file
- [ ] Do the same for `manifest.firefox.json` if you plan to support Firefox

### 2. Create Proper Icons
- [ ] Open `generate-icons.html` in your web browser
- [ ] Right-click each generated icon
- [ ] Save as `icon16.png`, `icon48.png`, `icon128.png` in the `icons/` folder
- [ ] Verify icons look good (not just blue squares)

### 3. Prepare Privacy Policy
- [ ] Open `PRIVACY_POLICY.md`
- [ ] Find `[Add your contact email here before publishing]`
- [ ] Replace with your actual email address
- [ ] Choose a hosting option:
  - **Option A**: GitHub Pages (recommended)
    - Create a GitHub repo for this extension
    - Push your code
    - Enable GitHub Pages in repo settings
    - URL will be: `https://yourusername.github.io/repo-name/PRIVACY_POLICY`
  - **Option B**: Google Sites
    - Go to sites.google.com
    - Create new site
    - Paste privacy policy content
    - Publish and copy URL
  - **Option C**: Your own website
    - Upload as HTML
    - Copy URL
- [ ] Save the privacy policy URL - you'll need it for the store listing

### 4. Take Screenshots
Take 3-5 screenshots showing:
- [ ] Extension popup with settings configured (blur your API key!)
- [ ] Gmail compose window with the assistant buttons visible
- [ ] Example of a generated response
- [ ] Instructions tab (optional)
- [ ] Examples tab (optional)

**Screenshot specs:**
- Size: 1280x800 or 640x400 pixels
- Format: PNG or JPG
- Crop to show only relevant content

### 5. Package the Extension
- [ ] Open terminal in the extension directory
- [ ] Run: `./package-for-store.sh`
- [ ] Check for any warnings about placeholder values
- [ ] Verify the ZIP file was created successfully
- [ ] Note the filename (e.g., `gmail-response-assistant-v1.0.0.zip`)

### 6. Register as Developer
- [ ] Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
- [ ] Sign in with your Google account
- [ ] Pay the $5 one-time developer registration fee
- [ ] Accept the developer agreement

## During Submission

### 7. Upload Extension
- [ ] Click "New Item" in developer dashboard
- [ ] Upload your ZIP file
- [ ] Wait for it to process (usually 1-2 minutes)

### 8. Fill Store Listing

**Product Details:**
- [ ] Product name: `Gmail Response Assistant`
- [ ] Summary (132 chars max):
  ```
  AI-powered email assistant for Gmail. Generate or improve email responses using Claude, ChatGPT, or Gemini.
  ```
- [ ] Description: Copy from `CHROME_WEB_STORE_SUBMISSION.md` (detailed description section)
- [ ] Category: Select "Productivity"
- [ ] Language: Select "English"

**Visual Assets:**
- [ ] Upload icon (128x128) - use your `icon128.png`
- [ ] Upload screenshots (3-5 images)
- [ ] Optional: Upload promo tile (440x280)

**Privacy:**
- [ ] Enter your hosted privacy policy URL
- [ ] Fill out privacy practices questionnaire:
  - Data handling: Select "Yes, this extension handles user data"
  - Types of data: Email content, authentication information
  - Usage: Only when user explicitly clicks buttons, sent to chosen AI provider
  - Explain: See CHROME_WEB_STORE_SUBMISSION.md for wording

**Distribution:**
- [ ] Visibility: Select "**Unlisted**" (for private distribution to friends/family)
- [ ] Regions: Select regions where you want it available

### 9. Review and Submit
- [ ] Review all information is correct
- [ ] Double-check privacy policy URL works
- [ ] Verify manifest placeholders are updated
- [ ] Click "Submit for Review"
- [ ] Wait for email confirmation (1-3 days typically)

## After Submission

### If Approved
- [ ] You'll receive an approval email
- [ ] Get the extension URL from the dashboard
- [ ] Share URL with friends/family (since it's unlisted)
- [ ] Test installation from the store

### If Rejected
- [ ] Read the rejection email carefully
- [ ] Check common issues:
  - Privacy policy not accessible
  - Permissions not justified
  - Icons low quality
  - Manifest issues
- [ ] Fix the issues
- [ ] Increment version number in manifest.json (e.g., 1.0.0 → 1.0.1)
- [ ] Re-package and resubmit

## Testing Before Live

### Functional Testing
- [ ] Install as unpacked extension
- [ ] Configure Claude API key
- [ ] Test "Generate Response" on a Gmail thread
- [ ] Test "Improve Draft" with existing text
- [ ] Test custom instructions work
- [ ] Test example emails work
- [ ] Try all three AI providers (if you have keys)
- [ ] Check for console errors (F12)

### Privacy Testing
- [ ] Verify no network calls except to Gmail and chosen API
- [ ] Check settings are saved/loaded correctly
- [ ] Verify API key isn't logged anywhere
- [ ] Test with Chrome DevTools Network tab open

## Important Reminders

- ⚠️ **Do NOT** include your actual API key in any screenshots
- ⚠️ **Do NOT** submit with placeholder values in manifest.json
- ⚠️ **Do** test the privacy policy URL before submitting
- ⚠️ **Do** use high-quality icons (not the 1x1 pixel placeholders)
- ⚠️ **Do** select "Unlisted" for private distribution

## Files Reference

| File | Purpose |
|------|---------|
| `PRIVACY_POLICY.md` | Privacy policy - must be hosted online |
| `PERMISSIONS_JUSTIFICATION.md` | Reference for privacy questionnaire |
| `CHROME_WEB_STORE_SUBMISSION.md` | Detailed submission guide |
| `package-for-store.sh` | Script to create ZIP file |
| `manifest.json` | Extension configuration - **update placeholders!** |

## Questions?

See `CHROME_WEB_STORE_SUBMISSION.md` for detailed explanations of each step.

## Estimated Time

- First-time setup: 1-2 hours
- Review process: 1-3 days
- Updates: 30 minutes + review time

Good luck! 🚀
