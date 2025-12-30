import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCartItems, clearCart } from "../../utils/cartStorage";
import { useAuth } from "../../context/AuthContext";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const saveEnrollments = async () => {
      if (!user) {
        navigate("/login");
        return;
      }

      const cartItems = getCartItems();

      // Save enrollments to localStorage (temporary - will be replaced with API)
      const enrolledCourses = JSON.parse(localStorage.getItem("enrolled_courses")) || [];
      const newEnrollments = cartItems.map(course => ({
        courseId: course._id,
        title: course.title,
        thumbnail: course.thumbnail,
        price: course.price,
        enrolledAt: new Date().toISOString(),
        userId: user.uid
      }));

      localStorage.setItem("enrolled_courses", JSON.stringify([...enrolledCourses, ...newEnrollments]));

      clearCart();
    };

    saveEnrollments();
  }, [navigate, user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-10 rounded-2xl shadow text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            ></path>
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Payment Successful 🎉
        </h1>
        <p className="mb-6 text-gray-600">
          You are now enrolled in your courses.
        </p>
        <button
          onClick={() => navigate("/students/courses")}
          className="px-8 py-3 bg-green-600 text-white rounded-lg"
        >
          Go to My Courses
        </button>
      </div>
    </div>
  );
}
