const API_URL = "http://localhost:5000/api";

export const apiRequest = async (endpoint, options = {}, token = null) => {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};


import { apiRequest } from "./api";

const result = await apiRequest("/auth/register", {
  method: "POST",
  body: JSON.stringify({
    name: "Yash Patil",
    email: "yash@example.com",
    password: "Yash@12345"
  })
});


// const result = await apiRequest("/auth/login", {
//   method: "POST",
//   body: JSON.stringify({
//     email: "yash@example.com",
//     password: "Yash@12345"
//   })
// });

// localStorage.setItem("token", result.token);
// localStorage.setItem("user", JSON.stringify(result.user));



// const token = localStorage.getItem("token");

// const result = await apiRequest(
//   "/students",
//   { method: "GET" },
//   token
// );

// console.log(result.data);