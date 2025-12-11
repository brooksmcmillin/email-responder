// Background service worker for API calls
// Debug logging can be enabled by uncommenting the line below
// console.log('Gmail Response Assistant: Background script loaded');

// API endpoints
const API_ENDPOINTS = {
  claude: 'https://api.anthropic.com/v1/messages',
  openai: 'https://api.openai.com/v1/chat/completions',
  gemini: 'https://generativelanguage.googleapis.com/v1beta/models'
};

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'generateResponse') {
    handleGenerateResponse(request.payload)
      .then(result => sendResponse(result))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Keep channel open for async response
  }
});

// Main handler for generating responses
async function handleGenerateResponse(payload) {
  const { mode, emailThread, currentDraft, globalInstructions, examples, provider, model } = payload;

  try {
    // Get API key from storage
    const settings = await chrome.storage.local.get(['apiKey']);
    if (!settings.apiKey) {
      throw new Error('API key not configured');
    }

    // Build prompt
    const prompt = buildPrompt(mode, emailThread, currentDraft, globalInstructions, examples);

    // Call appropriate API
    let responseText;
    switch (provider) {
      case 'claude':
        responseText = await callClaudeAPI(settings.apiKey, model, prompt);
        break;
      case 'openai':
        responseText = await callOpenAIAPI(settings.apiKey, model, prompt);
        break;
      case 'gemini':
        responseText = await callGeminiAPI(settings.apiKey, model, prompt);
        break;
      default:
        throw new Error('Unknown provider');
    }

    return { success: true, text: responseText };
  } catch (error) {
    console.error('Error generating response:', error);
    return { success: false, error: error.message };
  }
}

// Build prompt for LLM
function buildPrompt(mode, emailThread, currentDraft, globalInstructions, examples) {
  let prompt = '';

  if (mode === 'generate') {
    prompt += 'You are an email response assistant. Your task is to generate a professional email response based on the email thread below.\n\n';
  } else {
    prompt += 'You are an email response assistant. Your task is to improve the draft email response below based on the email thread context.\n\n';
  }

  // Add global instructions
  if (globalInstructions) {
    prompt += `IMPORTANT INSTRUCTIONS (always follow these):\n${globalInstructions}\n\n`;
  }

  // Add examples
  if (examples && examples.length > 0) {
    prompt += 'EXAMPLE EMAILS (use these as reference for tone and style):\n\n';
    examples.forEach((ex, idx) => {
      prompt += `Example ${idx + 1}${ex.name ? ` (${ex.name})` : ''}:\n${ex.text}\n\n`;
    });
    prompt += '---\n\n';
  }

  // Add email thread context
  if (emailThread && emailThread.length > 0) {
    prompt += 'EMAIL THREAD CONTEXT:\n\n';
    emailThread.forEach((msg, idx) => {
      prompt += `Message ${idx + 1} from ${msg.sender}:\n${msg.content}\n\n`;
    });
    prompt += '---\n\n';
  }

  // Add current draft if improving
  if (mode === 'improve' && currentDraft) {
    prompt += `CURRENT DRAFT TO IMPROVE:\n${currentDraft}\n\n---\n\n`;
  }

  // Final instructions
  if (mode === 'generate') {
    prompt += 'Please generate an appropriate email response. Only provide the email body text, without any subject line or metadata. Do not include explanations or meta-commentary - just the email content itself.';
  } else {
    prompt += 'Please improve the draft email. Only provide the improved email body text, without any subject line or metadata. Do not include explanations or meta-commentary - just the improved email content itself.';
  }

  return prompt;
}

// Call Claude API
async function callClaudeAPI(apiKey, model, prompt) {
  const response = await fetch(API_ENDPOINTS.claude, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: model || 'claude-sonnet-4-5-20250929',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    })
  });

  if (!response.ok) {
    let errorMessage = `API request failed with status ${response.status}`;
    try {
      const error = await response.json();
      errorMessage = error.error?.message || error.message || errorMessage;
    } catch (e) {
      // Failed to parse error response
    }
    throw new Error(errorMessage);
  }

  const data = await response.json();
  if (!data.content || !data.content[0] || !data.content[0].text) {
    throw new Error('Unexpected API response format');
  }
  return data.content[0].text;
}

// Call OpenAI API
async function callOpenAIAPI(apiKey, model, prompt) {
  const response = await fetch(API_ENDPOINTS.openai, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: model || 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful email writing assistant. Provide only the email body text without any additional commentary or explanations.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 2048,
      temperature: 0.7
    })
  });

  if (!response.ok) {
    let errorMessage = `API request failed with status ${response.status}`;
    try {
      const error = await response.json();
      errorMessage = error.error?.message || error.message || errorMessage;
    } catch (e) {
      // Failed to parse error response
    }
    throw new Error(errorMessage);
  }

  const data = await response.json();
  if (!data.choices || !data.choices[0] || !data.choices[0].message || !data.choices[0].message.content) {
    throw new Error('Unexpected API response format');
  }
  return data.choices[0].message.content;
}

// Call Gemini API
async function callGeminiAPI(apiKey, model, prompt) {
  const modelName = model || 'gemini-1.5-pro';
  const endpoint = `${API_ENDPOINTS.gemini}/${modelName}:generateContent?key=${apiKey}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ],
      generationConfig: {
        maxOutputTokens: 2048,
        temperature: 0.7
      }
    })
  });

  if (!response.ok) {
    let errorMessage = `API request failed with status ${response.status}`;
    try {
      const error = await response.json();
      errorMessage = error.error?.message || error.message || errorMessage;
    } catch (e) {
      // Failed to parse error response
    }
    throw new Error(errorMessage);
  }

  const data = await response.json();
  if (!data.candidates || !data.candidates[0] || !data.candidates[0].content ||
      !data.candidates[0].content.parts || !data.candidates[0].content.parts[0] ||
      !data.candidates[0].content.parts[0].text) {
    throw new Error('Unexpected API response format');
  }
  return data.candidates[0].content.parts[0].text;
}
