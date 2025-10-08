import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
     <nav className="bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg py-5 px-8 flex justify-between items-center">
      {/* Sol taraf - Logo ve Menü */}
      <div className="flex items-center space-x-8">
        <span className="font-bold text-2xl tracking-wide">
          🏥 Hospital System
        </span>

        {/* Role bazlı menü */}
        {user && user.role === "DOCTOR" && (
          <div className="flex space-x-6 text-lg">
            <Link to="/doctor" className="hover:text-blue-200 transition">
              Dashboard
            </Link>
            <Link to="/doctor/medicines" className="hover:text-blue-200 transition">
              İlaçlar
            </Link>
            <Link to="/doctor/prescriptions" className="hover:text-blue-200 transition">
              Reçeteler
            </Link>
            <Link to="/profile" className="hover:text-blue-200 transition">
              Profilim
            </Link>
          </div>
        )}

        {user && user.role === "PATIENT" && (
          <div className="flex space-x-6 text-lg">
            <Link to="/patient" className="hover:text-blue-200 transition">
              Dashboard
            </Link>
            <Link to="/patient/prescriptions" className="hover:text-blue-200 transition">
              Reçetelerim
            </Link>
            <Link to="/profile" className="hover:text-blue-200 transition">
              Profilim
            </Link>
          </div>
        )}

        {user && user.role === "ADMIN" && (
          <div className="flex space-x-6 text-lg">
            <Link to="/admin/users" className="hover:text-blue-200 transition">
              Kullanıcılar
            </Link>
            <Link to="/admin/doctors" className="hover:text-blue-200 transition">
              Doktorlar
            </Link>
            <Link to="/admin/patients" className="hover:text-blue-200 transition">
              Hastalar
            </Link>
            <Link to="/profile" className="hover:text-blue-200 transition">
              Profilim
            </Link>
          </div>
        )}
      </div>

      {/* Sağ taraf - Kullanıcı ve Logout */}
      <div className="flex items-center space-x-5">
        {user ? (
          <>
            <span className="font-medium text-lg">
              👋 Hoş geldiniz,{" "}
              <span className="font-semibold underline">{user.username}</span>
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-medium transition"
            >
              Çıkış Yap
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-blue-100 transition"
          >
            Giriş Yap
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
