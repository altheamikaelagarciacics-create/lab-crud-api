// controllers/studentController.js
const pool = require('../config/db');

// Get all students
exports.getStudents = (req, res) => {
  pool.query('SELECT * FROM students', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'DB error' });
    }
    res.json(results);
  });
};

// Get student by ID
exports.getStudentById = (req, res) => {
  const { id } = req.params;
  pool.query('SELECT * FROM students WHERE id = ?', [id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'DB error' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(results[0]);
  });
};

// Create new student
exports.createStudent = (req, res) => {
  const { name, email, course, year_level } = req.body;
  pool.query(
    'INSERT INTO students (name, email, course, year_level) VALUES (?, ?, ?, ?)',
    [name, email, course, year_level],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'DB error' });
      }
      res.status(201).json({ id: result.insertId, name, email, course, year_level });
    }
  );
};

// Update student
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, email, course, year_level } = req.body;
  pool.query(
    'UPDATE students SET name=?, email=?, course=?, year_level=? WHERE id=?',
    [name, email, course, year_level, id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'DB error' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Student not found' });
      }
      res.json({ id, name, email, course, year_level });
    }
  );
};

// Delete student
exports.deleteStudent = (req, res) => {
  const { id } = req.params;
  pool.query('DELETE FROM students WHERE id = ?', [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'DB error' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student deleted' });
  });
};
