import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Progress() {
  const [courses, setCourses] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    // Get enrolled courses with progress from localStorage
    const enrolledCourses = JSON.parse(localStorage.getItem("enrolled_courses")) || [];
    const userEnrollments = enrolledCourses.filter(course => course.userId === user.uid);

    // Add progress data (initialize if not exists)
    const coursesWithProgress = userEnrollments.map(course => {
      const progressKey = `progress_${user.uid}_${course.courseId}`;
      const savedProgress = JSON.parse(localStorage.getItem(progressKey)) || {
        progress: 0,
        completed: false
      };
      return { ...course, ...savedProgress };
    });

    setCourses(coursesWithProgress);
  }, [user]);

  const markCompleted = async (courseId) => {
    if (!user) return;

    const progressKey = `progress_${user.uid}_${courseId}`;
    const progressData = { progress: 100, completed: true };
    localStorage.setItem(progressKey, JSON.stringify(progressData));

    setCourses((prev) =>
      prev.map((c) =>
        c.courseId === courseId
          ? { ...c, progress: 100, completed: true }
          : c
      )
    );
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Course Progress
      </h1>

      {courses.length === 0 ? (
        <p>No enrolled courses found.</p>
      ) : (
        <div className="space-y-4">
          {courses.map((course) => (
            <div
              key={course.courseId}
              className="bg-white p-5 rounded-xl shadow"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">{course.title}</h3>
                {!course.completed ? (
                  <button
                    onClick={() => markCompleted(course.courseId)}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                  >
                    Mark as Completed
                  </button>
                ) : (
                  <p className="text-green-600 font-medium">
                    ✔ Completed
                  </p>
                )}
              </div>

              <div className="w-full bg-gray-200 h-3 rounded-full">
                <div
                  className="bg-indigo-600 h-3 rounded-full"
                  style={{
                    width: `${course.progress || 0}%`,
                  }}
                />
              </div>
              <p className="text-right text-indigo-600 text-sm mt-1">
                {course.progress || 0}%
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
