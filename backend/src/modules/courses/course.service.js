const Course = require('./course.model');

class CourseService {
  async createCourse(courseData, instructorId) {
    try {
      const course = await Course.create({
        ...courseData,
        instructor: instructorId
      });

      return course;
    } catch (error) {
      throw new Error(`Error creating course: ${error.message}`);
    }
  }

  async getAllCourses(filters = {}, pagination = {}) {
    try {
      const { page = 1, limit = 12 } = pagination;
      const skip = (page - 1) * limit;

      let courses = await Course.find();

      // Apply filters
      if (filters.category) {
        courses = courses.filter(course => course.category === filters.category);
      }
      if (filters.level) {
        courses = courses.filter(course => course.level === filters.level);
      }
      if (filters.instructor) {
        courses = courses.filter(course => course.instructor === filters.instructor);
      }
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        courses = courses.filter(course =>
          course.title.toLowerCase().includes(searchTerm) ||
          course.description.toLowerCase().includes(searchTerm)
        );
      }
      if (filters.minPrice !== undefined) {
        courses = courses.filter(course => course.price >= filters.minPrice);
      }
      if (filters.maxPrice !== undefined) {
        courses = courses.filter(course => course.price <= filters.maxPrice);
      }

      // Only show published courses by default (unless admin requests all)
      if (!filters.status || filters.status === 'published') {
        courses = courses.filter(course => course.status === 'published');
      }

      // Sort by creation date (newest first)
      courses.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      // Apply pagination
      const total = courses.length;
      const paginatedCourses = courses.slice(skip, skip + limit);

      return {
        courses: paginatedCourses,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      throw new Error(`Error fetching courses: ${error.message}`);
    }
  }

  async getCourseById(courseId, userId = null) {
    try {
      const course = await Course.findById(courseId);

      if (!course) {
        throw new Error('Course not found');
      }

      // Check if user is enrolled (simplified for in-memory)
      const isEnrolled = userId ? course.enrolledStudents.some(student =>
        student.student === userId
      ) : false;

      return {
        ...course.toObject(),
        isEnrolled
      };
    } catch (error) {
      throw new Error(`Error fetching course: ${error.message}`);
    }
  }

  async updateCourse(courseId, updateData, instructorId) {
    try {
      const course = await Course.findById(courseId);

      if (!course) {
        throw new Error('Course not found');
      }

      // Check if user is the instructor (simplified for in-memory)
      if (course.instructor !== instructorId) {
        throw new Error('Unauthorized to update this course');
      }

      const updatedCourse = await Course.findByIdAndUpdate(courseId, updateData);

      return updatedCourse;
    } catch (error) {
      throw new Error(`Error updating course: ${error.message}`);
    }
  }

  async deleteCourse(courseId, instructorId) {
    try {
      const course = await Course.findById(courseId);

      if (!course) {
        throw new Error('Course not found');
      }

      // Check if user is the instructor
      if (course.instructor !== instructorId) {
        throw new Error('Unauthorized to delete this course');
      }

      const deleted = await Course.findByIdAndDelete(courseId);

      if (!deleted) {
        throw new Error('Course not found or unauthorized');
      }

      return course;
    } catch (error) {
      throw new Error(`Error deleting course: ${error.message}`);
    }
  }

  async enrollInCourse(courseId, studentId) {
    try {
      const course = await Course.findById(courseId);

      if (!course) {
        throw new Error('Course not found');
      }

      // Check if already enrolled
      const isAlreadyEnrolled = course.enrolledStudents.some(student =>
        student.student.toString() === studentId.toString()
      );

      if (isAlreadyEnrolled) {
        throw new Error('Already enrolled in this course');
      }

      course.enrolledStudents.push({
        student: studentId,
        enrolledAt: new Date(),
        progress: 0
      });

      await course.save();
      await course.populate('enrolledStudents.student', 'firstName lastName email');

      return course;
    } catch (error) {
      throw new Error(`Error enrolling in course: ${error.message}`);
    }
  }

  async rateCourse(courseId, studentId, rating, review = '') {
    try {
      const course = await Course.findById(courseId);

      if (!course) {
        throw new Error('Course not found');
      }

      // Check if student is enrolled
      const isEnrolled = course.enrolledStudents.some(student =>
        student.student.toString() === studentId.toString()
      );

      if (!isEnrolled) {
        throw new Error('Must be enrolled in the course to rate it');
      }

      // Remove existing rating if any
      course.ratings = course.ratings.filter(rating =>
        rating.student.toString() !== studentId.toString()
      );

      // Add new rating
      course.ratings.push({
        student: studentId,
        rating,
        review,
        createdAt: new Date()
      });

      await course.save();
      await course.populate('ratings.student', 'firstName lastName profilePicture');

      return course;
    } catch (error) {
      throw new Error(`Error rating course: ${error.message}`);
    }
  }

  async updateProgress(courseId, studentId, lessonId, progress) {
    try {
      const course = await Course.findOneAndUpdate(
        {
          _id: courseId,
          'enrolledStudents.student': studentId
        },
        {
          $set: {
            'enrolledStudents.$.progress': progress,
            'enrolledStudents.$.completedLessons': {
              lessonId,
              completedAt: new Date()
            }
          }
        },
        { new: true }
      );

      if (!course) {
        throw new Error('Course or enrollment not found');
      }

      return course;
    } catch (error) {
      throw new Error(`Error updating progress: ${error.message}`);
    }
  }

  async getEnrolledCourses(studentId, pagination = {}) {
    try {
      const { page = 1, limit = 10 } = pagination;
      const skip = (page - 1) * limit;

      const courses = await Course.find({
        'enrolledStudents.student': studentId
      })
      .populate('instructor', 'firstName lastName email profilePicture')
      .sort({ 'enrolledStudents.enrolledAt': -1 })
      .skip(skip)
      .limit(limit);

      const total = await Course.countDocuments({
        'enrolledStudents.student': studentId
      });

      return {
        courses,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      throw new Error(`Error fetching enrolled courses: ${error.message}`);
    }
  }

  async getInstructorCourses(instructorId, pagination = {}) {
    try {
      const { page = 1, limit = 10 } = pagination;
      const skip = (page - 1) * limit;

      const courses = await Course.find({ instructor: instructorId })
        .populate('enrolledStudents.student', 'firstName lastName email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Course.countDocuments({ instructor: instructorId });

      return {
        courses,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      throw new Error(`Error fetching instructor courses: ${error.message}`);
    }
  }
}

module.exports = new CourseService();