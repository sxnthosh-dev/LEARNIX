import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ProtectedRoute({ children, allowedRole }) {
  const { user, profile, loading } = useAuth();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (!loading && user && profile) {
      // Check if user is verified and has the correct role
      const isVerified = profile.emailVerified !== false; // Allow if not set or true
      const hasRole = profile.role === allowedRole;
      setAuthorized(isVerified && hasRole);
    } else if (!loading) {
      setAuthorized(false);
    }
  }, [user, profile, loading, allowedRole]);

  // ⏳ While checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-indigo-600 font-semibold">
        Verifying access...
      </div>
    );
  }

  // ❌ Not authorized
  if (!authorized) {
    return <Navigate to="/login" replace />;
  }

  // ✅ Authorized
  return children;
}
