"use strict";

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("toggle-password");
const signupForm = document.getElementById("signup-form");
const feedback = document.getElementById("form-feedback");

togglePassword.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  togglePassword.textContent = showing ? "SHOW" : "HIDE";
  togglePassword.setAttribute("aria-label", showing ? "Show password" : "Hide password");
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!signupForm.reportValidity()) return;
  feedback.textContent = "Your form looks good. Connect a backend to create an account.";
});
