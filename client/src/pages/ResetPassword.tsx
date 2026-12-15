import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { resetPassword } from '@/api/auth';
import { useAuth } from '@/hooks/useAuth';

export const ResetPassword = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // If already authenticated, redirect to dashboard
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      await resetPassword(token!, password);
      setSubmitted(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Reset failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white p-8 md:p-12">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>

        {submitted ? (
          <div className="bg-gray-800/50 border border-gray-600 rounded-md p-6 text-center">
            <p className="text-green-400 mb-4">Your password has been reset successfully!</p>
            <button
              onClick={() => navigate('/login', { replace: true })}
              className="w-full bg-orange-500 text-gray-950 hover:bg-orange-600 font-medium py-2.5 rounded-md transition-colors"
            >
              Sign In
            </button>
          </div>
        ) : (
          <>
            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-md p-3 mb-4">
                <p className="text-red-300">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="hidden"
                value={token}
                name="token"
              />

              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="password">
                  New Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  className="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="confirmPassword">
                  Confirm New Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  className="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-gray-950 hover:bg-orange-600 font-medium py-2.5 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
              >
                Reset Password
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              <a href="/login" className="text-orange-500 hover:text-orange-300">Back to Sign In</a>
            </p>
          </>
        )}
      </div>
    </div>
  );
};