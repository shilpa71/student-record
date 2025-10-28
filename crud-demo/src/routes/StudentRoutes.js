const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// POST new student
router.post('/', async (req, res) => {
  const { name, subjects } = req.body;
  if (!name || !Array.isArray(subjects)) {
    return res.status(400).json({ error: 'Name and subjects array are required' });
  }

  try {
    const newStudent = new Student({ name, subjects });
    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save student' });
  }
});

// PUT update student by ID
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, subjects } = req.body;

  if (!name || !Array.isArray(subjects)) {
    return res.status(400).json({ error: 'Name and subjects array are required' });
  }

  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { name, subjects },
      { new: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update student' });
  }
});

// DELETE student by ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete student' });
  }
});

module.exports = router;