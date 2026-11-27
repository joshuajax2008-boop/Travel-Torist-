// Filter destination cards as the visitor types.
const searchInput = document.querySelector("#destination-search");
const destinationCards = document.querySelectorAll(".destination-card");
const emptyState = document.querySelector("#empty-state");

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCards = 0;

  destinationCards.forEach((card) => {
    const matches = card.dataset.destination.toLowerCase().includes(searchTerm);
    card.hidden = !matches;
    if (matches) visibleCards += 1;
  });

  emptyState.hidden = visibleCards > 0;
});

// Show a clear message beside each invalid field.
const form = document.querySelector("#enquiry-form");
const formMessage = document.querySelector("#form-message");
const fields = [
  {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    message: "Please enter your name (at least 2 characters).",
    isValid: (value) => value.trim().length >= 2,
  },
  {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    message: "Please enter a valid email address.",
    isValid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
  },
  {
    input: document.querySelector("#destination"),
    error: document.querySelector("#destination-error"),
    message: "Please choose a destination.",
    isValid: (value) => value !== "",
  },
];

fields.forEach(({ input, error }) => {
  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    error.textContent = "";
    formMessage.textContent = "";
  });
  input.addEventListener("change", () => {
    input.removeAttribute("aria-invalid");
    error.textContent = "";
    formMessage.textContent = "";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  let firstInvalidField;

  fields.forEach(({ input, error, message, isValid }) => {
    const valid = isValid(input.value);
    error.textContent = valid ? "" : message;
    input.setAttribute("aria-invalid", String(!valid));
    if (!valid && !firstInvalidField) firstInvalidField = input;
  });

  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  const name = document.querySelector("#name").value.trim();
  formMessage.textContent = `Thanks, ${name}! Your enquiry is ready. We'll be in touch soon.`;
  form.reset();
  fields.forEach(({ input }) => input.removeAttribute("aria-invalid"));
});
