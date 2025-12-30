import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  useEffect(() => {
    // If user is already verified, redirect to home
    if (profile && profile.emailVerified) {
      navigate("/");
    }
  }, [profile, navigate]);

  // If no user, redirect to login
  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-xl shadow max-w-md w-full text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            ></path>
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-indigo-700 mb-4">
          Verify Your Email
        </h2>
        <p className="text-gray-600 mb-6">
          We've sent a verification link to <strong>{user.email}</strong>.
          Please check your email and click the link to verify your account.
        </p>
        <p className="text-sm text-gray-500 mb-6">
          After verifying your email, you can log in to your account.
        </p>
        <button
          onClick={() => navigate("/login")}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 mb-4"
        >
          Go to Login
        </button>
        <button
          onClick={() => navigate("/")}
          className="w-full bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}