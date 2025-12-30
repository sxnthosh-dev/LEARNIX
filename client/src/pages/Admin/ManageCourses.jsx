import { useState, useEffect } from "react";
import apiService from "../../utils/api";

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCourse, setNewCourse] = useState({
    title: "",
    description: "",
    price: "",
    thumbnail: "",
    videoUrl: "",
    duration: "",
    category: "programming",
    level: "beginner"
  });

  // Fetch all courses from API
  const fetchCourses = async () => {
    try {
      const response = await apiService.getCourses();
      setCourses(response.data.courses || []);
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Add new course
  const handleAddCourse = async () => {
    if (!newCourse.title || !newCourse.description || !newCourse.price || !newCourse.thumbnail) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      await apiService.createCourse({
        ...newCourse,
        price: parseFloat(newCourse.price),
        duration: parseInt(newCourse.duration)
      });
      alert("Course added successfully!");
      setNewCourse({
        title: "",
        description: "",
        price: "",
        thumbnail: "",
        videoUrl: "",
        duration: "",
        category: "programming",
        level: "beginner"
      });
      fetchCourses();
    } catch (error) {
      alert("Error adding course: " + error.message);
    }
  };

  // Delete course
  const handleDeleteCourse = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await apiService.deleteCourse(id);
        fetchCourses();
      } catch (error) {
        alert("Error deleting course: " + error.message);
      }
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Courses</h1>

      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">Add New Course</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            placeholder="Title"
            value={newCourse.title}
            onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            placeholder="Price"
            type="number"
            value={newCourse.price}
            onChange={(e) => setNewCourse({ ...newCourse, price: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            placeholder="Thumbnail URL"
            value={newCourse.thumbnail}
            onChange={(e) => setNewCourse({ ...newCourse, thumbnail: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            placeholder="Video URL"
            value={newCourse.videoUrl}
            onChange={(e) => setNewCourse({ ...newCourse, videoUrl: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            placeholder="Duration (minutes)"
            type="number"
            value={newCourse.duration}
            onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
            className="border p-2 rounded"
          />
          <select
            value={newCourse.category}
            onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
            className="border p-2 rounded"
          >
            <option value="programming">Programming</option>
            <option value="design">Design</option>
            <option value="business">Business</option>
            <option value="marketing">Marketing</option>
            <option value="data-science">Data Science</option>
            <option value="other">Other</option>
          </select>
          <select
            value={newCourse.level}
            onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value })}
            className="border p-2 rounded"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <textarea
          placeholder="Description"
          value={newCourse.description}
          onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
          className="border p-2 rounded w-full mt-4"
          rows="3"
        />
        <button
          onClick={handleAddCourse}
          className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
        >
          Add Course
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold mb-4">All Courses</h3>
        {loading ? (
          <p>Loading courses...</p>
        ) : courses.length === 0 ? (
          <p>No courses found</p>
        ) : (
          <div className="space-y-4">
            {courses.map((course) => (
              <div key={course._id} className="border rounded-lg p-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <img src={course.thumbnail} alt={course.title} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <h4 className="font-semibold">{course.title}</h4>
                    <p className="text-sm text-gray-600">{course.description}</p>
                    <p className="text-sm text-purple-600 font-semibold">₹{course.price}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteCourse(course._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageCourses;
