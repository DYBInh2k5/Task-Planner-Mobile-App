const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const StudyPlan = sequelize.define('StudyPlan', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [1, 255]
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  startDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endDate: {
    type: DataTypes.DATE,
    allowNull: false,
    validate: {
      isAfterStart(value) {
        if (value <= this.startDate) {
          throw new Error('Ngày kết thúc phải sau ngày bắt đầu');
        }
      }
    }
  },
  dailyGoal: {
    type: DataTypes.INTEGER, // minutes per day
    defaultValue: 60,
    validate: {
      min: 1
    }
  },
  sessions: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  progress: {
    type: DataTypes.JSON,
    defaultValue: {
      totalSessions: 0,
      completedSessions: 0,
      totalMinutes: 0,
      studiedMinutes: 0
    }
  },
  status: {
    type: DataTypes.ENUM('active', 'completed', 'paused', 'cancelled'),
    defaultValue: 'active'
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'study_plans',
  hooks: {
    beforeSave: (studyPlan) => {
      // Tính toán progress tự động
      const sessions = studyPlan.sessions || [];
      studyPlan.progress = {
        totalSessions: sessions.length,
        completedSessions: sessions.filter(s => s.completed).length,
        totalMinutes: sessions.reduce((total, s) => total + (s.duration || 0), 0),
        studiedMinutes: sessions
          .filter(s => s.completed)
          .reduce((total, s) => total + (s.duration || 0), 0)
      };
    }
  }
});

module.exports = StudyPlan;