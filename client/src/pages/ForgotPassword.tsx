import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { forgotPassword } from '@/api/auth';
import { useAuth } from '@/hooks/useAuth';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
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

    try {
      await forgotPassword(email);
      setSubmitted(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Request failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white p-8 md:p-12">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2>

        {submitted ? (
          <div className="bg-gray-800/50 border border-gray-600 rounded-md p-6 text-center">
            <p className="text-green-400 mb-4">If an account exists with this email, a password reset link has been sent.</p>
            <button
              onClick={() => navigate('/login', { replace: true })}
              className="w-full bg-orange-500 text-gray-950 hover:bg-orange-600 font-medium py-2.5 rounded-md transition-colors"
            >
              Back to Sign In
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
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                  className="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-gray-950 hover:bg-orange-600 font-medium py-2.5 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
              >
                Send Reset Link
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              <a href="/login" className="text-orange-500 hover:text-orange-300">Sign In</a> instead?
            </p>
          </>
        )}
      </div>
    </div>
  );
};