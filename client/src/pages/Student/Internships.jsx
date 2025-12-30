import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Internships() {
  const [eligible, setEligible] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    // Get enrolled courses and count completed ones
    const enrolledCourses = JSON.parse(localStorage.getItem("enrolled_courses")) || [];
    const userEnrollments = enrolledCourses.filter(course => course.userId === user.uid);

    let completedCount = 0;
    userEnrollments.forEach(course => {
      const progressKey = `progress_${user.uid}_${course.courseId}`;
      const progress = JSON.parse(localStorage.getItem(progressKey));
      if (progress && progress.completed) {
        completedCount++;
      }
    });

    setEligible(completedCount >= 2);
  }, [user]);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">
        Internship Eligibility
      </h1>

      {eligible ? (
        <p className="text-green-600 font-semibold text-lg">
          🎉 You are eligible for internships! Complete at least 2 courses to unlock internship opportunities.
        </p>
      ) : (
        <p className="text-yellow-600 text-lg">
          Complete more courses to become eligible for internships. You need to complete at least 2 courses.
        </p>
      )}
    </div>
  );
}
