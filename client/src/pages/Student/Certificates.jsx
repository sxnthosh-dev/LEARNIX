import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Certificates() {
  const [certs, setCerts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    // Get enrolled courses and filter completed ones
    const enrolledCourses = JSON.parse(localStorage.getItem("enrolled_courses")) || [];
    const userEnrollments = enrolledCourses.filter(course => course.userId === user.uid);

    // Get completed courses from progress data
    const completedCerts = userEnrollments.filter(course => {
      const progressKey = `progress_${user.uid}_${course.courseId}`;
      const progress = JSON.parse(localStorage.getItem(progressKey));
      return progress && progress.completed;
    });

    setCerts(completedCerts);
  }, [user]);

  if (certs.length === 0) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-6">Certificates</h1>
        <p>No certificates earned yet. Complete courses to earn certificates.</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Certificates
      </h1>

      {certs.map((c, i) => (
        <div
          key={i}
          className="bg-white p-5 rounded-xl shadow mb-4"
        >
          <h3 className="font-semibold">
            {c.title}
          </h3>
          <p className="text-sm text-gray-600">
            Certificate of Completion
          </p>
          <button className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded">
            Download Certificate
          </button>
        </div>
      ))}
    </div>
  );
}
