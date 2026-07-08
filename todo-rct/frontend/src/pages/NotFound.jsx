import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-gray-900">Page Not Found</h2>
        <p className="mt-2 text-textMuted">
          The page you’re looking for doesn’t exist.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-md bg-primary text-white px-4 py-2 hover:bg-primaryHover"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}