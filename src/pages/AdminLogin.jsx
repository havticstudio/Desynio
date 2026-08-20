import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@desynio.com');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const navigate = useNavigate();
  const { loginWithEmail, loginWithGoogle, demoLogin } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    const result = await loginWithEmail(email, password);
    setIsLoading(false);
    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setErrorMessage(result.error || 'Authentication failed. Please check your credentials.');
    }
  };

  const handleGoogleSSO = async () => {
    setIsLoading(true);
    setErrorMessage('');
    const result = await loginWithGoogle();
    setIsLoading(false);
    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setErrorMessage(result.error || 'Google SSO sign in failed.');
    }
  };

  const handleDemoQuickAccess = () => {
    demoLogin();
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-body-md text-on-surface antialiased overflow-hidden relative selection:bg-primary-container selection:text-on-primary-container">
      {/* Background Architectural Render */}
      <div
        className="absolute inset-0 z-0 pointer-events-none bg-cover bg-center"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCb5xAJFcG6nCb-FX5y-v2D6aozTzihRIZ9bzL3aWc2WWMkcICoJ9CBNN2k_snYcxf8fXvLiSJMEmvrfOZnEq1VXOvfifdM0XNCgbfS2aU1yNSpGXEhBjKwW_ebG5umr8LXvtHVWWmoo3Smy2fiDKTPT1tqzESFrNqyCq4VsJp5pkr76TVhWUcmoxh4zVZTKafp-nKHSj90TeEr-zvpQ_s0RIR_QatqvksXgQa2ZO6BHASmTop7_lxr')`,
        }}
      >
        <div className="absolute inset-0 bg-[#F4F1EA]/85 dark:bg-[#131d1f]/90 backdrop-blur-md" />
        <div className="absolute inset-0 bg-pattern opacity-60" />
      </div>

      {/* Top Bar with back to site */}
      <div className="relative z-20 p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <Link
          to="/"
          className="flex items-center gap-2 text-primary dark:text-[#8FAFA3] font-semibold text-sm hover:opacity-80 transition-opacity bg-white/70 dark:bg-black/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/40 shadow-sm"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>Return to Public Website</span>
        </Link>

        <button
          onClick={handleDemoQuickAccess}
          className="bg-[#8FAFA3] hover:bg-[#7b9f93] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-sm transition-all flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">bolt</span>
          <span>One-Click Demo Login</span>
        </button>
      </div>

      {/* Main Content Canvas */}
      <main className="flex-1 flex items-center justify-center relative z-10 p-4 md:p-6">
        <div className="w-full max-w-md">
          {/* Logo Section */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center justify-center gap-2 group">
              <span className="material-symbols-outlined text-[36px] text-primary dark:text-[#8FAFA3]">
                architecture
              </span>
              <h1 className="font-headline-lg text-3xl font-bold tracking-tight text-primary dark:text-[#8FAFA3]">
                DESYNIO
              </h1>
            </Link>
            <p className="font-body-md text-sm text-on-surface-variant dark:text-gray-400 mt-1">
              Project Portal Administration
            </p>
          </div>

          {/* Login Card */}
          <div className="glass-panel rounded-3xl p-8 organic-shadow relative overflow-hidden border border-white/60 dark:border-white/10 shadow-2xl">
            {/* Organic Inset Detail */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-12 -mt-12 pointer-events-none" />

            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-[#ffdad6] text-[#ba1a1a] text-xs font-medium flex items-center gap-2 animate-fade-in">
                <span className="material-symbols-outlined text-[18px]">error</span>
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5 relative z-10">
              {/* Email Input */}
              <div>
                <label className="block font-label-md text-xs font-semibold text-on-surface-variant dark:text-gray-300 mb-1.5" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-outline text-[20px]">mail</span>
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@desynio.com"
                    className="block w-full pl-10 pr-3.5 py-3 border border-outline-variant/40 rounded-xl bg-white/90 dark:bg-[#1a2628] text-on-surface dark:text-white placeholder-outline focus:outline-none focus:ring-2 focus:ring-[#8FAFA3] text-sm transition-all"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block font-label-md text-xs font-semibold text-on-surface-variant dark:text-gray-300 mb-1.5" htmlFor="password">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-outline text-[20px]">lock</span>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full pl-10 pr-3.5 py-3 border border-outline-variant/40 rounded-xl bg-white/90 dark:bg-[#1a2628] text-on-surface dark:text-white placeholder-outline focus:outline-none focus:ring-2 focus:ring-[#8FAFA3] text-sm transition-all"
                  />
                </div>
              </div>

              {/* Options (Remember me, Forgot Password) */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center cursor-pointer">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-primary focus:ring-primary border-outline-variant rounded bg-white cursor-pointer accent-[#2C402E]"
                  />
                  <span className="ml-2 text-on-surface-variant dark:text-gray-400">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-primary dark:text-[#8FAFA3] hover:underline font-medium"
                >
                  Forgot password?
                </button>
              </div>

              {/* Primary Action */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center items-center py-3.5 px-4 rounded-xl shadow-md font-label-md text-sm font-semibold text-white bg-[#2C402E] hover:bg-[#233525] focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200 active:scale-95 disabled:opacity-75"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                      <span>Authenticating with Firebase...</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <span>Sign In to Portal</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </span>
                  )}
                </button>
              </div>
            </form>

            {/* Divider */}
            <div className="mt-6 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant/30" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white/80 dark:bg-[#1a2628] backdrop-blur-sm text-outline dark:text-gray-400 font-label-sm rounded-full">
                  Or continue with
                </span>
              </div>
            </div>

            {/* Secondary Action (Google SSO) */}
            <div className="mt-4">
              <button
                type="button"
                onClick={handleGoogleSSO}
                className="w-full inline-flex justify-center items-center py-3 px-4 border border-outline-variant/40 rounded-xl bg-white/80 dark:bg-[#1a2628] hover:bg-white text-on-surface dark:text-white font-label-md text-sm font-medium transition-all shadow-sm active:scale-95"
              >
                <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                  <path d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z" fill="#EA4335" />
                  <path d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z" fill="#4285F4" />
                  <path d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z" fill="#FBBC05" />
                  <path d="M12.0004 24C15.2404 24 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.26537 14.29L1.27539 17.385C3.25539 21.31 7.3104 24 12.0004 24Z" fill="#34A853" />
                </svg>
                <span>Google Workspace</span>
              </button>
            </div>
          </div>

          {/* Security Note */}
          <div className="mt-6 text-center flex items-center justify-center gap-2 text-on-surface-variant/80 dark:text-gray-400 text-xs">
            <span className="material-symbols-outlined text-[16px] text-primary dark:text-[#8FAFA3]">shield</span>
            <span className="font-label-sm">Firebase Authenticated Portal</span>
          </div>
        </div>
      </main>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setForgotModalOpen(false)} />
          <div className="relative bg-white dark:bg-[#131d1f] rounded-3xl p-6 md:p-8 max-w-sm w-full z-10 shadow-2xl border border-white/20 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">key</span>
            </div>
            <h3 className="font-headline-md text-xl font-bold text-on-surface dark:text-white">Reset Credentials</h3>
            {resetSent ? (
              <p className="text-xs text-primary font-medium">Reset instructions sent to your recovery inbox!</p>
            ) : (
              <>
                <p className="text-xs text-on-surface-variant dark:text-gray-400">Enter your registered email to receive a password reset link.</p>
                <input
                  type="email"
                  defaultValue="admin@desynio.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant text-sm bg-surface-container-low"
                />
                <button
                  onClick={() => setResetSent(true)}
                  className="w-full bg-[#2C402E] text-white py-2.5 rounded-xl text-xs font-semibold shadow-md"
                >
                  Send Reset Link
                </button>
              </>
            )}
            <button onClick={() => { setForgotModalOpen(false); setResetSent(false); }} className="text-xs text-outline block mx-auto hover:underline">
              Back to Login
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
