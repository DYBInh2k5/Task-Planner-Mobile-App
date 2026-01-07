const User = require('./User');
const Task = require('./Task');
const StudyPlan = require('./StudyPlan');

// Define associations (relationships)
User.hasMany(Task, { foreignKey: 'userId', as: 'tasks' });
Task.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(StudyPlan, { foreignKey: 'userId', as: 'studyPlans' });
StudyPlan.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  User,
  Task,
  StudyPlan
};