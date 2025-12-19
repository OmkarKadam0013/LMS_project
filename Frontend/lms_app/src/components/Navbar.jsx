import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 tracking-tight"
        >
          LMS
        </Link>

        <div className="flex items-center gap-6 text-gray-700 font-medium">
          {!user && (
            <>
              <Link
                to="/login"
                className="hover:text-blue-600 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white
                           hover:bg-blue-700 transition-all duration-200"
              >
                Register
              </Link>
            </>
          )}

          {user?.role === "student" && (
            <Link to="/student" className="hover:text-blue-600 transition">
              Dashboard
            </Link>
          )}

          {user?.role === "mentor" && (
            <Link to="/mentor" className="hover:text-blue-600 transition">
              Dashboard
            </Link>
          )}

          {user?.role === "admin" && (
            <Link to="/admin" className="hover:text-blue-600 transition">
              Admin
            </Link>
          )}

          {user && (
            <button
              onClick={handleLogout}
              className="text-red-600 cursor-pointer hover:text-red-700 transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
