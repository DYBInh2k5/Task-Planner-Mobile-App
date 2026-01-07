const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Task = sequelize.define('Task', {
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
  priority: {
    type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
    defaultValue: 'medium'
  },
  status: {
    type: DataTypes.ENUM('todo', 'in-progress', 'completed', 'cancelled'),
    defaultValue: 'todo'
  },
  category: {
    type: DataTypes.ENUM('work', 'personal', 'study', 'health', 'other'),
    defaultValue: 'personal'
  },
  dueDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  estimatedTime: {
    type: DataTypes.INTEGER, // in minutes
    defaultValue: 30,
    validate: {
      min: 1
    }
  },
  actualTime: {
    type: DataTypes.INTEGER, // in minutes
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  tags: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  subtasks: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  completedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'tasks',
  indexes: [
    {
      fields: ['userId', 'status']
    },
    {
      fields: ['userId', 'dueDate']
    },
    {
      fields: ['category']
    }
  ]
});

module.exports = Task;