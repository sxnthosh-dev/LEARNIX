import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { getCartCount } from "../../utils/cartStorage";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true" && user;

  // 🔥 Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goToSection = (id) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300
        ${scrolled
          ? "bg-white/95 backdrop-blur shadow"
          : "bg-transparent"}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <div
          onClick={() => goToSection("home")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={`w-10 h-10 transition-colors
              ${scrolled ? "text-indigo-600" : "text-white"}
            `}
          >
            <path d="M12 2L1 7l11 5 9-4.09V17h2V7L12 2z" />
            <path d="M11 12.98L3 9v6l8 4 8-4V9l-8 3.98z" />
          </svg>

          <h1
            className={`text-2xl font-bold transition-colors
              ${scrolled ? "text-indigo-600" : "text-white"}
            `}
          >
            Learnix
          </h1>
        </div>

        {/* DESKTOP MENU */}
        <div
          className={`hidden md:flex gap-6 font-medium items-center transition-colors
            ${scrolled ? "text-gray-800" : "text-white"}
          `}
        >
          <span onClick={() => goToSection("home")} className="cursor-pointer hover:text-indigo-400 transition">
            Home
          </span>
          <span onClick={() => goToSection("courses")} className="cursor-pointer hover:text-indigo-400 transition">
            About
          </span>
          <span onClick={() => goToSection("contact")} className="cursor-pointer hover:text-indigo-400 transition">
            Contact
          </span>

          {!isLoggedIn ? (
            <>
              <span onClick={() => goToSection("register")} className="cursor-pointer hover:text-indigo-400 transition">
                Register
              </span>
              <span onClick={() => goToSection("login")} className="cursor-pointer hover:text-indigo-400 transition">
                Login
              </span>
            </>
          ) : (
            <>
              <span className="text-sm font-semibold">
                {user.name} ({user.role})
              </span>
              <button
                onClick={logout}
                className="text-red-500 text-sm font-medium hover:underline"
              >
                Logout
              </button>
            </>
          )}

          <Link to="/cart" className="relative">
            <FiShoppingCart className="text-xl" />
            {getCartCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white
              text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {getCartCount()}
              </span>
            )}
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className={`md:hidden text-2xl transition-colors
            ${scrolled ? "text-gray-900" : "text-white"}
          `}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 shadow">
          <p onClick={() => goToSection("home")} className="py-2">Home</p>
          <p onClick={() => goToSection("courses")} className="py-2">Courses</p>
          <p onClick={() => goToSection("contact")} className="py-2">Contact</p>

          {!isLoggedIn ? (
            <>
              <p onClick={() => goToSection("register")} className="py-2">Register</p>
              <p onClick={() => goToSection("login")} className="py-2">Login</p>
            </>
          ) : (
            <>
              <p className="py-2 font-semibold">
                {user.name} ({user.role})
              </p>
              <p onClick={logout} className="py-2 text-red-600">Logout</p>
            </>
          )}

          <Link to="/cart" className="py-2 block">
            Cart ({getCartCount()})
          </Link>
        </div>
      )}
    </nav>
  );
}
