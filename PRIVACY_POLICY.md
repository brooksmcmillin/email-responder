# Privacy Policy for Gmail Response Assistant

**Last Updated: December 10, 2024**

## Overview

Gmail Response Assistant ("the Extension") is a browser extension that helps users compose and improve email responses using AI language models. This privacy policy explains how the Extension handles your data.

## Information Collection and Use

### What We Collect

The Extension stores the following information **locally on your device only**:

1. **API Keys**: Your API key for Claude, ChatGPT, or Gemini (whichever provider you choose)
2. **Settings**: Your selected LLM provider and model preferences
3. **Custom Instructions**: Any persistent instructions you've saved
4. **Example Emails**: Any example emails you've saved to demonstrate your preferred tone/style

### What We Don't Collect

- We do NOT collect, transmit, or store any of your data on external servers
- We do NOT track your usage or behavior
- We do NOT collect analytics or telemetry
- We do NOT share your data with any third parties (except as described below)

## How Your Data Is Used

### Local Storage Only

All data mentioned above is stored exclusively in your browser's local storage using the Chrome Storage API. This data:
- Never leaves your device except when making API calls (see below)
- Is not accessible to any websites you visit
- Is not shared with the extension developer
- Is not transmitted to any servers we control

### API Calls to LLM Providers

When you click "Generate Response" or "Improve Draft", the Extension sends information to your chosen AI provider (Anthropic, OpenAI, or Google):

**What is sent:**
- The email thread content you're responding to
- Your current draft (if using "Improve Draft")
- Your custom instructions (if any)
- Your example emails (if any)

**Important:** This data is sent directly from your browser to the AI provider's API. We (the extension developers) never see or store this data.

**Data Processing by AI Providers:**
Each AI provider has their own privacy policy and data handling practices:
- Claude (Anthropic): https://www.anthropic.com/privacy
- ChatGPT (OpenAI): https://openai.com/privacy
- Gemini (Google): https://policies.google.com/privacy

Please review the privacy policy of your chosen provider to understand how they handle your data.

## Data Security

### API Keys

Your API keys are stored securely in Chrome's local storage, which:
- Is encrypted on disk
- Is isolated per extension (other extensions cannot access it)
- Is not accessible to websites

**However**, because the Extension makes direct API calls from your browser:
- Your API key is visible in your browser's network traffic (only to you via Developer Tools)
- Anyone with physical access to your computer could potentially extract your API key
- We recommend using API keys with spending limits and rate limits
- Regularly rotate your API keys for security

### Email Content

Email content is only processed when you explicitly click a button ("Generate Response" or "Improve Draft"). The Extension:
- Does NOT automatically read or process your emails
- Does NOT store email content (except temporarily in memory during processing)
- Does NOT transmit emails except when you trigger a generation/improvement

## Permissions Explanation

The Extension requires the following permissions:

1. **storage**: To save your settings, API keys, instructions, and examples locally
2. **activeTab**: To interact with the Gmail compose window when you click our buttons
3. **https://mail.google.com/\***: To add buttons to Gmail's compose interface and read email context
4. **API endpoints** (anthropic.com, openai.com, generativelanguage.googleapis.com): To make API calls to your chosen LLM provider

We only use these permissions for their stated purposes and do not access any data beyond what's necessary for the Extension's functionality.

## Third-Party Services

The Extension integrates with third-party AI services:

1. **Anthropic (Claude API)**: When you select Claude as your provider
2. **OpenAI (ChatGPT API)**: When you select ChatGPT as your provider
3. **Google (Gemini API)**: When you select Gemini as your provider

Your interactions with these services are governed by their respective terms of service and privacy policies. We have no control over and assume no responsibility for the privacy practices of these third-party services.

## Data Retention

- All locally stored data (API keys, settings, instructions, examples) remains on your device until you:
  - Manually clear it through the Extension's interface
  - Uninstall the Extension
  - Clear your browser's extension data

## Children's Privacy

The Extension is not intended for use by children under 13. We do not knowingly collect information from children under 13.

## Changes to This Privacy Policy

We may update this privacy policy from time to time. We will notify users of any material changes by updating the "Last Updated" date at the top of this policy.

## Your Rights

You have the right to:
- Access your locally stored data (via Chrome DevTools or the Extension's interface)
- Delete your data at any time (by clearing settings or uninstalling the Extension)
- Stop using the Extension at any time

## Contact

For questions about this privacy policy or the Extension's privacy practices, please contact:

email-responder@brooksmcmillin.com 

## Data Protection (GDPR/CCPA Compliance)

For users in the EU or California:

- **Right to Access**: All your data is stored locally and accessible through the Extension interface
- **Right to Deletion**: You can delete all data by clearing the Extension's storage or uninstalling
- **Right to Portability**: Your data is stored locally and you have full access to export it
- **Data Minimization**: We only collect the minimum data necessary for functionality
- **Purpose Limitation**: Data is only used for the stated purpose (email response generation)

Since all data is stored locally on your device and we do not collect or process it on our servers, most data protection regulations do not apply to our data handling. However, please note that data sent to third-party AI providers is subject to their privacy policies.

## Consent

By using the Gmail Response Assistant Extension, you consent to this privacy policy and agree to its terms. You also acknowledge that when using the Extension, you are choosing to send your email content to a third-party AI provider and are subject to their privacy practices.
