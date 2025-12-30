const courseService = require('./course.service');
const { successResponse, errorResponse } = require('../../utils/response');

class CourseController {
  async createCourse(req, res) {
    try {
      const courseData = req.body;
      const instructorId = req.user.id;

      const course = await courseService.createCourse(courseData, instructorId);

      successResponse(res, 'Course created successfully', course, 201);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async getAllCourses(req, res) {
    try {
      const {
        page,
        limit,
        category,
        level,
        instructor,
        search,
        minPrice,
        maxPrice,
        status
      } = req.query;

      const filters = {};
      if (category) filters.category = category;
      if (level) filters.level = level;
      if (instructor) filters.instructor = instructor;
      if (search) filters.search = search;
      if (minPrice) filters.minPrice = parseFloat(minPrice);
      if (maxPrice) filters.maxPrice = parseFloat(maxPrice);
      if (status && req.user?.role === 'admin') filters.status = status;

      const result = await courseService.getAllCourses(filters, {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 12
      });

      successResponse(res, 'Courses retrieved successfully', result);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async getCourseById(req, res) {
    try {
      const { courseId } = req.params;
      const userId = req.user?.id;

      const course = await courseService.getCourseById(courseId, userId);

      successResponse(res, 'Course retrieved successfully', course);
    } catch (error) {
      errorResponse(res, error.message, 404);
    }
  }

  async updateCourse(req, res) {
    try {
      const { courseId } = req.params;
      const updateData = req.body;
      const instructorId = req.user.id;

      const course = await courseService.updateCourse(courseId, updateData, instructorId);

      successResponse(res, 'Course updated successfully', course);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async deleteCourse(req, res) {
    try {
      const { courseId } = req.params;
      const instructorId = req.user.id;

      await courseService.deleteCourse(courseId, instructorId);

      successResponse(res, 'Course deleted successfully');
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async enrollInCourse(req, res) {
    try {
      const { courseId } = req.body;
      const studentId = req.user.id;

      const course = await courseService.enrollInCourse(courseId, studentId);

      successResponse(res, 'Successfully enrolled in course', course);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async rateCourse(req, res) {
    try {
      const { courseId } = req.params;
      const { rating, review } = req.body;
      const studentId = req.user.id;

      const course = await courseService.rateCourse(courseId, studentId, rating, review);

      successResponse(res, 'Course rated successfully', course);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async updateProgress(req, res) {
    try {
      const { courseId, lessonId } = req.params;
      const { progress } = req.body;
      const studentId = req.user.id;

      const course = await courseService.updateProgress(courseId, studentId, lessonId, progress);

      successResponse(res, 'Progress updated successfully', course);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async getEnrolledCourses(req, res) {
    try {
      const studentId = req.user.id;
      const { page, limit } = req.query;

      const result = await courseService.getEnrolledCourses(studentId, {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10
      });

      successResponse(res, 'Enrolled courses retrieved successfully', result);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async getInstructorCourses(req, res) {
    try {
      const instructorId = req.user.id;
      const { page, limit } = req.query;

      const result = await courseService.getInstructorCourses(instructorId, {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10
      });

      successResponse(res, 'Instructor courses retrieved successfully', result);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }
}

module.exports = new CourseController();