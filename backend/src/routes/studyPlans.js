const express = require('express');
const { body, validationResult } = require('express-validator');
const StudyPlan = require('../models/StudyPlan');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all study plans for user
router.get('/', auth, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    
    const where = { userId: req.userId };
    if (status) where.status = status;

    const studyPlans = await StudyPlan.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      studyPlans: studyPlans.rows,
      total: studyPlans.count,
      page: parseInt(page),
      totalPages: Math.ceil(studyPlans.count / limit)
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Get single study plan
router.get('/:id', auth, async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!studyPlan) {
      return res.status(404).json({ error: 'Không tìm thấy kế hoạch học tập' });
    }

    res.json(studyPlan);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Create new study plan
router.post('/', auth, [
  body('title').trim().isLength({ min: 1 }).withMessage('Tiêu đề là bắt buộc'),
  body('subject').trim().isLength({ min: 1 }).withMessage('Môn học là bắt buộc'),
  body('startDate').isISO8601().withMessage('Ngày bắt đầu không hợp lệ'),
  body('endDate').isISO8601().withMessage('Ngày kết thúc không hợp lệ')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const studyPlan = await StudyPlan.create({
      ...req.body,
      userId: req.userId
    });

    res.status(201).json(studyPlan);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Update study plan
router.put('/:id', auth, async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!studyPlan) {
      return res.status(404).json({ error: 'Không tìm thấy kế hoạch học tập' });
    }

    await studyPlan.update(req.body);
    res.json(studyPlan);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Add study session
router.post('/:id/sessions', auth, [
  body('topic').trim().isLength({ min: 1 }).withMessage('Chủ đề là bắt buộc'),
  body('duration').isInt({ min: 1 }).withMessage('Thời gian phải là số nguyên dương')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const studyPlan = await StudyPlan.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!studyPlan) {
      return res.status(404).json({ error: 'Không tìm thấy kế hoạch học tập' });
    }

    const newSession = {
      id: Date.now(), // Simple ID generation
      topic: req.body.topic,
      duration: req.body.duration,
      completed: false,
      notes: req.body.notes || '',
      createdAt: new Date()
    };

    const sessions = [...(studyPlan.sessions || []), newSession];
    await studyPlan.update({ sessions });

    res.status(201).json(newSession);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Complete study session
router.put('/:id/sessions/:sessionId/complete', auth, async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!studyPlan) {
      return res.status(404).json({ error: 'Không tìm thấy kế hoạch học tập' });
    }

    const sessions = studyPlan.sessions || [];
    const sessionIndex = sessions.findIndex(s => s.id == req.params.sessionId);

    if (sessionIndex === -1) {
      return res.status(404).json({ error: 'Không tìm thấy phiên học' });
    }

    sessions[sessionIndex] = {
      ...sessions[sessionIndex],
      completed: true,
      completedAt: new Date(),
      notes: req.body.notes || sessions[sessionIndex].notes
    };

    await studyPlan.update({ sessions });
    res.json(sessions[sessionIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Delete study session
router.delete('/:id/sessions/:sessionId', auth, async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!studyPlan) {
      return res.status(404).json({ error: 'Không tìm thấy kế hoạch học tập' });
    }

    const sessions = (studyPlan.sessions || []).filter(
      (s) => s.id != req.params.sessionId
    );
    await studyPlan.update({ sessions });
    res.json({ message: 'Đã xóa phiên học', progress: studyPlan.progress });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Delete study plan
router.delete('/:id', auth, async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!studyPlan) {
      return res.status(404).json({ error: 'Không tìm thấy kế hoạch học tập' });
    }

    await studyPlan.destroy();
    res.json({ message: 'Đã xóa kế hoạch học tập thành công' });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

module.exports = router;