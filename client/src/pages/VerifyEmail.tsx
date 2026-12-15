import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { verifyEmail } from '@/api/auth';

export const VerifyEmail = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Verify email on mount
    if (token) {
      verifyEmail(token)
        .then(() => setSuccess(true))
        .catch((err: any) => setError(err.response?.data?.message || 'Verification failed'));
    }
  }, [token]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white p-8 md:p-12">
      <div className="max-w-md mx-auto">
        {success ? (
          <div className="bg-gray-800/50 border border-gray-600 rounded-md p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Email Verified!</h2>
            <p className="text-gray-400">Your email has been successfully verified. You can now log in.</p>
            <button
              onClick={() => navigate('/login', { replace: true })}
              className="mt-6 w-full bg-orange-500 text-gray-950 hover:bg-orange-600 font-medium py-2.5 rounded-md transition-colors"
            >
              Go to Login
            </button>
          </div>
        ) : error ? (
          <div className="bg-gray-800/50 border border-gray-600 rounded-md p-8 text-center">
            <h2 className="text-xl font-bold mb-4">Verification Error</h2>
            <p className="text-gray-400">{error}</p>
            <button
              onClick={() => navigate('/login', { replace: true })}
              className="mt-6 w-full bg-orange-500 text-gray-950 hover:bg-orange-600 font-medium py-2.5 rounded-md transition-colors"
            >
              Go to Login
            </button>
          </div>
        ) : (
          <div className="bg-gray-800/50 border border-gray-600 rounded-md p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Verify Email</h2>
            <p className="text-gray-400">We've sent a verification email to your address. Please click the link inside to verify your account.</p>
          </div>
        )}
      </div>
    </div>
  );
};