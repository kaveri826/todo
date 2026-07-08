import { useState, useEffect } from 'react';
import { getMe } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getMe();
      const u = res.data.user;
      setProfile({ name: u.name || '', email: u.email || '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    // If your backend has an update endpoint, call it here.
    // Example: await api.put('/auth/profile', profile);
    // Then refetch: fetchProfile();
    setSuccess('Profile saved (frontend only demo – implement backend update)');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold text-gray-900">Profile</h2>

      {loading ? (
        <div className="mt-6 text-textMuted">Loading profile...</div>
      ) : (
        <div className="mt-6 bg-surface rounded-lg border border-gray-200 p-6 shadow-sm">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-2 rounded mb-4">
              {error}
            </div>
          )}
          {success && (
            <div className="text-sm text-green-700 bg-green-50 p-2 rounded mb-4">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm text-gray-700">Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-700">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button
              type="submit"
              className="rounded-md bg-primary text-white px-4 py-2 hover:bg-primaryHover"
            >
              Save Profile
            </button>
          </form>

          <div className="mt-8 text-sm text-textMuted">
            Logged in as: <span className="font-medium text-gray-800">{user?.email}</span>
          </div>
        </div>
      )}
    </div>
  );
}