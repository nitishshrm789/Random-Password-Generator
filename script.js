// Password generator functions
const passwordEl = document.getElementById("password");
const lengthRange = document.getElementById("lengthRange");
const lengthNumber = document.getElementById("lengthNumber");
const lowerEl = document.getElementById("lowercase");
const upperEl = document.getElementById("uppercase");
const numberEl = document.getElementById("numbers");
const symbolEl = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const strengthEl = document.getElementById("strength");
const strengthText = document.getElementById("strengthText");

// utility random generators
const randomFunc = {
  lower: () => String.fromCharCode(Math.floor(Math.random() * 26) + 97),
  upper: () => String.fromCharCode(Math.floor(Math.random() * 26) + 65),
  number: () => String.fromCharCode(Math.floor(Math.random() * 10) + 48),
  symbol: () =>
    "!@#$%^&*(){}[]=<>/,.?~|+-_".charAt(Math.floor(Math.random() * 27)),
};

function generatePassword(length, hasLower, hasUpper, hasNumber, hasSymbol) {
  const types = [];
  if (hasLower) types.push("lower");
  if (hasUpper) types.push("upper");
  if (hasNumber) types.push("number");
  if (hasSymbol) types.push("symbol");

  if (types.length === 0) return "";

  // ensure at least one of each selected type
  const passwordChars = [];
  types.forEach((t) => passwordChars.push(randomFunc[t]()));

  for (let i = passwordChars.length; i < length; i++) {
    const randType = types[Math.floor(Math.random() * types.length)];
    passwordChars.push(randomFunc[randType]());
  }

  // shuffle
  for (let i = passwordChars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [passwordChars[i], passwordChars[j]] = [passwordChars[j], passwordChars[i]];
  }

  return passwordChars.join("");
}

function updateStrength(password) {
  const len = password.length;
  let score = 0;
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  if (len >= 8) score += 1;
  if (len >= 12) score += 1;

  strengthEl.classList.remove("weak", "medium", "strong", "verystrong");
  if (score <= 2) {
    strengthEl.classList.add("weak");
    strengthText.textContent = "Weak";
  } else if (score <= 4) {
    strengthEl.classList.add("medium");
    strengthText.textContent = "Medium";
  } else if (score === 5) {
    strengthEl.classList.add("strong");
    strengthText.textContent = "Strong";
  } else {
    strengthEl.classList.add("verystrong");
    strengthText.textContent = "Very strong";
  }
}

// sync range and number inputs
lengthRange.addEventListener("input", (e) => {
  lengthNumber.value = e.target.value;
});
lengthNumber.addEventListener("input", (e) => {
  let v = parseInt(e.target.value, 10);
  if (Number.isNaN(v) || v < 4) v = 4;
  if (v > 64) v = 64;
  lengthNumber.value = v;
  lengthRange.value = v;
});

generateBtn.addEventListener("click", () => {
  const length = parseInt(lengthNumber.value, 10) || 16;
  const hasLower = lowerEl.checked;
  const hasUpper = upperEl.checked;
  const hasNumber = numberEl.checked;
  const hasSymbol = symbolEl.checked;

  if (!hasLower && !hasUpper && !hasNumber && !hasSymbol) {
    alert("Please select at least one character type.");
    return;
  }

  const pwd = generatePassword(
    length,
    hasLower,
    hasUpper,
    hasNumber,
    hasSymbol
  );
  passwordEl.value = pwd;
  updateStrength(pwd);
});

copyBtn.addEventListener("click", async () => {
  const val = passwordEl.value;
  if (!val) return;
  try {
    await navigator.clipboard.writeText(val);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1400);
  } catch (err) {
    // fallback
    const ta = document.createElement("textarea");
    ta.value = val;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1400);
  }
});

// generate initial password on load
window.addEventListener("load", () => generateBtn.click());
