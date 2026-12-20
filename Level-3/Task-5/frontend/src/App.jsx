import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/students";

function App() {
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
  const [loading, setLoading] = useState(true);

  // Fetch students from backend
  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok) throw new Error(result.message);

      setStudents(result.data);
    } catch (error) {
      setMessage("Unable to connect to backend: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  // Add or update student
  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const url = editingId
      ? `${API_URL}/${editingId}`
      : API_URL;

    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage(result.message);
      setForm({ name: "", email: "", course: "", city: "" });
      setEditingId(null);

      await fetchStudents();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Load student into form for editing
  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      city: student.city
    });

    setEditingId(student.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete student
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.message);

      setMessage(result.message);
      await fetchStudents();
    } catch (error) {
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

  return (
    <div className="app-wrapper">
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold">
          <i className="bi bi-mortarboard-fill me-2"></i>
          Student Management
        </span>
        <span className="text-light">Cognifyz Task 5</span>
      </nav>

      <main className="container py-5">
        <div className="text-center mb-4">
          <h1 className="fw-bold">Student Management System</h1>
          <p className="text-muted">
            Manage student records using your REST API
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
                          <tr key={student.id}>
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
                                onClick={() => handleDelete(student.id)}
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
