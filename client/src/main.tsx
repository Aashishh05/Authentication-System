import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, useEffect, useState } from 'react';

// Global styles
import '@/index.css';
import '@/styles/auth.css';

import { Dashboard } from '@/pages/Dashboard';
import { AdminPanel } from '@/pages/AdminPanel';
import { Login } from '@/pages/auth/Login';
import { Register } from '@/pages/auth/Register';
import { ForgotPassword } from '@/pages/auth/ForgotPassword';
import { ResetPassword } from '@/pages/auth/ResetPassword';
import { VerifyEmail } from '@/pages/auth/VerifyEmail';
import { Unauthorized } from '@/pages/Unauthorized';
import { Forbidden } from '@/pages/Forbidden';
import { RoleRoute } from '@/components/routing/RoleRoute';
import { GuestRoute } from '@/components/routing/GuestRoute';
import { ProtectedRoute } from '@/components/routing/ProtectedRoute';
import { useAuth } from '@/hooks/useAuth';
import { SessionExpiredDialog } from '@/components/auth/SessionExpiredDialog';
import { ToastProvider } from '@/components/auth/ToastProvider';
import { MarketingLayout } from '@/components/site/MarketingLayout';

const Home = lazy(() => import('@/pages/site/Home'));
const Platform = lazy(() => import('@/pages/site/Platform'));
const Agents = lazy(() => import('@/pages/site/Agents'));
const Integrations = lazy(() => import('@/pages/site/Integrations'));
const Solutions = lazy(() => import('@/pages/site/Solutions'));
const Pricing = lazy(() => import('@/pages/site/Pricing'));
const About = lazy(() => import('@/pages/site/About'));
const Contact = lazy(() => import('@/pages/site/Contact'));
const NotFound = lazy(() => import('@/pages/site/NotFound'));

export const AppContent = () => {
  const [sessionExpiredOpen, setSessionExpiredOpen] = useState(false);
  const { logout } = useAuth();

  useEffect(() => {
    const onExpired = () => {
      // clear local auth state but keep user on page until they confirm
      logout();
      setSessionExpiredOpen(true);
    };
    window.addEventListener('auth:session-expired', onExpired as EventListener);
    return () => window.removeEventListener('auth:session-expired', onExpired as EventListener);
  }, [logout]);

  return (
    <Router>
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
        <Route path="/reset-password/:token" element={<GuestRoute><ResetPassword /></GuestRoute>} />
        <Route path="/verify-email/:token" element={<VerifyEmail />} />

        <Route path="/dashboard" element={<RoleRoute allowedRoles={['user', 'moderator', 'admin']}><Dashboard /></RoleRoute>} />
        <Route path="/admin" element={<RoleRoute allowedRoles={['admin']}><AdminPanel /></RoleRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        <Route path="/forbidden" element={<Forbidden />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SessionExpiredDialog open={sessionExpiredOpen} onClose={() => setSessionExpiredOpen(false)} />
    </Router>
  );
};

export const SessionChecker = ({ children }: { children: React.ReactNode }) => {
  const { restoreSession, isLoading } = useAuth();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const run = async () => {
      await restoreSession();
      setReady(true);
    };
    run();
  }, [restoreSession]);

  if (!ready || isLoading) {
    return (
      <div className="auth-root" aria-busy="true" aria-label="Loading">
        <div className="auth-bg" aria-hidden="true" />
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-2)', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase' }}>
            <span className="auth-spinner light" />
            <span>Loading</span>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export const App = () => {
  return (
    <ToastProvider>
      <SessionChecker>
        <AppContent />
      </SessionChecker>
    </ToastProvider>
  );
};

const domRoot = document.getElementById('root');
if (domRoot) {
  createRoot(domRoot).render(
    <Provider store={store}>
      <App />
    </Provider>
  );
}
