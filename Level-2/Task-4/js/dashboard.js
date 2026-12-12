const user = JSON.parse(sessionStorage.getItem("loggedInUser"));

// Protect dashboard from users who are not logged in
if (!user) {
  window.location.replace("login.html");
} else {
  document.getElementById("welcomeMessage").textContent =
    `Welcome, ${user.name}!`;

  document.getElementById("userName").textContent = user.name;
  document.getElementById("userEmail").textContent = user.email;
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("loggedInUser");
  window.location.replace("login.html");
});
