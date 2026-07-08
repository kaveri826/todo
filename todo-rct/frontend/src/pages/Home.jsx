import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <div className="max-w-2xl text-center px-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Manage your tasks with TodoRct
        </h1>
        <p className="mt-4 text-textMuted">
          A simple, modern todo app built with React, Vite, and Node.js.
          Track your daily tasks, mark them as complete, and stay organized.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-md bg-primary text-white hover:bg-primaryHover"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Register
              </Link>
            </>
          ) : (
            <Link
              to="/todos"
              className="px-4 py-2 rounded-md bg-primary text-white hover:bg-primaryHover"
            >
              Go to Todos
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}