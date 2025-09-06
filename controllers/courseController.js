const pool = require('../config/db');

// GET /api/courses
exports.getCourses = (req, res) => {
  pool.query('SELECT * FROM courses', (err, rows) => {
    if (err) return res.status(500).json({ error: 'DB error', detail: err.code, message: err.sqlMessage });
    res.json(rows);
  });
};

// GET /api/courses/:id
exports.getCourseById = (req, res) => {
  const { id } = req.params;
  pool.query('SELECT * FROM courses WHERE id = ?', [id], (err, rows) => {
    if (err) return res.status(500).json({ error: 'DB error', detail: err.code, message: err.sqlMessage });
    if (rows.length === 0) return res.status(404).json({ message: 'Course not found' });
    res.json(rows[0]);
  });
};

// POST /api/courses
exports.createCourse = (req, res) => {
  const { code, title, units } = req.body;
  pool.query(
    'INSERT INTO courses (code, title, units) VALUES (?, ?, ?)',
    [code, title, units],
    (err, result) => {
      if (err) {
        console.error('CreateCourse error:', err.sqlMessage);
        return res.status(500).json({ error: 'DB error', detail: err.code, message: err.sqlMessage });
      }
      res.status(201).json({ id: result.insertId, code, title, units });
    }
  );
};

// PUT /api/courses/:id
exports.updateCourse = (req, res) => {
  const { id } = req.params;
  const { code, title, units } = req.body;
  pool.query(
    'UPDATE courses SET code=?, title=?, units=? WHERE id=?',
    [code, title, units, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: 'DB error', detail: err.code, message: err.sqlMessage });
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Course not found' });
      res.json({ id, code, title, units });
    }
  );
};

// DELETE /api/courses/:id
exports.deleteCourse = (req, res) => {
  const { id } = req.params;
  pool.query('DELETE FROM courses WHERE id=?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: 'DB error', detail: err.code, message: err.sqlMessage });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Course not found' });
    res.json({ message: 'Course deleted' });
  });
};
