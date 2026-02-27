const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET /api/students - List with search + pagination
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const pageNum = Math.max(1, parseInt(page, 10));
    const perPage = Math.min(50, Math.max(1, parseInt(limit, 10)));
    const skip = (pageNum - 1) * perPage;

    const filter = {};
    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { name: regex },
        { class: regex },
        { roll: regex },
      ];
    }

    const [students, total] = await Promise.all([
      Student.find(filter).sort({ createdAt: -1 }).skip(skip).limit(perPage).lean(),
      Student.countDocuments(filter),
    ]);

    res.json({
      students,
      pagination: {
        page: pageNum,
        limit: perPage,
        total,
        totalPages: Math.ceil(total / perPage),
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch students' });
  }
});

// GET /api/students/:id - Get single student
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).lean();
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch student' });
  }
});

// POST /api/students - Create student
router.post('/', async (req, res) => {
  try {
    const { name, class: cls, roll, photo } = req.body;
    if (!name || !cls || !roll) {
      return res.status(400).json({ error: 'Name, class, and roll are required' });
    }
    const student = await Student.create({ name, class: cls, roll, photo: photo || '' });
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to create student' });
  }
});

// PUT /api/students/:id - Update student
router.put('/:id', async (req, res) => {
  try {
    const { name, class: cls, roll, photo } = req.body;
    const update = {};
    if (name !== undefined) update.name = name;
    if (cls !== undefined) update.class = cls;
    if (roll !== undefined) update.roll = roll;
    if (photo !== undefined) update.photo = photo;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: update },
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update student' });
  }
});

// DELETE /api/students/:id - Delete student
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to delete student' });
  }
});

module.exports = router;
