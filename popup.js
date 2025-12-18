// Tab switching
document.querySelectorAll('.tab-button').forEach(button => {
  button.addEventListener('click', () => {
    const tabName = button.dataset.tab;

    // Update active tab button
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Update active tab content
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`${tabName}-tab`).classList.add('active');
  });
});

// Model configurations
const modelConfigs = {
  claude: [
    { value: 'claude-opus-4-5-20251101', label: 'Claude Opus 4.5 (Most capable)' },
    { value: 'claude-sonnet-4-5-20250929', label: 'Claude Sonnet 4.5 (Balanced)' },
    { value: 'claude-3-5-sonnet-20241022', label: 'Claude 3.5 Sonnet' },
    { value: 'claude-3-5-haiku-20241022', label: 'Claude 3.5 Haiku (Fast)' }
  ],
  openai: [
    { value: 'gpt-4o', label: 'GPT-4o (Recommended)' },
    { value: 'gpt-4o-mini', label: 'GPT-4o Mini (Fast)' },
    { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' }
  ],
  gemini: [
    { value: 'gemini-2.0-flash-exp', label: 'Gemini 2.0 Flash (Experimental)' },
    { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
    { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash' }
  ]
};

// Update model dropdown based on provider
function updateModelDropdown(provider) {
  const modelSelect = document.getElementById('model');
  modelSelect.innerHTML = '';

  const models = modelConfigs[provider] || modelConfigs.claude;
  models.forEach(model => {
    const option = document.createElement('option');
    option.value = model.value;
    option.textContent = model.label;
    modelSelect.appendChild(option);
  });
}

// Provider change handler
document.getElementById('provider').addEventListener('change', (e) => {
  updateModelDropdown(e.target.value);
});

// Load settings
async function loadSettings() {
  const data = await chrome.storage.local.get(['provider', 'apiKey', 'model', 'globalInstructions', 'examples']);

  if (data.provider) {
    document.getElementById('provider').value = data.provider;
    updateModelDropdown(data.provider);
  } else {
    updateModelDropdown('claude');
  }

  if (data.apiKey) {
    document.getElementById('api-key').value = data.apiKey;
  }

  if (data.model) {
    document.getElementById('model').value = data.model;
  }

  if (data.globalInstructions) {
    document.getElementById('global-instructions').value = data.globalInstructions;
  }

  if (data.examples) {
    renderExamples(data.examples);
  }
}

// Save settings
document.getElementById('save-settings').addEventListener('click', async () => {
  const provider = document.getElementById('provider').value;
  const apiKey = document.getElementById('api-key').value;
  const model = document.getElementById('model').value;

  if (!apiKey) {
    showStatus('settings-status', 'Please enter an API key', 'error');
    return;
  }

  await chrome.storage.local.set({ provider, apiKey, model });
  showStatus('settings-status', 'Settings saved successfully!', 'success');
});

// Save instructions
document.getElementById('save-instructions').addEventListener('click', async () => {
  const globalInstructions = document.getElementById('global-instructions').value;
  await chrome.storage.local.set({ globalInstructions });
  showStatus('instructions-status', 'Instructions saved successfully!', 'success');
});

// Show status message
function showStatus(elementId, message, type) {
  const statusEl = document.getElementById(elementId);
  statusEl.textContent = message;
  statusEl.className = `status-message ${type}`;

  setTimeout(() => {
    statusEl.style.display = 'none';
  }, 3000);
}

// Examples management
let examples = [];

function renderExamples(examplesList) {
  examples = examplesList || [];
  const container = document.getElementById('examples-list');

  if (examples.length === 0) {
    container.innerHTML = '<p class="help-text">No examples saved yet. Add your first example to get started.</p>';
    return;
  }

  container.innerHTML = '';
  examples.forEach((example, index) => {
    const div = document.createElement('div');
    div.className = 'example-item';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'example-content';

    const nameDiv = document.createElement('div');
    nameDiv.className = 'example-name';
    nameDiv.textContent = example.name || `Example ${index + 1}`;

    const previewDiv = document.createElement('div');
    previewDiv.className = 'example-preview';
    previewDiv.textContent = example.text.substring(0, 100) + '...';

    contentDiv.appendChild(nameDiv);
    contentDiv.appendChild(previewDiv);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'example-actions';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger';
    deleteBtn.setAttribute('data-index', index);
    deleteBtn.textContent = 'Delete';

    actionsDiv.appendChild(deleteBtn);

    div.appendChild(contentDiv);
    div.appendChild(actionsDiv);
    container.appendChild(div);
  });

  // Add delete handlers
  container.querySelectorAll('.btn-danger').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const index = parseInt(e.target.dataset.index);
      examples.splice(index, 1);
      await chrome.storage.local.set({ examples });
      renderExamples(examples);
    });
  });
}

// Show example form
document.getElementById('add-example').addEventListener('click', () => {
  document.getElementById('example-form').style.display = 'flex';
  document.getElementById('example-name').value = '';
  document.getElementById('example-text').value = '';
});

// Cancel example
document.getElementById('cancel-example').addEventListener('click', () => {
  document.getElementById('example-form').style.display = 'none';
});

// Save example
document.getElementById('save-example').addEventListener('click', async () => {
  const name = document.getElementById('example-name').value;
  const text = document.getElementById('example-text').value;

  if (!text.trim()) {
    alert('Please enter example text');
    return;
  }

  examples.push({ name: name || `Example ${examples.length + 1}`, text });
  await chrome.storage.local.set({ examples });
  renderExamples(examples);
  document.getElementById('example-form').style.display = 'none';
});

// Initialize
loadSettings();
