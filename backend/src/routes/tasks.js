const express = require('express');
const { Op } = require('sequelize');
const { body, validationResult } = require('express-validator');
const { sequelize } = require('../config/database');
const Task = require('../models/Task');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all tasks for user
router.get('/', auth, async (req, res) => {
  try {
    const { status, category, priority, q, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    const where = { userId: req.userId };
    if (status) where.status = status;
    if (category) where.category = category;
    if (priority) where.priority = priority;
    if (q && String(q).trim()) {
      where.title = { [Op.like]: `%${String(q).trim()}%` };
    }

    const tasks = await Task.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      tasks: tasks.rows,
      total: tasks.count,
      page: parseInt(page),
      totalPages: Math.ceil(tasks.count / limit)
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Create new task
router.post('/', auth, [
  body('title').trim().isLength({ min: 1 }).withMessage('Tiêu đề là bắt buộc'),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']),
  body('category').optional().isIn(['work', 'personal', 'study', 'health', 'other'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const task = await Task.create({
      ...req.body,
      userId: req.userId
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Update task
router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!task) {
      return res.status(404).json({ error: 'Không tìm thấy task' });
    }

    // If marking as completed, set completedAt
    if (req.body.status === 'completed' && task.status !== 'completed') {
      req.body.completedAt = new Date();
    }

    await task.update(req.body);
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Delete task
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!task) {
      return res.status(404).json({ error: 'Không tìm thấy task' });
    }

    await task.destroy();
    res.json({ message: 'Đã xóa task thành công' });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Get task statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const stats = await Task.findAll({
      where: { userId: req.userId },
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['status'],
      raw: true
    });

    const result = {
      todo: 0,
      'in-progress': 0,
      completed: 0,
      cancelled: 0
    };

    stats.forEach(stat => {
      result[stat.status] = parseInt(stat.count);
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

module.exports = router;