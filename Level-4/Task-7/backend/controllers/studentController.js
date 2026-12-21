const mongoose = require("mongoose");
const Student = require("../models/Student");

// GET ALL STUDENTS
const getStudents = async (req, res) => {
  try {
    const students = await Student.find({
      createdBy: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch students"
    });
  }
};

// GET SINGLE STUDENT
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID"
      });
    }

    const student = await Student.findOne({
      _id: id,
      createdBy: req.user._id
    });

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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch student"
    });
  }
};

// ADD STUDENT
const addStudent = async (req, res) => {
  try {
    const { name, email, course, city } = req.body;

    if (!name || !email || !course || !city) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const student = await Student.create({
      name,
      email,
      course,
      city,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add student"
    });
  }
};

// UPDATE STUDENT
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, course, city } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID"
      });
    }

    if (!name || !email || !course || !city) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const student = await Student.findOneAndUpdate(
      {
        _id: id,
        createdBy: req.user._id
      },
      { name, email, course, city },
      {
        new: true,
        runValidators: true
      }
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update student"
    });
  }
};

// DELETE STUDENT
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID"
      });
    }

    const student = await Student.findOneAndDelete({
      _id: id,
      createdBy: req.user._id
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete student"
    });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent
};