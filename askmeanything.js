// Wait until the page HTML is fully loaded before running
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("ama-form");
  // Exit early if this script loads on a page without the form
  if (!form) {
    return;
  }

  // Grab the form fields and message elements
  const nameInput = document.getElementById("ama-name");
  const emailInput = document.getElementById("ama-email");
  const questionInput = document.getElementById("ama-question");
  const errorMessage = document.getElementById("ama-error");
  const thankYou = document.getElementById("ama-thank-you");

  // Run validation when the user clicks "Send question"
  form.addEventListener("submit", function (event) {
    // Stop the browser from reloading / navigating away
    event.preventDefault();

    // Remove extra spaces from the input values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const question = questionInput.value.trim();

    // Clear any previous error
    errorMessage.textContent = "";
    errorMessage.hidden = true;

    // Check that every field has a value
    if (!name || !email || !question) {
      errorMessage.textContent = "Please fill out all fields before submitting.";
      errorMessage.hidden = false;
      return;
    }

    // Check that the email looks valid (has @ and a domain)
    if (!isValidEmail(email)) {
      errorMessage.textContent = "Please enter a valid email address.";
      errorMessage.hidden = false;
      emailInput.focus();
      return;
    }

    // Show thank-you message and hide the form
    thankYou.textContent =
      "Thank you " + name + "! I'll get back to you soon!";
    thankYou.hidden = false;
    form.hidden = true;
  });
});

// Simple email check using a regular expression
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
