import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";
import { apiRequest } from "./api";

const API_URL = "http://localhost:5000/api";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    city: ""
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // API request helper
  const apiRequest = async (endpoint, options = {}, token = null) => {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(
    `http://localhost:5000/api${endpoint}`,
    {
      ...options,
      headers,
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Request failed");
  }

  return result;
};

  // Login and Register
  const handleAuth = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const endpoint =
        authMode === "login" ? "/auth/login" : "/auth/register";

      const result = await apiRequest(
        endpoint,
        {
          method: "POST",
          body: JSON.stringify(authForm)
        },
        null
      );

      if (authMode === "register") {
        setMessage("Registration successful! Please login.");
        setAuthMode("login");
        setAuthForm({
          name: "",
          email: authForm.email,
          password: ""
        });
        return;
      }

      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      setToken(result.token);
      setUser(result.user);
      setAuthForm({ name: "", email: "", password: "" });
      setMessage("Login successful!");

    } catch (error) {
      setMessage(error.message);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
    setStudents([]);
    setMessage("Logged out successfully.");
  };

  // Fetch students
  const fetchStudents = async () => {
    if (!token) return;

    setLoading(true);

    try {
      const result = await apiRequest("/students", {}, token);
      setStudents(result.data || []);
      setMessage("");
    } catch (error) {
      setMessage(error.message);

      if (
        error.message.toLowerCase().includes("token") ||
        error.message.toLowerCase().includes("authorized")
      ) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchStudents();
    }
  }, [token]);

  // Auth form changes
  const handleAuthChange = (event) => {
    setAuthForm({
      ...authForm,
      [event.target.name]: event.target.value
    });
  };

  // Student form changes
  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  // Add or update student
  // Add or update student
  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const endpoint = editingId
        ? `/students/${editingId}`
        : "/students";

      const result = await apiRequest(
        endpoint,
        {
          method: editingId ? "PUT" : "POST",
          body: JSON.stringify(form),
        },
        token
      );

      setMessage(
        result.message ||
        (editingId
          ? "Student updated successfully"
          : "Student added successfully")
      );

      setForm({
        name: "",
        email: "",
        course: "",
        city: "",
      });

      setEditingId(null);

      await fetchStudents();
    } catch (error) {
      console.error("Student Submit Error:", error);
      setMessage(error.message);
    }
  };
  // Edit student
  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      city: student.city
    });

    setEditingId(student._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete student
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const result = await apiRequest(`/students/${id}`, {
        method: "DELETE"
      }, token);

      setMessage(result.message || "Student deleted successfully");
      await fetchStudents();

    } catch (error) {
      console.log("Delete Error:", error);
      setMessage(error.message);
    }
  };

  // Cancel edit
  const handleCancel = () => {
    setEditingId(null);
    setForm({ name: "", email: "", course: "", city: "" });
  };

  // Search students
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course} ${student.city}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // LOGIN / REGISTER PAGE
  if (!token) {
    return (
      <div className="app-wrapper min-vh-100">
        <nav className="navbar navbar-dark bg-dark px-4">
          <span className="navbar-brand fw-bold">
            <i className="bi bi-mortarboard-fill me-2"></i>
            Student Management
          </span>
          <span className="text-light">Cognifyz Task 6</span>
        </nav>

        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">
              <div className="card shadow border-0">
                <div className="card-body p-4 p-md-5">

                  <h2 className="text-center fw-bold mb-2">
                    {authMode === "login" ? "Welcome Back" : "Create Account"}
                  </h2>

                  <p className="text-center text-muted mb-4">
                    {authMode === "login"
                      ? "Login to manage student records"
                      : "Register to get started"}
                  </p>

                  {message && (
                    <div className="alert alert-info">
                      {message}
                    </div>
                  )}

                  <form onSubmit={handleAuth}>
                    {authMode === "register" && (
                      <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input
                          type="text"
                          className="form-control"
                          name="name"
                          value={authForm.name}
                          onChange={handleAuthChange}
                          placeholder="Enter your name"
                          required
                        />
                      </div>
                    )}

                    <div className="mb-3">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={authForm.email}
                        onChange={handleAuthChange}
                        placeholder="Enter email address"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        name="password"
                        value={authForm.password}
                        onChange={handleAuthChange}
                        placeholder="Enter password"
                        minLength="8"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary w-100"
                    >
                      {authMode === "login" ? "Login" : "Register"}
                    </button>
                  </form>

                  <p className="text-center mt-4 mb-0">
                    {authMode === "login"
                      ? "Don't have an account? "
                      : "Already have an account? "}

                    <button
                      type="button"
                      className="btn btn-link p-0"
                      onClick={() => {
                        setAuthMode(
                          authMode === "login" ? "register" : "login"
                        );
                        setMessage("");
                      }}
                    >
                      {authMode === "login" ? "Register" : "Login"}
                    </button>
                  </p>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // STUDENT DASHBOARD
  return (
    <div className="app-wrapper min-vh-100">
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold">
          <i className="bi bi-mortarboard-fill me-2"></i>
          Student Management
        </span>

        <div className="d-flex align-items-center gap-3">
          <span className="text-light">
            Welcome, {user?.name}
          </span>

          <button
            className="btn btn-outline-light btn-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="container py-5">
        <div className="text-center mb-4">
          <h1 className="fw-bold">Student Management System</h1>
          <p className="text-muted">
            Manage your student records securely
          </p>
        </div>

        {message && (
          <div className="alert alert-info alert-dismissible">
            {message}
            <button
              type="button"
              className="btn-close"
              onClick={() => setMessage("")}
            ></button>
          </div>
        )}

        <div className="row g-4">
          <div className="col-lg-4">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  {editingId ? "Edit Student" : "Add New Student"}
                </h4>

                <form onSubmit={handleSubmit}>
                  {[
                    ["name", "Full Name"],
                    ["email", "Email Address"],
                    ["course", "Course"],
                    ["city", "City"]
                  ].map(([field, label]) => (
                    <div className="mb-3" key={field}>
                      <label className="form-label">{label}</label>

                      <input
                        type={field === "email" ? "email" : "text"}
                        className="form-control"
                        name={field}
                        value={form[field]}
                        onChange={handleChange}
                        placeholder={`Enter ${label.toLowerCase()}`}
                        required
                      />
                    </div>
                  ))}

                  <button className="btn btn-primary w-100" type="submit">
                    {editingId ? "Update Student" : "Add Student"}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-secondary w-100 mt-2"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h4 className="mb-0">Student Records</h4>

                  <span className="badge bg-primary">
                    {students.length} Students
                  </span>
                </div>

                <input
                  className="form-control mb-3"
                  placeholder="Search by name, email, course or city..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />

                {loading ? (
                  <p>Loading students...</p>
                ) : filteredStudents.length === 0 ? (
                  <p className="text-muted">No students found.</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead className="table-light">
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Course</th>
                          <th>City</th>
                          <th>Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredStudents.map((student) => (
                          <tr key={student._id}>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.course}</td>
                            <td>{student.city}</td>
                            <td>
                              <button
                                className="btn btn-sm btn-outline-primary me-2"
                                onClick={() => handleEdit(student)}
                                title="Edit"
                              >
                                <i className="bi bi-pencil"></i>
                              </button>

                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDelete(student._id)}
                                title="Delete"
                              >
                                <i className="bi bi-trash"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
