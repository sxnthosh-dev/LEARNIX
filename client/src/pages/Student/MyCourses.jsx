import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchMyCourses = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      // Get enrolled courses from localStorage (temporary - will be replaced with API)
      const enrolledCourses = JSON.parse(localStorage.getItem("enrolled_courses")) || [];
      const userEnrollments = enrolledCourses.filter(course => course.userId === user.uid);

      setCourses(userEnrollments);
      setLoading(false);
    };

    fetchMyCourses();
  }, [user]);

  if (loading) {
    return <p className="p-6">Loading enrolled courses...</p>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">My Enrolled Courses</h1>

      {courses.length === 0 ? (
        <p>No courses enrolled yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.courseId}
              className="bg-white rounded-xl shadow p-4"
            >
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-40 object-cover rounded"
              />
              <h2 className="mt-3 font-semibold">{course.title}</h2>
              <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 my-2">
                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${course.progress || 0}%` }}></div>
              </div>
              <p className="text-indigo-600 font-bold">
                ₹{course.price}
              </p>
              <Link to={`/students/courses/${course.courseId}`} className="text-blue-500">View Course</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
