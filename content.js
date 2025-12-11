// Content script for Gmail integration
// Debug logging can be enabled by uncommenting console.log statements throughout this file

// Wait for Gmail to fully load
let isGmailReady = false;
let composeObserver = null;

// Check if Gmail is loaded
function waitForGmail() {
  return new Promise((resolve) => {
    const checkGmail = setInterval(() => {
      if (document.querySelector('[role="main"]')) {
        clearInterval(checkGmail);
        isGmailReady = true;
        resolve();
      }
    }, 500);
  });
}

// Extract email thread context
function extractEmailThread() {
  const messages = [];

  // Try to find email messages in the thread
  const messageElements = document.querySelectorAll('[data-message-id], .gs, [role="listitem"]');

  messageElements.forEach(el => {
    // Try different selectors for email content
    const bodyEl = el.querySelector('.a3s.aiL, .ii.gt') || el.querySelector('[dir="ltr"]');
    if (bodyEl) {
      const text = bodyEl.innerText.trim();
      if (text && text.length > 10) {
        // Try to extract sender
        const senderEl = el.querySelector('.gD, [email]') || el.querySelector('[data-hovercard-id]');
        const sender = senderEl ? senderEl.getAttribute('email') || senderEl.innerText.trim() : 'Unknown';

        messages.push({
          sender: sender,
          content: text
        });
      }
    }
  });

  // If no messages found using specific selectors, try a more general approach
  if (messages.length === 0) {
    // Look for the main email content area
    const mainContent = document.querySelector('[role="main"]');
    if (mainContent) {
      const textContent = mainContent.innerText.trim();
      if (textContent) {
        messages.push({
          sender: 'Previous message',
          content: textContent.substring(0, 5000) // Limit to 5000 chars
        });
      }
    }
  }

  return messages;
}

// Extract current draft content
function getCurrentDraft(composeBox) {
  const editorEl = composeBox.querySelector('[role="textbox"][g_editable="true"], [contenteditable="true"].Am')
    || composeBox.querySelector('[contenteditable="true"]');

  if (editorEl) {
    return editorEl.innerText.trim();
  }
  return '';
}

// Insert text into compose box
function insertTextIntoCompose(composeBox, text) {
  const editorEl = composeBox.querySelector('[role="textbox"][g_editable="true"], [contenteditable="true"].Am')
    || composeBox.querySelector('[contenteditable="true"]');

  if (editorEl) {
    // Clear existing content
    editorEl.innerText = text;

    // Trigger input event to notify Gmail of the change
    editorEl.dispatchEvent(new Event('input', { bubbles: true }));
    editorEl.dispatchEvent(new Event('change', { bubbles: true }));

    return true;
  }
  return false;
}

// Create assistant button
function createAssistantButton(composeBox) {
  // Check if button already exists
  if (composeBox.querySelector('.email-assistant-btn')) {
    return;
  }

  // Find the formatting toolbar
  const toolbar = composeBox.querySelector('[role="toolbar"], .btC, .aDh, [command]')
    || composeBox.querySelector('.btC')
    || composeBox.querySelector('[role="button"]')?.parentElement;

  if (!toolbar) {
    // Toolbar not found, will retry
    return;
  }

  // Create button container
  const btnContainer = document.createElement('div');
  btnContainer.className = 'email-assistant-container';
  btnContainer.style.cssText = 'display: inline-flex; gap: 8px; margin-left: 8px; align-items: center;';

  // Generate button
  const generateBtn = document.createElement('button');
  generateBtn.className = 'email-assistant-btn T-I T-I-atl';
  generateBtn.innerHTML = '✨ Generate Response';
  generateBtn.style.cssText = `
    background: #1a73e8;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  `;

  generateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleGenerateResponse(composeBox, 'generate');
  });

  // Improve button
  const improveBtn = document.createElement('button');
  improveBtn.className = 'email-assistant-btn T-I T-I-atl';
  improveBtn.innerHTML = '🔧 Improve Draft';
  improveBtn.style.cssText = `
    background: #34a853;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  `;

  improveBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleGenerateResponse(composeBox, 'improve');
  });

  btnContainer.appendChild(generateBtn);
  btnContainer.appendChild(improveBtn);

  // Try to insert at the end of toolbar
  if (toolbar.parentElement) {
    toolbar.parentElement.insertBefore(btnContainer, toolbar.nextSibling);
  } else {
    toolbar.appendChild(btnContainer);
  }
}

// Handle generate/improve response
async function handleGenerateResponse(composeBox, mode) {

  // Check if API is configured
  const settings = await chrome.storage.local.get(['provider', 'apiKey', 'model']);
  if (!settings.apiKey) {
    showNotification('Please configure your API key in the extension settings', 'error');
    return;
  }

  // Extract context
  const emailThread = extractEmailThread();
  const currentDraft = getCurrentDraft(composeBox);

  if (mode === 'improve' && !currentDraft) {
    showNotification('Please write a draft first, then click "Improve Draft"', 'error');
    return;
  }

  if (emailThread.length === 0 && mode === 'generate') {
    showNotification('Could not extract email context. Make sure you have an email open.', 'error');
    return;
  }

  // Get global instructions and examples
  const data = await chrome.storage.local.get(['globalInstructions', 'examples']);

  // Show loading state
  showNotification('Generating response...', 'info');

  // Send request to background script
  chrome.runtime.sendMessage({
    action: 'generateResponse',
    payload: {
      mode,
      emailThread,
      currentDraft,
      globalInstructions: data.globalInstructions || '',
      examples: data.examples || [],
      provider: settings.provider,
      model: settings.model
    }
  }, (response) => {
    if (response.success) {
      insertTextIntoCompose(composeBox, response.text);
      showNotification('Response generated successfully!', 'success');
    } else {
      showNotification(`Error: ${response.error}`, 'error');
    }
  });
}

// Show notification
function showNotification(message, type) {
  // Remove existing notification
  const existing = document.querySelector('.email-assistant-notification');
  if (existing) {
    existing.remove();
  }

  const notification = document.createElement('div');
  notification.className = 'email-assistant-notification';

  const bgColor = type === 'error' ? '#d93025' : type === 'success' ? '#34a853' : '#1a73e8';

  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${bgColor};
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    font-size: 14px;
    font-weight: 500;
    max-width: 400px;
  `;

  notification.textContent = message;
  document.body.appendChild(notification);

  // Auto-remove after 4 seconds (unless it's an info message, those stay until replaced)
  if (type !== 'info') {
    setTimeout(() => {
      notification.remove();
    }, 4000);
  }
}

// Observe compose boxes
function observeComposeBoxes() {
  const observer = new MutationObserver((mutations) => {
    // Look for compose windows
    const composeBoxes = document.querySelectorAll('[role="dialog"]:not(.email-assistant-processed), .M9:not(.email-assistant-processed)');

    composeBoxes.forEach(box => {
      // Check if this is actually a compose box
      const hasTextField = box.querySelector('[role="textbox"][g_editable="true"], [contenteditable="true"]');
      if (hasTextField) {
        box.classList.add('email-assistant-processed');

        // Wait a bit for Gmail to fully render the compose box
        setTimeout(() => {
          createAssistantButton(box);
        }, 500);
      }
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Also check for existing compose boxes
  setTimeout(() => {
    const existingBoxes = document.querySelectorAll('[role="dialog"], .M9');
    existingBoxes.forEach(box => {
      const hasTextField = box.querySelector('[role="textbox"][g_editable="true"], [contenteditable="true"]');
      if (hasTextField && !box.classList.contains('email-assistant-processed')) {
        box.classList.add('email-assistant-processed');
        createAssistantButton(box);
      }
    });
  }, 1000);

  return observer;
}

// Initialize
async function init() {
  await waitForGmail();
  composeObserver = observeComposeBoxes();
}

// Start
init();
