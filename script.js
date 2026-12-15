const email = document.querySelector("#email");
const password = document.querySelector("#password");
const form = document.querySelector("#authForm");
const submitBtn = document.querySelector("#submitBtn");
const emailError = document.querySelector("#emailError");
const passwordError = document.querySelector("#passwordError");
const formMsg = document.querySelector("#formMsg");
const togglePwd = document.querySelector("#togglePwd");
const strengthBar = document.querySelector("#strengthBar");
const strengthLabel = document.querySelector("#strengthLabel");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rules = {
  length: value => value.length >= 8,
  upper: value => /[A-Z]/.test(value),
  lower: value => /[a-z]/.test(value),
  digit: value => /\d/.test(value),
  special: value => /[@$!%*?&]/.test(value),
};

const ruleElements = {
  length: document.querySelector("#ruleLength"),
  upper: document.querySelector("#ruleUpper"),
  lower: document.querySelector("#ruleLower"),
  digit: document.querySelector("#ruleDigit"),
  special: document.querySelector("#ruleSpecial"),
};

function getPasswordChecks(value) {
  return Object.entries(rules).map(([name, check]) => ({
    name,
    valid: check(value),
  }));
}

function updatePasswordFeedback() {
  const checks = getPasswordChecks(password.value);
  checks.forEach(({ name, valid }) => {
    const element = ruleElements[name];
    element.textContent = `${valid ? "✓" : "•"} ${element.textContent.replace(/^[✓•]\s*/, "")}`;
    element.style.color = valid ? "#16a34a" : "";
  });

  const score = checks.filter(check => check.valid).length;
  const strength = ["—", "Very weak", "Weak", "Fair", "Good", "Strong"][score];
  strengthBar.style.width = `${score * 20}%`;
  strengthLabel.textContent = strength;
}

function validateInputs() {
  const emailValid = emailRegex.test(email.value.trim());
  const passwordValid = getPasswordChecks(password.value).every(check => check.valid);

  emailError.textContent = email.value && !emailValid
    ? "Please enter a valid email address."
    : "";
  emailError.hidden = !emailError.textContent;

  passwordError.textContent = password.value && !passwordValid
    ? "Password must meet all five requirements above."
    : "";
  passwordError.hidden = !passwordError.textContent;

  submitBtn.disabled = !(emailValid && passwordValid);
  updatePasswordFeedback();
}

email.addEventListener("input", () => {
  formMsg.hidden = true;
  validateInputs();
});

password.addEventListener("input", () => {
  formMsg.hidden = true;
  validateInputs();
});

togglePwd.addEventListener("click", () => {
  const showing = password.type === "password";
  password.type = showing ? "text" : "password";
  togglePwd.textContent = showing ? "Hide" : "Show";
  togglePwd.setAttribute("aria-label", showing ? "Hide password" : "Show password");
});

form.addEventListener("submit", event => {
  event.preventDefault();
  validateInputs();

  const emailValid = emailRegex.test(email.value.trim());
  const passwordValid = getPasswordChecks(password.value).every(check => check.valid);

  if (!emailValid || !passwordValid) {
    formMsg.hidden = true;
    return;
  }

  formMsg.textContent = "All validations passed. This demo does not create an account or send your details.";
  formMsg.hidden = false;
});

validateInputs();
