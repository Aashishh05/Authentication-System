import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaChallengeToken, setMfaChallengeToken] = useState<string | null>(null);
  const [mfaCode, setMfaCode] = useState('');
  const navigate = useNavigate();
  const { login, isAuthenticated, error, isLoading } = useAuth();

  useEffect(() => {
    // If already authenticated, redirect to dashboard
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await login({ email, password });

    if ('error' in response) {
      // Error is already set via the hook
      return;
    }

    if (response.mfaRequired && response.challengeToken) {
      setMfaChallengeToken(response.challengeToken);
      return;
    }

    if (response.user) {
      navigate('/dashboard', { replace: true });
    }
  };

  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!mfaChallengeToken) return;

    const response = await login({ email, password: mfaCode });

    if ('error' in response) {
      // Error is already set via the hook
      return;
    }

    if (response.user) {
      setMfaChallengeToken(null);
      setMfaCode('');
      navigate('/dashboard', { replace: true });
    }
  };

  const clearMfa = () => {
    setMfaChallengeToken(null);
    setMfaCode('');
  };

  if (mfaChallengeToken) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white p-8 md:p-12 flex items-center justify-center">
        <div className="max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center">Enter MFA Code</h2>

          {error && (
            <div className="bg-red-500/20 border border-red-500 rounded-md p-3 mb-4">
              <p className="text-red-300">{error}</p>
            </div>
          )}

          <form onSubmit={handleMfaSubmit} className="space-y-4">
            <input
              type="text"
              value={mfaCode}
              onChange={(e) => setMfaCode(e.target.value)}
              autoComplete="one-time-code"
              required
              className="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-orange-500 text-center text-2xl tracking-wider"
              placeholder="6-digit code"
              maxLength={6}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-orange-500 text-gray-950 hover:bg-orange-600 font-medium py-2.5 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            >
              {isLoading ? 'Verifying...' : 'Verify Code'}
            </button>

            <button
              type="button"
              onClick={clearMfa}
              className="w-full bg-gray-800 text-white hover:bg-gray-700 font-medium py-2.5 rounded-md transition-colors"
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white p-8 md:p-12">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>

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

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className="w-full bg-gray-800 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-orange-500 text-gray-950 hover:bg-orange-600 font-medium py-2.5 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Don't have an account? <a href="/register" className="text-orange-500 hover:text-orange-300">Register</a>
        </p>
      </div>
    </div>
  );
};