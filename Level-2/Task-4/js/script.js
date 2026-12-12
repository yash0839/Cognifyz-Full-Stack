const form = document.getElementById("registerForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const rules = {
  upper: /[A-Z]/,
  lower: /[a-z]/,
  number: /[0-9]/,
  special: /[^A-Za-z0-9]/,
  length: /.{8,}/
};

// Live password validation
password.addEventListener("input", () => {
  const value = password.value;
  let score = 0;

  Object.entries(rules).forEach(([key, regex]) => {
    const valid = regex.test(value);
    document.getElementById(key).classList.toggle("valid", valid);
    if (valid) score++;
  });

  const bar = document.getElementById("strengthBar");
  const strengthText = document.getElementById("strengthText");

  bar.style.width = `${score * 20}%`;

  const labels = [
    "Very weak",
    "Very weak",
    "Weak",
    "Medium",
    "Strong",
    "Very strong"
  ];

  strengthText.textContent = `Password strength: ${labels[score]}`;
});

// Show / hide password
document.getElementById("togglePassword").addEventListener("click", function () {
  const isHidden = password.type === "password";
  password.type = isHidden ? "text" : "password";
  this.textContent = isHidden ? "Hide" : "Show";
});

// Dynamic interest list
const interestInput = document.getElementById("interest");
const interestList = document.getElementById("interestList");

document.getElementById("addInterest").addEventListener("click", () => {
  const value = interestInput.value.trim();

  if (!value) {
    alert("Please enter an interest.");
    return;
  }

  const existing = [...interestList.children].some(item =>
    item.dataset.value.toLowerCase() === value.toLowerCase()
  );

  if (existing) {
    alert("This interest is already added.");
    return;
  }

  const li = document.createElement("li");
  li.dataset.value = value;

  const text = document.createElement("span");
  text.textContent = value;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "×";
  removeButton.setAttribute("aria-label", `Remove ${value}`);

  removeButton.addEventListener("click", () => li.remove());

  li.append(text, removeButton);
  interestList.appendChild(li);
  interestInput.value = "";
});

// Registration form validation
form.addEventListener("submit", (event) => {
  event.preventDefault();

  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  document.getElementById("successMessage").textContent = "";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass = password.value;
  const confirm = confirmPassword.value;
  const terms = document.getElementById("terms").checked;

  let valid = true;

  if (name.length < 3) {
    document.getElementById("nameError").textContent =
      "Name must contain at least 3 characters.";
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("emailError").textContent =
      "Please enter a valid email address.";
    valid = false;
  }

  const strongPassword = Object.values(rules).every(regex => regex.test(pass));

  if (!strongPassword) {
    document.getElementById("passwordError").textContent =
      "Please satisfy all password requirements.";
    valid = false;
  }

  if (pass !== confirm) {
    document.getElementById("confirmError").textContent =
      "Passwords do not match.";
    valid = false;
  }

  if (!terms) {
    document.getElementById("termsError").textContent =
      "Please accept the terms and conditions.";
    valid = false;
  }

  if (!valid) return;

// Save demo registration data
const userData = {
  name: name,
  email: email,
  password: pass
};

localStorage.setItem("registeredUser", JSON.stringify(userData));

document.getElementById("successMessage").textContent =
  "Registration successful! You can now login.";

  form.reset();
  interestList.innerHTML = "";
  document.getElementById("strengthBar").style.width = "0";
  document.getElementById("strengthText").textContent =
    "Password strength: Not entered";

  Object.keys(rules).forEach(key => {
    document.getElementById(key).classList.remove("valid");
  });
});
