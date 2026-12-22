const express = require('express');
const { sequelize } = require('../config/database');
const Task = require('../models/Task');
const StudyPlan = require('../models/StudyPlan');
const auth = require('../middleware/auth');

const router = express.Router();

// Get aggregated dashboard summary for authenticated user
router.get('/', auth, async (req, res) => {
  try {
    const [taskStatsRaw, recentTasks, studyPlans] = await Promise.all([
      Task.findAll({
        where: { userId: req.userId },
        attributes: [
          'status',
          [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
        ],
        group: ['status'],
        raw: true,
      }),
      Task.findAll({
        where: { userId: req.userId },
        order: [['createdAt', 'DESC']],
        limit: 5,
      }),
      StudyPlan.findAll({
        where: { userId: req.userId },
        order: [['createdAt', 'DESC']],
        limit: 10,
      }),
    ]);

    const taskStats = {
      todo: 0,
      'in-progress': 0,
      completed: 0,
      cancelled: 0,
    };
    taskStatsRaw.forEach((stat) => {
      taskStats[stat.status] = parseInt(stat.count, 10);
    });

    const studySummary = studyPlans.reduce(
      (acc, plan) => {
        const p = plan.progress || {};
        acc.totalPlans += 1;
        acc.totalSessions += p.totalSessions || 0;
        acc.completedSessions += p.completedSessions || 0;
        acc.totalMinutes += p.totalMinutes || 0;
        acc.studiedMinutes += p.studiedMinutes || 0;
        return acc;
      },
      {
        totalPlans: 0,
        totalSessions: 0,
        completedSessions: 0,
        totalMinutes: 0,
        studiedMinutes: 0,
      }
    );

    const activePlan = studyPlans.find((p) => p.status === 'active') || studyPlans[0] || null;

    res.json({
      taskStats,
      recentTasks,
      studySummary,
      activePlan,
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server' });
  }
});

module.exports = router;
