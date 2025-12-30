import { Routes, Route } from "react-router-dom";

/* ========== LAYOUTS ========== */
import PublicLayout from "../layouts/PublicLayout";
import StudentLayout from "../layouts/StudentLayout";
import AdminLayout from "../layouts/AdminLayout";

/* ========== PUBLIC PAGES ========== */
import { Home, Courses, Contact, CourseDetails, Cart, Profile, Payment, PaymentSuccess, VerifyEmail } from "../pages/Public";
import Login from "../components/forms/Login";
import Register from "../components/forms/Register";

/* ========== STUDENT PAGES ========== */
import { Dashboard, MyCourses, Progress, Certificates, Internships } from "../pages/Student";

/* ========== ADMIN PAGES ========== */
import { Dashboard as AdminDashboard, ManageCourses } from "../pages/Admin";

export default function AppRoutes() {
  return (
    <Routes>
      {/* ========= PUBLIC ROUTES ========= */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<Courses />} />
        <Route path="course/:id" element={<CourseDetails />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="verify-email" element={<VerifyEmail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="profile" element={<Profile />} />

        {/* ✅ PAYMENT ROUTES */}
        <Route path="payment" element={<Payment />} />
        <Route path="payment-success" element={<PaymentSuccess />} />
      </Route>

      {/* ========= STUDENT ROUTES ========= */}
      <Route path="/students" element={<StudentLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="courses" element={<MyCourses />} />
        <Route path="progress" element={<Progress />} />
        <Route path="certificates" element={<Certificates />} />
        <Route path="internships" element={<Internships />} />
      </Route>

      {/* ========= ADMIN ROUTES ========= */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="courses" element={<ManageCourses />} />
      </Route>
    </Routes>
  );
}