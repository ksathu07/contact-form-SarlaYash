const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  // clear old errors
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  let hasError = false;

  if (!nameInput.value.trim()) {
    nameError.textContent = "Please enter your name.";
    hasError = true;
  }

  const emailValue = emailInput.value.trim();
  if (!emailValue) {
    emailError.textContent = "Please enter your email.";
    hasError = true;
  } else if (!emailValue.includes("@") || !emailValue.includes(".")) {
    emailError.textContent = "Please enter a valid email address.";
    hasError = true;
  }

  if (!messageInput.value.trim()) {
    messageError.textContent = "Please enter a message.";
    hasError = true;
  }

  if (hasError) {
    return;
  }

  alert("Thank you! Your message has been sent.");
  form.reset();
});