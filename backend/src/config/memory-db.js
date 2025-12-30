// In-memory database for quick testing
// This replaces MongoDB for development/testing purposes

class InMemoryDB {
  constructor() {
    this.users = [];
    this.courses = [];
    this.enrollments = [];
    this.nextUserId = 1;
    this.nextCourseId = 1;
    this.nextEnrollmentId = 1;
  }

  // User operations
  async createUser(userData) {
    const user = {
      _id: this.nextUserId++,
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.users.push(user);
    return user;
  }

  async findUserByEmail(email) {
    return this.users.find(user => user.email === email);
  }

  async findUserById(id) {
    return this.users.find(user => user._id === id);
  }

  async updateUser(id, updateData) {
    const userIndex = this.users.findIndex(user => user._id === id);
    if (userIndex === -1) return null;

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updateData,
      updatedAt: new Date()
    };
    return this.users[userIndex];
  }

  // Course operations
  async createCourse(courseData) {
    const course = {
      _id: this.nextCourseId++,
      ...courseData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.courses.push(course);
    return course;
  }

  async findAllCourses() {
    return this.courses;
  }

  async findCourseById(id) {
    return this.courses.find(course => course._id === id);
  }

  async updateCourse(id, updateData) {
    const courseIndex = this.courses.findIndex(course => course._id === id);
    if (courseIndex === -1) return null;

    this.courses[courseIndex] = {
      ...this.courses[courseIndex],
      ...updateData,
      updatedAt: new Date()
    };
    return this.courses[courseIndex];
  }

  async deleteCourse(id) {
    const courseIndex = this.courses.findIndex(course => course._id === id);
    if (courseIndex === -1) return false;

    this.courses.splice(courseIndex, 1);
    return true;
  }

  // Enrollment operations
  async createEnrollment(enrollmentData) {
    const enrollment = {
      _id: this.nextEnrollmentId++,
      ...enrollmentData,
      enrolledAt: new Date(),
      progress: 0,
      completed: false
    };
    this.enrollments.push(enrollment);
    return enrollment;
  }

  async findEnrollmentsByUserId(userId) {
    return this.enrollments.filter(enrollment => enrollment.userId === userId);
  }

  async findEnrollmentById(id) {
    return this.enrollments.find(enrollment => enrollment._id === id);
  }

  async updateEnrollment(id, updateData) {
    const enrollmentIndex = this.enrollments.findIndex(enrollment => enrollment._id === id);
    if (enrollmentIndex === -1) return null;

    this.enrollments[enrollmentIndex] = {
      ...this.enrollments[enrollmentIndex],
      ...updateData,
      updatedAt: new Date()
    };
    return this.enrollments[enrollmentIndex];
  }

  // Seed some initial data
  async seedData() {
    // Seed courses
    if (this.courses.length === 0) {
      await this.createCourse({
        title: 'Introduction to React',
        description: 'Learn the basics of React development',
        instructor: 'John Doe',
        price: 99.99,
        duration: '4 weeks',
        level: 'Beginner',
        thumbnail: 'https://example.com/react-course.jpg',
        category: 'Frontend Development'
      });

      await this.createCourse({
        title: 'Advanced Node.js',
        description: 'Master server-side JavaScript with Node.js',
        instructor: 'Jane Smith',
        price: 149.99,
        duration: '6 weeks',
        level: 'Advanced',
        thumbnail: 'https://example.com/nodejs-course.jpg',
        category: 'Backend Development'
      });

      await this.createCourse({
        title: 'Python for Data Science',
        description: 'Learn Python programming for data analysis',
        instructor: 'Bob Johnson',
        price: 129.99,
        duration: '8 weeks',
        level: 'Intermediate',
        thumbnail: 'https://example.com/python-course.jpg',
        category: 'Data Science'
      });
    }

    console.log('📊 In-memory database seeded with sample data');
  }
}

// Export singleton instance
const db = new InMemoryDB();

module.exports = db;