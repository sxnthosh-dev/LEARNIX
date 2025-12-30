const express = require('express');
const router = express.Router();
const courseController = require('./course.controller');
const { authenticate } = require('../../middlewares/auth.middleware');
const { requireRole } = require('../../middlewares/role.middleware');
const {
  createCourseValidation,
  updateCourseValidation,
  enrollCourseValidation,
  rateCourseValidation
} = require('./course.validation');
const { validate } = require('../../middlewares/validation.middleware');

// Public routes
router.get('/', courseController.getAllCourses);
router.get('/:courseId', courseController.getCourseById);

// Protected routes (require authentication)
router.use(authenticate);

// Course management (instructors and admins)
router.post('/', requireRole(['educator', 'admin']), courseController.createCourse);
router.put('/:courseId', requireRole(['educator', 'admin']), courseController.updateCourse);
router.delete('/:courseId', requireRole(['educator', 'admin']), courseController.deleteCourse);

// Student routes
router.post('/enroll', courseController.enrollInCourse);
router.post('/:courseId/rate', courseController.rateCourse);
router.put('/:courseId/lessons/:lessonId/progress', courseController.updateProgress);

// Get enrolled courses for current user
router.get('/user/enrolled', courseController.getEnrolledCourses);

// Get courses created by current instructor
router.get('/user/instructor', requireRole(['educator', 'admin']), courseController.getInstructorCourses);

module.exports = router;