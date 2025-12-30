const { sequelize } = require('../config/db');

// Import models
const User = require('../modules/users/user.model');
const Course = require('../modules/courses/course.model');
const Enrollment = require('../modules/enrollments/enrollment.model');
const RefreshToken = require('../modules/auth/refresh-token.model');

// Define associations
User.hasMany(Course, {
  foreignKey: 'instructorId',
  as: 'createdCourses'
});

Course.belongsTo(User, {
  foreignKey: 'instructorId',
  as: 'instructor'
});

User.hasMany(Enrollment, {
  foreignKey: 'userId',
  as: 'enrollments'
});

Course.hasMany(Enrollment, {
  foreignKey: 'courseId',
  as: 'enrollments'
});

Enrollment.belongsTo(User, {
  foreignKey: 'userId',
  as: 'student'
});

Enrollment.belongsTo(Course, {
  foreignKey: 'courseId',
  as: 'course'
});

User.hasMany(RefreshToken, {
  foreignKey: 'userId',
  as: 'refreshTokens'
});

RefreshToken.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// Export models
module.exports = {
  sequelize,
  User,
  Course,
  Enrollment,
  RefreshToken
};