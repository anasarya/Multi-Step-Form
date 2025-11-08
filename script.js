const prevBtns = document.querySelectorAll(".prev");
const nextBtns = document.querySelectorAll(".next");
const formSteps = document.querySelectorAll(".form-step");
const progress = document.getElementById("progress");
const progressSteps = document.querySelectorAll(".progress-step");
const form = document.getElementById("multiStepForm");
const summary = document.getElementById("summary");

let formStepNum = 0;

// Load saved data from localStorage
const savedData = JSON.parse(localStorage.getItem("formData")) || {};
for (const key in savedData) {
  const field = document.getElementById(key);
  if (field) field.value = savedData[key];
}

// Update autosave when user types
form.addEventListener("input", () => {
  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").value,
    username: document.getElementById("username").value,
    password: document.getElementById("password").value,
  };
  localStorage.setItem("formData", JSON.stringify(data));
});

// Button navigation
nextBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (validateFields()) {
      formStepNum++;
      updateFormSteps();
      updateProgressbar();
    }
  });
});

prevBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    formStepNum--;
    updateFormSteps();
    updateProgressbar();
  });
});

// Validate fields in the current step
function validateFields() {
  const inputs = formSteps[formStepNum].querySelectorAll("input[required]");
  for (let input of inputs) {
    if (!input.value.trim()) {
      input.style.border = "2px solid #ff6b6b";
      return false;
    }
    input.style.border = "none";
  }
  return true;
}

// Update step visibility
function updateFormSteps() {
  formSteps.forEach(step => step.classList.remove("active"));
  formSteps[formStepNum].classList.add("active");

  if (formStepNum === formSteps.length - 1) showSummary();
}

// Update progress bar
function updateProgressbar() {
  progressSteps.forEach((step, idx) => {
    if (idx <= formStepNum) step.classList.add("active");
    else step.classList.remove("active");
  });

  const activeSteps = document.querySelectorAll(".progress-step.active");
  progress.style.width =
    ((activeSteps.length - 1) / (progressSteps.length - 1)) * 100 + "%";
}

// Show summary before submission
function showSummary() {
  const data = JSON.parse(localStorage.getItem("formData")) || {};
  summary.innerHTML = `
    <p><strong>Name:</strong> ${data.name || ""}</p>
    <p><strong>Email:</strong> ${data.email || ""}</p>
    <p><strong>Address:</strong> ${data.address || ""}</p>
    <p><strong>City:</strong> ${data.city || ""}</p>
    <p><strong>Username:</strong> ${data.username || ""}</p>
  `;
}

// Form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("🎉 Form submitted successfully!");
  localStorage.removeItem("formData");
  form.reset();
  formStepNum = 0;
  updateFormSteps();
  updateProgressbar();
});
