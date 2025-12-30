const { body } = require('express-validator');

const createCourseValidation = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Course title must be between 3 and 100 characters'),

  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Course description must be between 10 and 1000 characters'),

  body('category')
    .isIn(['programming', 'design', 'business', 'marketing', 'data-science', 'other'])
    .withMessage('Invalid course category'),

  body('level')
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Invalid course level'),

  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  body('thumbnail')
    .isURL()
    .withMessage('Thumbnail must be a valid URL'),

  body('videoUrl')
    .isURL()
    .withMessage('Video URL must be a valid URL'),

  body('duration')
    .isInt({ min: 1 })
    .withMessage('Duration must be at least 1 minute'),

  body('lessons')
    .isArray({ min: 1 })
    .withMessage('Course must have at least one lesson'),

  body('lessons.*.title')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Lesson title is required and must be less than 100 characters'),

  body('lessons.*.content')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Lesson content is required'),

  body('lessons.*.order')
    .isInt({ min: 1 })
    .withMessage('Lesson order must be a positive integer'),

  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),

  body('prerequisites')
    .optional()
    .isArray()
    .withMessage('Prerequisites must be an array'),

  body('learningObjectives')
    .optional()
    .isArray()
    .withMessage('Learning objectives must be an array')
];

const updateCourseValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Course title must be between 3 and 100 characters'),

  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Course description must be between 10 and 1000 characters'),

  body('category')
    .optional()
    .isIn(['programming', 'design', 'business', 'marketing', 'data-science', 'other'])
    .withMessage('Invalid course category'),

  body('level')
    .optional()
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Invalid course level'),

  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  body('thumbnail')
    .optional()
    .isURL()
    .withMessage('Thumbnail must be a valid URL'),

  body('videoUrl')
    .optional()
    .isURL()
    .withMessage('Video URL must be a valid URL'),

  body('duration')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Duration must be at least 1 minute'),

  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived'])
    .withMessage('Invalid course status')
];

const enrollCourseValidation = [
  body('courseId')
    .isMongoId()
    .withMessage('Invalid course ID')
];

const rateCourseValidation = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),

  body('review')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Review must not exceed 500 characters')
];

module.exports = {
  createCourseValidation,
  updateCourseValidation,
  enrollCourseValidation,
  rateCourseValidation
};