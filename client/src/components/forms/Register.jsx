import { useState, useCallback } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Eye, EyeOff } from "lucide-react";

export default function Register() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { register } = useAuth();

  // 🔐 Prevent role tampering
  const allowedRoles = ["student", "educator"];
  const userRole = allowedRoles.includes(role) ? role : "student";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ======================
  // Handlers
  // ======================

  const handleChange = useCallback((e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }, []);

  // 🔑 Strong password validation
  const isStrongPassword = (pwd) =>
    pwd.length >= 8 &&
    /[a-z]/.test(pwd) &&
    /[A-Z]/.test(pwd) &&
    /\d/.test(pwd);

  const isFormInvalid =
    !form.name ||
    !form.email ||
    !form.password ||
    !form.confirmPassword ||
    loading;

  // ======================
  // Submit
  // ======================

  const registerUser = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError("");

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }

    if (!isStrongPassword(form.password)) {
      return setError(
        "Password must be at least 8 characters and include uppercase, lowercase, and number."
      );
    }

    try {
      setLoading(true);

      await register(
        form.name.trim(),
        form.email.trim().toLowerCase(),
        form.password,
        userRole
      );

      navigate("/verify-email");
    } catch (err) {
      setError(err?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // UI
  // ======================

  return (
    <section className="min-h-screen flex items-center justify-center bg-indigo-50 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-4">
          {userRole === "student"
            ? "Student Registration 🎓"
            : "Educator Registration 👨‍🏫"}
        </h2>

        {error && (
          <p className="text-red-600 text-sm text-center mb-3">{error}</p>
        )}

        <form onSubmit={registerUser} className="space-y-3">
          <input
            name="name"
            placeholder="Full Name"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            value={form.name}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            value={form.email}
            required
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="w-full border p-2 rounded pr-10"
              onChange={handleChange}
              value={form.password}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-2.5 text-gray-500"
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              className="w-full border p-2 rounded pr-10"
              onChange={handleChange}
              value={form.confirmPassword}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-2.5 text-gray-500"
              onClick={() => setShowConfirmPassword((v) => !v)}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Password rules */}
          <ul className="text-xs text-gray-600 space-y-1">
            <li className={/[A-Z]/.test(form.password) ? "text-green-600" : ""}>
              • One uppercase letter
            </li>
            <li className={/[a-z]/.test(form.password) ? "text-green-600" : ""}>
              • One lowercase letter
            </li>
            <li className={/\d/.test(form.password) ? "text-green-600" : ""}>
              • One number
            </li>
            <li
              className={form.password.length >= 8 ? "text-green-600" : ""}
            >
              • At least 8 characters
            </li>
          </ul>

          <button
            disabled={isFormInvalid}
            className={`w-full py-2 text-white rounded transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
