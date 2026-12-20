const students = require("../data/students");

// GET all students
const getStudents = (req, res) => {
  res.status(200).json({
    success: true,
    count: students.length,
    data: students
  });
};

// GET student by ID
const getStudentById = (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  res.status(200).json({
    success: true,
    data: student
  });
};

// POST new student
const addStudent = (req, res) => {
  const { name, email, course, city } = req.body;

  if (!name || !email || !course || !city) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  const emailExists = students.some(
    s => s.email.toLowerCase() === email.trim().toLowerCase()
  );

  if (emailExists) {
    return res.status(409).json({
      success: false,
      message: "Email already exists"
    });
  }

  const newStudent = {
    id: students.length
      ? Math.max(...students.map(s => s.id)) + 1
      : 1,
    name: name.trim(),
    email: email.trim(),
    course: course.trim(),
    city: city.trim()
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: "Student added successfully",
    data: newStudent
  });
};

// PUT update student
const updateStudent = (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  const { name, email, course, city } = req.body;

  if (!name || !email || !course || !city) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  const emailExists = students.some(
    s => s.id !== id &&
      s.email.toLowerCase() === email.trim().toLowerCase()
  );

  if (emailExists) {
    return res.status(409).json({
      success: false,
      message: "Email already belongs to another student"
    });
  }

  student.name = name.trim();
  student.email = email.trim();
  student.course = course.trim();
  student.city = city.trim();

  res.status(200).json({
    success: true,
    message: "Student updated successfully",
    data: student
  });
};

// DELETE student
const deleteStudent = (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  const deletedStudent = students.splice(index, 1)[0];

  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
    data: deletedStudent
  });
};

module.exports = {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent
};
