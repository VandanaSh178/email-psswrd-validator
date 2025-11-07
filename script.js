const email = document.querySelector("#email");
const psswrd = document.querySelector("#password");
const form = document.querySelector("form");
const submitBtn = document.querySelector("#submitBtn");
const emailError = document.querySelector("#emailError");
const formMsg = document.querySelector("#formMsg");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// Function to validate fields and control button
function validateInputs() {
  const emailValid = emailRegex.test(email.value.trim());
  const passwordValid = passwordRegex.test(psswrd.value.trim());

  // Show or clear email error
  if (!emailValid && email.value !== "") {
    emailError.textContent = "❌ Invalid email format.";
  } else {
    emailError.textContent = "";
  }

  // Enable or disable submit button
  submitBtn.disabled = !(emailValid && passwordValid);
}

// Validate on input (real-time)
email.addEventListener("input", validateInputs);
psswrd.addEventListener("input", validateInputs);

// On form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();
  formMsg.textContent = ""; // Clear old messages

  const emailValid = emailRegex.test(email.value.trim());
  const passwordValid = passwordRegex.test(psswrd.value.trim());

  if (!emailValid) {
    emailError.textContent = "❌ Please enter a valid email address.";
  }
  if (!passwordValid) {
    formMsg.textContent = "❌ Password must be at least 8 chars with upper, lower, digit & special character.";
  }

  if (emailValid && passwordValid) {
    formMsg.textContent = "✅ Success! All validations passed.";
    form.reset();
    submitBtn.disabled = true; // Disable again until revalidated
  }
});
