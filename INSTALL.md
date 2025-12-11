# Quick Installation Guide

## Prerequisites

- Google Chrome or Firefox browser
- API key from one of:
  - Claude (Anthropic): https://console.anthropic.com/
  - ChatGPT (OpenAI): https://platform.openai.com/api-keys
  - Gemini (Google): https://aistudio.google.com/app/apikey

## Installation Steps

### Chrome Installation

1. **Load the Extension**
   ```
   - Open Chrome
   - Navigate to: chrome://extensions/
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the email-responder directory
   ```

2. **Configure API Settings**
   ```
   - Click the extension icon in your browser toolbar
   - Go to "Settings" tab
   - Select your LLM provider (Claude, ChatGPT, or Gemini)
   - Enter your API key
   - Select your preferred model
   - Click "Save Settings"
   ```

3. **Add Instructions (Optional but Recommended)**
   ```
   - Go to "Instructions" tab
   - Add any guidelines you want the AI to follow
   - Example:
     * Keep responses professional and concise
     * Always include a greeting
     * Sign off with "Best regards"
   - Click "Save Instructions"
   ```

4. **Add Examples (Optional but Recommended)**
   ```
   - Go to "Examples" tab
   - Click "Add Example"
   - Paste an example email that matches your tone
   - Add 2-3 examples for best results
   ```

### Firefox Installation

**IMPORTANT:** Firefox requires a different manifest format. You must switch to the Firefox manifest first.

1. **Switch to Firefox Manifest**
   ```bash
   # Run this command in the extension directory:
   chmod +x use-firefox-manifest.sh
   ./use-firefox-manifest.sh
   ```

   Or manually:
   ```bash
   cp manifest.firefox.json manifest.json
   ```

2. **Load the Extension**
   ```
   - Open Firefox
   - Navigate to: about:debugging#/runtime/this-firefox
   - Click "Load Temporary Add-on"
   - Select manifest.json from the email-responder directory
   - Note: Extension will be removed when Firefox restarts
   ```

3. **Follow steps 2-4 from Chrome Installation above**

**Note:** To switch back to Chrome, run `./use-chrome-manifest.sh` or manually restore the Chrome manifest.

## Usage

1. **Open Gmail** (mail.google.com)

2. **Start Composing**
   - Open an email you want to reply to
   - Click "Reply" or "Compose"

3. **Use the AI Assistant**
   - You'll see two new buttons in the compose window:
     - **✨ Generate Response**: Creates a response from scratch
     - **🔧 Improve Draft**: Enhances your existing draft

4. **Generate or Improve**
   - Click the appropriate button
   - Wait for the AI to generate/improve the response
   - Review and edit as needed
   - Send your email

## Troubleshooting

### Extension Not Loading
- Make sure all files are in the correct directory
- Check browser console for errors (F12)
- Try disabling and re-enabling the extension

### Buttons Not Appearing in Gmail
- Refresh the Gmail page
- Check that the extension is enabled
- Try opening a new compose window
- Check browser console for JavaScript errors

### API Errors
- Verify your API key is correct
- Check you have credits/quota with your provider
- Try a different model
- Check browser console for detailed error messages

### Icons Not Showing
If you see broken icon images:
1. Open `generate-icons.html` in your browser
2. Right-click and save each generated icon
3. Save them to the `icons/` folder

## Testing

1. Open Gmail
2. Click "Compose" or reply to an email
3. Verify the two assistant buttons appear
4. Click "Generate Response"
5. Verify the response is inserted into the compose box

## Getting API Keys

### Claude (Anthropic)
1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Go to API Keys section
4. Create a new key
5. Copy and paste into the extension settings

### ChatGPT (OpenAI)
1. Go to https://platform.openai.com/
2. Sign up or log in
3. Go to API Keys section
4. Create a new secret key
5. Copy and paste into the extension settings

### Gemini (Google)
1. Go to https://aistudio.google.com/app/apikey
2. Sign in with Google account
3. Create API key
4. Copy and paste into the extension settings

## Next Steps

- Experiment with different instructions and examples
- Try different models to find what works best for you
- Use "Generate Response" for quick replies
- Use "Improve Draft" to enhance your writing

## Support

For issues or questions, check the main README.md file or open an issue on GitHub.
