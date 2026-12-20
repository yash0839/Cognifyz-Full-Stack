
const user = JSON.parse(sessionStorage.getItem("loggedInUser"));

if (!user) {
  window.location.replace("login.html");
} else {
  document.getElementById("welcomeMessage").textContent =
    `Welcome, ${user.name}!`;

  document.getElementById("userName").textContent = user.name;
  document.getElementById("userEmail").textContent = user.email;
}

// Client-side router using the History API
const views = document.querySelectorAll(".route-view");

function renderRoute() {
  const route = window.location.hash.replace("#", "") || "overview";

  const validRoutes = ["overview", "profile"];
  const selectedRoute = validRoutes.includes(route) ? route : "overview";

  views.forEach(view => {
    view.hidden = view.id !== selectedRoute;
  });

  document.querySelectorAll("[data-route]").forEach(link => {
    link.classList.toggle(
      "active-route",
      link.getAttribute("href") === `#${selectedRoute}`
    );
  });
}

// Navigate without reloading the page
document.querySelectorAll("[data-route]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const route = link.getAttribute("href").replace("#", "");
    history.pushState({ page: route }, "", `#${route}`);

    renderRoute();
  });
});

// Handle browser Back and Forward buttons
window.addEventListener("popstate", renderRoute);

renderRoute();

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("loggedInUser");
  window.location.replace("login.html");
});
