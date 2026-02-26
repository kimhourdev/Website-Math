// =======================================
// Helper functions
// =======================================

// Positive modulo (to handle negative values)
function mod(n, m) {
  return ((n % m) + m) % m;
}

// GCD (to check coprime in Affine)
function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}

// Modular inverse (for Affine decryption)
function modInverse(a, m) {
  a = mod(a, m);
  for (let x = 1; x < m; x++) {
    if (mod(a * x, m) === 1) return x;
  }
  return null;
}

// =======================================
// 1. Caesar Cipher (shift = 3)
// =======================================
function caesarEncrypt() {
  const input = document.getElementById("caesarTxt");
  const resultSpan = document.getElementById("caesarRes");
  if (!input || !resultSpan) return;
  
  const text = input.value.toUpperCase().trim();
  if (!text) { resultSpan.innerText = "Please enter text"; return; }

  let result = "";
  for (let char of text) {
    if (char >= "A" && char <= "Z") {
      result += String.fromCharCode(mod(char.charCodeAt(0) - 65 + 3, 26) + 65);
    } else { result += char; }
  }
  resultSpan.innerText = result;
}

function caesarDecrypt() {
  const input = document.getElementById("caesarTxt");
  const resultSpan = document.getElementById("caesarRes");
  if (!input || !resultSpan) return;
  
  const text = input.value.toUpperCase().trim();
  if (!text) { resultSpan.innerText = "Please enter text"; return; }

  let result = "";
  for (let char of text) {
    if (char >= "A" && char <= "Z") {
      result += String.fromCharCode(mod(char.charCodeAt(0) - 65 - 3, 26) + 65);
    } else { result += char; }
  }
  resultSpan.innerText = result;
}

// =======================================
// 2. General Shift Cipher (dynamic shift)
// =======================================
function generalShift(isDecrypt = false) {
  const textInput = document.getElementById("gshiftTxt");
  const keyInput = document.getElementById("gshiftKey");
  const resultSpan = document.getElementById("gshiftRes");
  if (!textInput || !keyInput || !resultSpan) return;

  const text = textInput.value.toUpperCase().trim();
  let shift = Number(keyInput.value) || 0;
  if (!text) { resultSpan.innerText = "Please enter text"; return; }
  if (isDecrypt) shift = -shift;

  let result = "";
  for (let char of text) {
    if (char >= "A" && char <= "Z") {
      result += String.fromCharCode(mod(char.charCodeAt(0) - 65 + shift, 26) + 65);
    } else { result += char; }
  }
  resultSpan.innerText = result;
}

// =======================================
// 3. Affine Cipher
// =======================================
function affineEncrypt() {
  const textInput = document.getElementById("affineTxt");
  const aInput = document.getElementById("affA");
  const bInput = document.getElementById("affB");
  const resultSpan = document.getElementById("affineRes");
  if (!textInput || !aInput || !bInput || !resultSpan) return;

  const text = textInput.value.toUpperCase().trim();
  const a = Number(aInput.value) || 5;
  const b = Number(bInput.value) || 8;
  if (!text) { resultSpan.innerText = "Please enter text"; return; }

  if (gcd(a, 26) !== 1) {
    resultSpan.innerText = "Error: a must be coprime with 26";
    return;
  }

  let result = "";
  for (let char of text) {
    if (char >= "A" && char <= "Z") {
      let x = char.charCodeAt(0) - 65;
      result += String.fromCharCode(mod(a * x + b, 26) + 65);
    } else { result += char; }
  }
  resultSpan.innerText = result;
}

function affineDecrypt() {
  const textInput = document.getElementById("affineTxt");
  const aInput = document.getElementById("affA");
  const bInput = document.getElementById("affB");
  const resultSpan = document.getElementById("affineRes");
  if (!textInput || !aInput || !bInput || !resultSpan) return;

  const text = textInput.value.toUpperCase().trim();
  const a = Number(aInput.value) || 5;
  const b = Number(bInput.value) || 8;
  if (!text) { resultSpan.innerText = "Please enter text"; return; }

  const inv = modInverse(a, 26);
  if (!inv) { resultSpan.innerText = "Error: No modular inverse for a"; return; }

  let result = "";
  for (let char of text) {
    if (char >= "A" && char <= "Z") {
      let y = char.charCodeAt(0) - 65;
      result += String.fromCharCode(mod(inv * (y - b), 26) + 65);
    } else { result += char; }
  }
  resultSpan.innerText = result;
}

// =======================================
// 4. Transposition Cipher (reverse)
// =======================================
function transReverse() {
  const input = document.getElementById("transTxt");
  const resultSpan = document.getElementById("transRes");
  if (!input || !resultSpan) return;

  const text = input.value.trim();
  if (!text) { resultSpan.innerText = "Please enter text"; return; }

  resultSpan.innerText = text.split("").reverse().join("");
}

// =======================================
// 5. RSA Toy Cipher (simple integer version)
// =======================================
function rsaGenerate() {
  const pInput = document.getElementById("rsaP");
  const qInput = document.getElementById("rsaQ");
  const resultSpan = document.getElementById("rsaKeyRes");
  const nInput = document.getElementById("rsaN");
  if (!pInput || !qInput || !resultSpan || !nInput) return;

  const p = Number(pInput.value);
  const q = Number(qInput.value);
  if (isNaN(p) || isNaN(q) || p < 10 || q < 10) {
    resultSpan.innerText = "Please enter integers ≥ 10 for p and q"; return;
  }

  const n = p * q;
  resultSpan.innerText = `n = ${n} (p = ${p}, q = ${q})`;
  nInput.value = n; // auto-fill
}

function rsaToyEncrypt() {
  const textInput = document.getElementById("rsaEncTxt");
  const eInput = document.getElementById("rsaE");
  const nInput = document.getElementById("rsaN");
  const resultSpan = document.getElementById("rsaEncRes");
  if (!textInput || !eInput || !nInput || !resultSpan) return;

  const text = textInput.value.toUpperCase().trim();
  const e = Number(eInput.value);
  const n = Number(nInput.value);
  if (!text) { resultSpan.innerText = "Please enter text"; return; }

  let result = "";
  for (let char of text) {
    if (char >= "A" && char <= "Z") {
      let x = char.charCodeAt(0) - 65;
      result += Math.pow(x, e) % n + " ";
    } else { result += char + " "; }
  }
  resultSpan.innerText = result.trim() || "No letters could be encrypted";
}

function rsaToyDecrypt() {
  const textInput = document.getElementById("rsaDecTxt");
  const dInput = document.getElementById("rsaD");
  const nInput = document.getElementById("rsaDecN");
  const resultSpan = document.getElementById("rsaDecRes");
  if (!textInput || !dInput || !nInput || !resultSpan) return;

  const ciphertext = textInput.value.trim();
  const d = Number(dInput.value);
  const n = Number(nInput.value);
  if (!ciphertext) { resultSpan.innerText = "Please enter ciphertext"; return; }

  let result = "";
  const numbers = ciphertext.split(/\s+/);
  for (let numStr of numbers) {
    const c = Number(numStr);
    if (isNaN(c)) { result += numStr + " "; continue; }
    let m = Math.pow(c, d) % n;
    result += (m >= 0 && m <= 25) ? String.fromCharCode(m + 65) : m + " ";
  }
  resultSpan.innerText = result.trim() || "No result";
}