const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const error = document.getElementById("loginError");

  error.textContent = "";

  const savedUser = JSON.parse(localStorage.getItem("registeredUser"));

  if (!savedUser) {
    error.textContent = "No registered account found. Please register first.";
    return;
  }

  if (email === savedUser.email && password === savedUser.password) {
    sessionStorage.setItem("loggedInUser", JSON.stringify({
      name: savedUser.name,
      email: savedUser.email
    }));

    window.location.href = "dashboard.html";
  } else {
    error.textContent = "Invalid email or password.";
  }
});
