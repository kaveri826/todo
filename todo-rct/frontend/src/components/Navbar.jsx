import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-surface border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-primary font-semibold text-lg">
            TodoRct
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-textMuted hover:text-primary">
              Home
            </Link>

            {isAuthenticated && (
              <>
                <Link to="/todos" className="text-sm text-textMuted hover:text-primary">
                  Todos
                </Link>
                <Link to="/profile" className="text-sm text-textMuted hover:text-primary">
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm px-3 py-1.5 rounded-md bg-primary text-white hover:bg-primaryHover"
                >
                  Logout
                </button>
              </>
            )}

            {!isAuthenticated && (
              <>
                <Link to="/login" className="text-sm text-textMuted hover:text-primary">
                  Login
                </Link>
                <Link to="/register" className="text-sm px-3 py-1.5 rounded-md bg-primary text-white hover:bg-primaryHover">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}