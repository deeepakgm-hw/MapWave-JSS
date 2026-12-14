import React, { useState } from 'react';

/**
 * MapWave Split-Screen Campus Login Page
 * Matches the modern split-screen design with a diagonal campus photo hero on desktop
 * and a clean, thumb-friendly stacked layout on mobile.
 */
export function LoginPage({
  onLoginSuccess,
  onGoogleLogin,
  onScanIdDirect,
  onBackToLanding,
  onSkip,
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    const finalUsername = username.trim() || 'student@jssateb.ac.in';
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess?.({ username: finalUsername });
    }, 600);
  };

  const handleGoogleClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onGoogleLogin?.();
    }, 500);
  };

  return (
    <div className="relative w-full min-h-[100dvh] lg:h-[100dvh] bg-[#f4f7fb] flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden select-none font-sans">
      {/* ============================================================
          LEFT PANEL: JSSATE Campus Hero with Diagonal Cut (Desktop)
          & Compact Top Banner (Mobile)
         ============================================================ */}
      <div className="relative w-full lg:w-[56%] min-h-[250px] sm:min-h-[300px] lg:min-h-full shrink-0 flex flex-col justify-between overflow-hidden lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
        {/* Campus Photo Background */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: `url('/images/jssate_main_building.jpg')`,
          }}
        />

        {/* Atmospheric Scrim for Crisp White Text Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.25) 40%, rgba(15, 23, 42, 0.85) 100%)',
          }}
        />

        {/* Top Bar inside Hero: Back Pill + Mobile Explore as Guest */}
        <div className="relative z-20 flex items-center justify-between p-4 sm:p-6">
          <button
            type="button"
            onClick={onBackToLanding}
            title="Return to Introduction"
            className="flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-black/40 hover:bg-black/55 backdrop-blur-md border border-white/25 text-white text-xs font-semibold cursor-pointer transition-all active:scale-95 shadow-lg"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back</span>
          </button>

          {/* Mobile-only Guest Button */}
          {onSkip && (
            <button
              type="button"
              onClick={onSkip}
              className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full bg-white/90 hover:bg-white text-slate-800 text-xs font-semibold shadow-lg cursor-pointer transition-all active:scale-95"
            >
              <span>Explore as Guest →</span>
            </button>
          )}
        </div>

        {/* Bottom-Left Hero Branding & Value Proposition */}
        <div className="relative z-20 px-5 pb-10 pt-4 sm:px-8 lg:px-12 lg:pb-12 lg:pr-24 max-w-xl">
          {/* Brand Row */}
          <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-600/30">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.3}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
            </div>
            <div className="flex items-center gap-1.5 text-base sm:text-lg tracking-tight">
              <span className="font-bold text-white">MapWave</span>
              <span className="text-white/50 font-light">/</span>
              <span className="font-semibold text-white/90">JSSATE</span>
            </div>
          </div>

          {/* Main Headline */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15] drop-shadow-md">
            Your campus.
            <br />
            One <span className="text-blue-400">connected map.</span>
          </h2>

          {/* Subtitle */}
          <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-white/85 leading-relaxed max-w-md">
            Navigate JSSATE with an interactive campus map — find classrooms, labs, libraries, offices and more, instantly.
          </p>

          {/* Feature Strip (Desktop & Tablet) */}
          <div className="hidden sm:flex items-center gap-5 pt-4 mt-5 border-t border-white/20 text-xs font-medium text-white/90">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Find Places</span>
            </div>
            <div className="h-4 w-px bg-white/25" />
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span>Explore Facilities</span>
            </div>
            <div className="h-4 w-px bg-white/25" />
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              <span>Get Directions</span>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          RIGHT PANEL: Clean White Elevated Login Card
         ============================================================ */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-4 pb-8 pt-2 sm:p-8 lg:p-10 bg-[#f4f7fb]">
        {/* Desktop Top-Right Explore as Guest Pill */}
        {onSkip && (
          <div className="hidden lg:flex absolute top-6 right-6 z-20">
            <button
              type="button"
              onClick={onSkip}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 text-xs font-semibold shadow-sm cursor-pointer transition-all active:scale-95"
            >
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 2a10 10 0 100 20 10 10 0 000-20zm3.5 6.5l-2 5-5 2 2-5 5-2z" />
              </svg>
              <span>Explore as Guest →</span>
            </button>
          </div>
        )}

        {/* White Login Card */}
        <div className="relative z-20 w-full max-w-[420px] bg-white rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(15,23,42,0.08)] border border-slate-100 -mt-6 lg:mt-0 animate-in fade-in zoom-in-95 duration-300">
          {/* Card Brand Header */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-sm shadow-blue-600/25">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.3}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
            </div>
            <div className="flex items-center gap-1 text-sm font-bold tracking-tight">
              <span className="text-slate-900">MapWave</span>
              <span className="text-slate-300 font-normal">/</span>
              <span className="text-blue-600">JSSATE</span>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Login
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Welcome back, please login to your campus account.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            {/* User Name or USN */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700" htmlFor="username">
                User Name or USN
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter USN or email (e.g. 1JS24IS...)"
                  className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-slate-50/80 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15 text-slate-900 placeholder-slate-400 text-base sm:text-sm outline-none transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700" htmlFor="password">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => alert('Password reset link sent to your college registered email!')}
                  className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full h-11 pl-10 pr-11 rounded-xl bg-slate-50/80 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15 text-slate-900 placeholder-slate-400 text-base sm:text-sm outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer p-1"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 py-0.5">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded accent-blue-600 border-slate-300 cursor-pointer"
              />
              <label htmlFor="remember" className="text-xs font-medium text-slate-700 cursor-pointer select-none">
                Remember me
              </label>
            </div>

            {/* Primary Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              aria-label="Login"
              className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.985] text-white font-semibold text-sm shadow-md shadow-blue-600/25 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  <span>Login</span>
                </>
              )}
            </button>

            {/* Scan Physical ID Card with Camera Button */}
            {onScanIdDirect && (
              <button
                type="button"
                onClick={onScanIdDirect}
                className="w-full h-11 rounded-xl bg-white hover:bg-blue-50/70 active:scale-[0.985] border border-blue-600/40 text-blue-600 font-semibold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Scan Physical ID Card with Camera</span>
              </button>
            )}
          </form>

          {/* OR Divider */}
          <div className="relative my-5 flex items-center justify-center">
            <div className="w-full border-t border-slate-200" />
            <span className="absolute px-3 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-widest uppercase">
              OR
            </span>
          </div>

          {/* Sign in with Google */}
          <button
            type="button"
            onClick={handleGoogleClick}
            disabled={isLoading}
            className="w-full h-11 rounded-xl bg-white hover:bg-slate-50 active:scale-[0.985] border border-slate-200 text-slate-800 font-semibold text-sm shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2.5"
          >
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.04h3.86c2.26-2.09 3.68-5.17 3.68-9.14z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3.04c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.28v3.13C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.27 14.25c-.25-.72-.38-1.49-.38-2.25s.13-1.53.38-2.25V6.62H1.28C.46 8.24 0 10.06 0 12s.46 3.76 1.28 5.38l3.99-3.13z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.28 6.62l3.99 3.13c.95-2.85 3.6-4.96 6.73-4.96z"
              />
            </svg>
            <span>Sign in with Google</span>
          </button>

          {/* Signup Footer */}
          <div className="mt-5 text-center text-xs text-slate-500">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() => onLoginSuccess?.({ username: 'new_student@jssateb.ac.in' })}
              className="font-bold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
            >
              Signup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
