import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiService from "../../utils/api";
import { getCartItems, setCartItems } from "../../utils/cartStorage";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await apiService.getCourse(id);
        setCourse(response.data);
      } catch (error) {
        console.error("Error fetching course:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const addToCart = () => {
    const cart = getCartItems();

    // prevent duplicates
    if (cart.some((item) => item._id === course._id)) {
      alert("Course already in cart");
      return;
    }

    cart.push(course);
    setCartItems(cart);

    alert("Course added to cart");
    navigate("/cart");
  };

  if (loading) return <p className="pt-28 text-center">Loading course details...</p>;
  if (!course) return <p className="pt-28 text-center">Course not found</p>;

  return (
    <section className="pt-28 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow">

        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-64 object-cover rounded-xl mb-6"
        />

        <h1 className="text-3xl font-bold text-indigo-700 mb-2">
          {course.title}
        </h1>

        <p className="text-gray-600 mb-2">Duration: {course.duration} minutes</p>
        <p className="text-xl font-semibold text-purple-700 mb-4">
          ₹{course.price}
        </p>

        {course.level && <p>Level: {course.level}</p>}
        {course.category && <p>Category: {course.category}</p>}
        {course.instructor && <p>👨‍🏫 {course.instructor.name || course.instructor.email}</p>}
        {course.description && <p className="mt-4">{course.description}</p>}

        <button
          onClick={addToCart}
          className="mt-6 w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Add to Cart
        </button>
      </div>
    </section>
  );
}
