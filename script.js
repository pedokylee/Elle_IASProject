// ============================================
//  CipherCore — script.js
//  Vigenère Cipher: Encrypt & Decrypt Logic
// ============================================

let currentMode = 'encrypt';

/**
 * Vigenère Cipher core function.
 * @param {string} text    - The input text to process.
 * @param {string} key     - The cipher key (letters only).
 * @param {boolean} encrypt - true = encrypt, false = decrypt.
 * @returns {string|null}  - Processed text, or null if key is invalid.
 */
function vigenere(text, key, encrypt) {
  if (!key) return null;

  // Sanitize key: uppercase letters only
  key = key.toUpperCase().replace(/[^A-Z]/g, '');
  if (!key.length) return null;

  let result = '';
  let ki = 0; // Key index (only advances on alpha characters)

  for (let i = 0; i < text.length; i++) {
    const ch   = text[i];
    const code = ch.charCodeAt(0);

    if (code >= 65 && code <= 90) {
      // Uppercase letter
      const shift   = key.charCodeAt(ki % key.length) - 65;
      const newCode = encrypt
        ? ((code - 65 + shift) % 26) + 65
        : ((code - 65 - shift + 26) % 26) + 65;
      result += String.fromCharCode(newCode);
      ki++;

    } else if (code >= 97 && code <= 122) {
      // Lowercase letter
      const shift   = key.charCodeAt(ki % key.length) - 65;
      const newCode = encrypt
        ? ((code - 97 + shift) % 26) + 97
        : ((code - 97 - shift + 26) % 26) + 97;
      result += String.fromCharCode(newCode);
      ki++;

    } else {
      // Non-alphabetic character — leave unchanged
      result += ch;
    }
  }

  return result;
}

/**
 * Switches the UI between Encrypt and Decrypt modes.
 * @param {string} mode - 'encrypt' or 'decrypt'
 */
function switchMode(mode) {
  currentMode = mode;

  const eTab       = document.getElementById('encryptTab');
  const dTab       = document.getElementById('decryptTab');
  const btn        = document.getElementById('actionBtn');
  const inputLabel = document.getElementById('inputLabel');
  const outputLabel= document.getElementById('outputLabel');
  const inputText  = document.getElementById('inputText');

  eTab.className = 'mode-btn encrypt' + (mode === 'encrypt' ? ' active' : '');
  dTab.className = 'mode-btn decrypt' + (mode === 'decrypt' ? ' active' : '');

  if (mode === 'encrypt') {
    btn.textContent      = '🔒 ENCRYPT MESSAGE';
    btn.className        = 'action-btn encrypt-btn';
    inputLabel.textContent  = 'Input Message';
    outputLabel.textContent = 'Encrypted Output';
    inputText.placeholder   = 'Type your message here...';
  } else {
    btn.textContent      = '🔓 DECRYPT MESSAGE';
    btn.className        = 'action-btn decrypt-btn';
    inputLabel.textContent  = 'Encrypted Text';
    outputLabel.textContent = 'Decrypted Output';
    inputText.placeholder   = 'Paste encrypted text here...';
  }

  // Clear previous output and errors
  const out = document.getElementById('outputBox');
  out.innerHTML = '<span class="output-placeholder">Output will appear here...</span>';
  out.classList.remove('has-content', 'output-reveal');
  document.getElementById('errorMsg').style.display = 'none';
}

/**
 * Reads user inputs, validates them, runs the cipher, and displays the result.
 */
function processInput() {
  const text    = document.getElementById('inputText').value;
  const key     = document.getElementById('keyInput').value;
  const errorEl = document.getElementById('errorMsg');
  const outBox  = document.getElementById('outputBox');

  // Hide any previous error
  errorEl.style.display = 'none';

  // Input validation
  if (!text.trim()) {
    showError('Please enter a message to process.');
    return;
  }
  if (!key.trim()) {
    showError('Please enter a cipher key (letters only).');
    return;
  }
  const cleanKey = key.replace(/[^a-zA-Z]/g, '');
  if (!cleanKey) {
    showError('Key must contain at least one letter.');
    return;
  }

  // Run cipher
  const result = vigenere(text, cleanKey, currentMode === 'encrypt');
  if (result === null) {
    showError('Something went wrong. Please check your inputs.');
    return;
  }

  // Display result with animation
  outBox.innerHTML = '';
  outBox.textContent = result;
  outBox.classList.add('has-content', 'output-reveal');
  setTimeout(() => outBox.classList.remove('output-reveal'), 500);
}

/**
 * Displays an error message below the action button.
 * @param {string} msg - Error message to show.
 */
function showError(msg) {
  const el = document.getElementById('errorMsg');
  el.textContent = '⚠ ' + msg;
  el.style.display = 'block';
}

/**
 * Copies the output text to the user's clipboard.
 */
function copyOutput() {
  const text = document.getElementById('outputBox').textContent;
  if (!text || text === 'Output will appear here...') return;

  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copy';
      btn.classList.remove('copied');
    }, 2000);
  });
}

/**
 * Populates the Sample Run table on page load
 * to demonstrate how the cipher works.
 */
window.onload = function () {
  const sampleText = 'Hello World 2025!';
  const sampleKey  = 'NETWORK';
  const enc = vigenere(sampleText, sampleKey, true);
  const dec = vigenere(enc, sampleKey, false);
  document.getElementById('sampleEncrypted').textContent = enc;
  document.getElementById('sampleDecrypted').textContent = dec;
};