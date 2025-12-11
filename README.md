# Gmail Response Assistant

A Chrome/Firefox browser extension that helps you write and improve email responses in Gmail using AI (Claude, ChatGPT, or Gemini).

## Features

- **Generate Responses**: Automatically generate email responses based on the email thread context
- **Improve Drafts**: Enhance your existing draft emails with AI assistance
- **Multiple LLM Support**: Works with Claude (Anthropic), ChatGPT (OpenAI), and Gemini (Google)
- **Custom Instructions**: Save persistent instructions that are included with every generation
- **Example Emails**: Store example emails to help the AI match your preferred tone and style
- **Privacy-Focused**: All settings and API keys are stored locally in your browser

## Installation

### Chrome

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension directory
5. The extension should now appear in your extensions list

### Firefox

**IMPORTANT:** Firefox uses Manifest V2, so you need to switch the manifest file first.

1. Clone or download this repository
2. Switch to Firefox manifest:
   ```bash
   chmod +x use-firefox-manifest.sh
   ./use-firefox-manifest.sh
   ```
   Or manually: `cp manifest.firefox.json manifest.json`
3. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`
4. Click "Load Temporary Add-on"
5. Select the `manifest.json` file from the extension directory
6. The extension will be loaded temporarily (until Firefox restarts)

For permanent installation in Firefox, you'll need to sign the extension through Mozilla's AMO.

To switch back to Chrome format: `./use-chrome-manifest.sh`

## Setup

1. Click the extension icon in your browser toolbar
2. Go to the "Settings" tab
3. Select your preferred LLM provider (Claude, ChatGPT, or Gemini)
4. Enter your API key:
   - **Claude**: Get your API key from [console.anthropic.com](https://console.anthropic.com/)
   - **ChatGPT**: Get your API key from [platform.openai.com](https://platform.openai.com/api-keys)
   - **Gemini**: Get your API key from [aistudio.google.com](https://aistudio.google.com/app/apikey)
5. Select your preferred model
6. Click "Save Settings"

### Optional Configuration

#### Add Example Emails (Recommended)

1. Go to the "Examples" tab
2. Click "Add Example"
3. Paste an example email that represents your preferred tone and style
4. Save the example
5. Repeat for multiple examples (2-3 examples work best)

#### Set Global Instructions (Recommended)

1. Go to the "Instructions" tab
2. Add any persistent instructions you want included with every generation
3. Example instructions:
   ```
   - Keep responses concise and professional
   - Always include a friendly greeting
   - Sign off with "Best regards"
   - Avoid overly formal language
   - Use bullet points when listing multiple items
   ```
4. Click "Save Instructions"

## Usage

### Generate a New Response

1. Open an email in Gmail that you want to respond to
2. Click "Reply" or "Compose"
3. In the compose window, you'll see two new buttons: "✨ Generate Response" and "🔧 Improve Draft"
4. Click "✨ Generate Response" to create a response from scratch
5. The AI will analyze the email thread and generate an appropriate response
6. Review and edit the generated response as needed
7. Send your email

### Improve an Existing Draft

1. Write a draft response in the Gmail compose window
2. Click "🔧 Improve Draft"
3. The AI will enhance your draft based on your instructions and examples
4. Review the improved version and make any final adjustments
5. Send your email

## How It Works

1. **Content Script**: Detects Gmail compose windows and adds assistant buttons
2. **Context Extraction**: Reads the email thread to understand the conversation
3. **API Integration**: Sends your context, instructions, and examples to your chosen LLM
4. **Response Generation**: The LLM generates or improves the email response
5. **Insertion**: The response is automatically inserted into the compose window

## Privacy & Security

- All API keys and settings are stored locally in your browser using Chrome's storage API
- Your data is never sent to any third-party servers except the LLM provider you choose
- The extension only has access to Gmail pages (no other websites)
- API keys are stored in your browser's secure storage

**Important Security Note**: This extension makes direct API calls from your browser to the LLM providers. This means:
- Your API key is visible in the browser's network traffic (only to you, not to other websites)
- Anyone with access to your browser's developer tools could potentially see your API key
- For production use, consider implementing a backend proxy server to handle API calls
- Always use API keys with rate limits and spending caps
- Regularly rotate your API keys

## Troubleshooting

### Buttons Not Appearing

- Make sure you're on `mail.google.com`
- Try refreshing the Gmail page
- Check that the extension is enabled in your browser
- Open the browser console (F12) and look for any errors

### API Errors

- Verify your API key is correct
- Check that you have sufficient credits/quota with your LLM provider
- Make sure you selected the correct provider in settings
- Try a different model if the current one is unavailable

### Generated Response Not Inserting

- Make sure the compose window is fully loaded before clicking the button
- Try clicking in the compose area first, then click the button
- Refresh Gmail and try again

## Development

### File Structure

```
email-responder/
├── manifest.json          # Extension configuration
├── popup.html            # Settings UI HTML
├── popup.css             # Settings UI styles
├── popup.js              # Settings UI logic
├── content.js            # Gmail integration script
├── content.css           # Gmail button styles
├── background.js         # API integration
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

### Adding a New LLM Provider

1. Add the provider to `popup.js` in the `modelConfigs` object
2. Add the API endpoint to `background.js` in `API_ENDPOINTS`
3. Implement the API call function in `background.js` (follow the pattern of existing functions)
4. Update the provider switch case in `handleGenerateResponse`

## API Key Security

Your API keys are stored using Chrome's `chrome.storage.local` API, which:
- Is isolated per extension
- Is not accessible to websites or other extensions
- Is synced if you enable Chrome sync (you can disable this if preferred)
- Is encrypted on disk by the browser

For maximum security:
- Only install this extension from trusted sources
- Use API keys with spending limits
- Monitor your API usage regularly
- Revoke and regenerate keys if you suspect compromise

## Credits

Built with:
- Chrome Extension Manifest V3
- Claude API (Anthropic)
- OpenAI API
- Gemini API (Google)

## License

MIT License - feel free to modify and distribute as needed.

## Support

For issues, questions, or feature requests, please open an issue on GitHub.
