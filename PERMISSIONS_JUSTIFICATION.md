# Permissions Justification

This document explains why the Gmail Response Assistant extension requires each permission listed in the manifest.

## Required Permissions

### 1. `storage`

**Why it's needed:**
- To save user settings (selected LLM provider, model choice)
- To securely store the user's API key locally
- To save custom instructions that the user wants applied to all generations
- To store example emails that demonstrate the user's preferred tone/style

**How it's used:**
- All data is stored locally using `chrome.storage.local`
- No data is transmitted to external servers except as part of API calls
- Users can clear this data at any time through the extension popup

**Relevant code:**
- `popup.js`: Lines where we save/load settings, examples, and instructions
- `background.js`: Reading settings to make API calls

### 2. `activeTab`

**Why it's needed:**
- To interact with the currently active Gmail compose window
- To insert generated/improved text into the email compose area

**How it's used:**
- Only activates when the user is on mail.google.com
- Only accesses the page when user explicitly clicks our buttons
- Does not run on any other websites

**Relevant code:**
- `content.js`: Inserting text into Gmail compose window (`insertTextIntoCompose` function)

### 3. Host Permission: `https://mail.google.com/*`

**Why it's needed:**
- To inject our content script into Gmail pages
- To detect Gmail compose windows and add our assistant buttons
- To read email thread context when user requests generation

**How it's used:**
- Content script adds "Generate Response" and "Improve Draft" buttons to compose windows
- Extracts email thread content only when user clicks a button
- Inserts AI-generated responses into the compose area

**Relevant code:**
- `content.js`: Entire file - adds buttons, reads context, inserts responses
- `manifest.json`: Content script only runs on mail.google.com

### 4. Host Permission: `https://api.anthropic.com/*`

**Why it's needed:**
- To make API calls to Claude (Anthropic's AI service)
- Required for users who choose Claude as their LLM provider

**How it's used:**
- Only used when user selects Claude as provider
- Makes POST requests to generate/improve email responses
- User's API key is sent in headers (stored locally, never on our servers)

**Relevant code:**
- `background.js`: `callClaudeAPI` function (lines ~107-134)

### 5. Host Permission: `https://api.openai.com/*`

**Why it's needed:**
- To make API calls to ChatGPT (OpenAI's AI service)
- Required for users who choose ChatGPT as their LLM provider

**How it's used:**
- Only used when user selects ChatGPT as provider
- Makes POST requests to generate/improve email responses
- User's API key is sent in headers (stored locally, never on our servers)

**Relevant code:**
- `background.js`: `callOpenAIAPI` function (lines ~136-163)

### 6. Host Permission: `https://generativelanguage.googleapis.com/*`

**Why it's needed:**
- To make API calls to Gemini (Google's AI service)
- Required for users who choose Gemini as their LLM provider

**How it's used:**
- Only used when user selects Gemini as provider
- Makes POST requests to generate/improve email responses
- User's API key is sent as URL parameter (stored locally, never on our servers)

**Relevant code:**
- `background.js`: `callGeminiAPI` function (lines ~165-198)

## Permissions We Don't Request

To demonstrate our commitment to user privacy, we explicitly DO NOT request:

- ❌ `tabs` - We don't need to see or manipulate browser tabs
- ❌ `history` - We don't access browsing history
- ❌ `cookies` - We don't read or modify cookies
- ❌ `webRequest` - We don't intercept network requests
- ❌ Broad host permissions like `<all_urls>` or `*://*/*`
- ❌ `identity` - We don't access user identity or OAuth tokens
- ❌ `management` - We don't manage other extensions
- ❌ `downloads` - We don't download files

## Data Handling Summary

### What data leaves the user's device:
1. **To AI Providers (only when user clicks our buttons):**
   - Email thread content
   - User's draft (if improving)
   - Custom instructions
   - Example emails
   - API key (in request headers/params)

### What data stays on the user's device:
1. **In chrome.storage.local:**
   - API key
   - Settings (provider, model)
   - Custom instructions
   - Example emails

### What data we (extension developers) receive:
- **Nothing** - We do not collect, transmit, or store any user data on our servers
- We have no backend infrastructure
- All API calls go directly from user's browser to the AI provider they choose

## Security Measures

1. **API Keys:**
   - Stored in Chrome's secure local storage
   - Never transmitted except to the chosen AI provider
   - Not accessible to websites or other extensions

2. **Email Content:**
   - Only accessed when user explicitly clicks a button
   - Not stored persistently (only in memory during processing)
   - Only sent to the AI provider the user configured

3. **Minimal Permissions:**
   - We only request the minimum permissions necessary
   - Each permission has a specific, justified use case
   - No broad or unnecessary permissions

## Compliance

This extension complies with:
- Chrome Web Store Developer Program Policies
- Limited Use disclosure requirements for Gmail API access
- User Data Privacy requirements (all data stored locally)
- Secure Handling requirements (API keys in secure storage)

## Questions for Reviewers

If you have questions about any permission usage:
1. Check the relevant code files listed above
2. All source code is available for inspection
3. Contact the developer at [your email] for clarification

## Testing Verification

To verify permission usage:
1. Install the extension
2. Open Chrome DevTools → Network tab
3. Click "Generate Response" in Gmail
4. Observe: Only Gmail is accessed for reading, only the selected AI API is called for generation
5. No other network requests are made
