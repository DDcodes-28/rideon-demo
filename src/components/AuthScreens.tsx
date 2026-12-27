import React, {useState} from 'react';
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  ArrowLeft,
  Undo2,
  CheckCircle2,
} from 'lucide-react';
import {RideOnLogo} from './RideOnLogo';
import {
  CarImage,
  ForgotPasswordIllustration,
  ResetPasswordIllustration,
} from './Illustrations';
import {ASSETS} from '../data/seedData';
import {Screen, UserProfile} from '../types';

interface LoginScreenProps {
  onNavigate: (screen: Screen) => void;
  onLogin: (email: string, password: string) => Promise<void>;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onNavigate,
  onLogin,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onLogin(trimmedEmail, password);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to log in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left Form Panel */}
      <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-10">
        <div className="w-full max-w-[420px] mx-auto">
          <div className="mb-8">
            <RideOnLogo onClick={() => onNavigate('landing')} size="lg" />
          </div>

          <h1 className="font-[Outfit] text-4xl font-extrabold text-[#0A0E17] tracking-tight">
            Welcome Back!
          </h1>
          <p className="mt-2.5 text-base text-[#4B5E7B] ml-1">
            Login to continue your journey.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="block text-[15px] font-medium text-[#0A0E17] mb-2"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                className="w-full h-[52px] px-4 rounded-2xl rideon-input-blue text-[#0C2142] placeholder:text-[#5B78A8] text-[15px]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-[15px] font-medium text-[#0A0E17] mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full h-[52px] pl-4 pr-12 rounded-2xl rideon-input-blue text-[#0C2142] placeholder:text-[#5B78A8] text-[15px]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 text-[#1A2942] hover:text-[#1449A8] rounded-lg transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <Eye className="w-5 h-5" />
                  ) : (
                    <EyeOff className="w-5 h-5" />
                  )}
                </button>
              </div>

              <div className="mt-2.5 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('forgot-password')}
                  className="text-sm font-semibold text-[#0B5BFF] hover:text-[#0A41C2] transition-colors"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm font-medium text-[#B42318] bg-[#FEECEE] border border-[#FBC7CC] rounded-xl px-4 py-2.5"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-[58px] rounded-full bg-[#3A47F5] hover:bg-[#2B37D9] text-white text-xl font-bold shadow-md shadow-[#3A47F5]/25 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
            >
              {submitting ? 'Logging in...' : 'Login'}
            </button>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex-1 h-px bg-[#9FB0C8]" />
              <span className="text-sm text-[#32435D]">or</span>
              <div className="flex-1 h-px bg-[#9FB0C8]" />
            </div>

            <p className="text-center text-[15px] text-[#0A0E17]">
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => onNavigate('signup')}
                className="font-semibold text-[#2E3AF0] hover:underline"
              >
                Sign Up
              </button>
            </p>
          </form>
        </div>
      </div>

      {/* Right Full-Height Automotive Photo */}
      <div className="hidden lg:block relative overflow-hidden bg-[#0E2B5C]">
        <CarImage
          src={ASSETS.loginBmwHighway}
          alt="Royal blue luxury sedan driving on city highway"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

interface SignupScreenProps {
  onNavigate: (screen: Screen) => void;
  onSignup: (profile: Pick<UserProfile, 'fullName' | 'email'> & {password: string}) => Promise<void>;
}

export const SignupScreen: React.FC<SignupScreenProps> = ({
  onNavigate,
  onSignup,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onSignup({fullName: name.trim(), email: email.trim(), password});
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to create your account. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white overflow-x-hidden">
      {/* Left Form Panel */}
      <div className="w-full lg:w-[54%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-10 relative z-10 bg-white">
        <div className="w-full max-w-[440px] mx-auto">
          <div className="mb-5">
            <RideOnLogo onClick={() => onNavigate('landing')} size="md" />
          </div>

          <h1 className="font-[Outfit] text-[clamp(2.25rem,3.6vw,3.15rem)] font-extrabold italic text-[#0B177F] leading-tight">
            Create Account
          </h1>
          <p className="mt-1.5 text-[16px] text-[#455A79]">
            Join <span className="text-[#253CF0] font-semibold">RIDEON</span> and Start
            Your Journey Today.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            <div className="relative">
              <User className="w-5 h-5 text-[#667D9E] absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your Name"
                aria-label="Full Name"
                autoComplete="name"
                className="w-full h-[52px] pl-13 pr-5 rounded-full rideon-input-soft text-[#0C2142] placeholder:text-[#5B7090] text-[15px]"
              />
            </div>

            <div className="relative">
              <Mail className="w-5 h-5 text-[#4E6485] absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email Address"
                aria-label="Email Address"
                autoComplete="email"
                className="w-full h-[52px] pl-13 pr-5 rounded-full rideon-input-soft text-[#0C2142] placeholder:text-[#5B7090] text-[15px]"
              />
            </div>

            <div className="relative">
              <Lock className="w-5 h-5 text-[#5D7394] absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                aria-label="Password"
                autoComplete="new-password"
                className="w-full h-[52px] pl-13 pr-12 rounded-full rideon-input-soft text-[#0C2142] placeholder:text-[#5B7090] text-[15px]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-[#334663] hover:text-[#1449A8]"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <Eye className="w-5 h-5" />
                ) : (
                  <EyeOff className="w-5 h-5" />
                )}
              </button>
            </div>

            <div className="relative">
              <Lock className="w-5 h-5 text-[#5D7394] absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                aria-label="Confirm Password"
                autoComplete="new-password"
                className="w-full h-[52px] pl-13 pr-5 rounded-full rideon-input-soft text-[#0C2142] placeholder:text-[#5B7090] text-[15px]"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm font-medium text-[#B42318] bg-[#FEECEE] border border-[#FBC7CC] rounded-xl px-4 py-2.5"
              >
                {error}
              </p>
            )}

            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                disabled={submitting}
                className="w-full max-w-[300px] h-[52px] rounded-full bg-[#243AE6] hover:bg-[#1A2CC7] text-white text-lg font-bold shadow-md shadow-[#243AE6]/25 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
              >
                {submitting ? 'Creating account...' : 'Sign Up'}
              </button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex-1 h-px bg-[#98A8BF]" />
              <span className="text-sm text-[#455A79]">or</span>
              <div className="flex-1 h-px bg-[#98A8BF]" />
            </div>

            <p className="text-center text-[15px] text-[#455A79]">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="font-bold text-[#0066FF] hover:underline"
              >
                Login
              </button>
            </p>
          </form>
        </div>
      </div>

      {/* Right Illustrated Night Sports Car Panel with Curved Royal Blue Wave */}
      <div className="hidden lg:block lg:w-[46%] relative overflow-hidden bg-[#0A1426]">
        <CarImage
          src={ASSETS.signupSportsNight}
          alt="Sports coupe parked beside a modern glass villa at night"
          className="w-full h-full object-cover object-center"
        />
        {/* Curved white + royal blue wave divider on left edge */}
        <svg
          viewBox="0 0 120 900"
          preserveAspectRatio="none"
          className="absolute left-0 top-0 h-full w-24 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0 0H108C20 180 18 680 100 900H0V0Z"
            fill="#1D5EFF"
          />
          <path
            d="M0 0H66C8 190 6 690 64 900H0V0Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </div>
  );
};

interface ForgotPasswordScreenProps {
  onNavigate: (screen: Screen) => void;
  onRequestReset: (email: string) => void;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onNavigate,
  onRequestReset,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onRequestReset(email.trim());
  };

  return (
    <div className="min-h-screen w-full bg-[#C4DFFB] flex items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-[1040px] bg-white rounded-sm shadow-xl shadow-[#0C2142]/8 px-6 sm:px-12 lg:px-16 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Illustration */}
        <div className="flex items-center justify-center order-2 md:order-1">
          <ForgotPasswordIllustration />
        </div>

        {/* Right Form */}
        <div className="max-w-[380px] mx-auto md:mx-0 w-full order-1 md:order-2">
          <h1 className="font-[Outfit] text-[clamp(2.2rem,3.6vw,3.1rem)] font-extrabold text-[#0B177F] leading-[1.08]">
            Forgot Your
            <br />
            Password?
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-[15px] font-medium text-[#0A0E17] mb-2"
              >
                Email Address
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email Address"
                className="w-full h-[54px] px-4 rounded-xl bg-[#F0F5FD] border border-[#5B94E8] text-[#0C2142] placeholder:text-[#5B6F8E] text-[15px] focus:outline-none focus:border-[#005AE0] focus:ring-2 focus:ring-[#005AE0]/20"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-[#B42318]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full h-[46px] rounded-lg bg-[#005BE6] hover:bg-[#0049BC] text-white text-[15px] font-bold shadow-sm transition-colors"
            >
              Reset Password
            </button>

            <div className="flex items-center justify-center gap-6 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('signup')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0C2142] hover:text-[#005BE6] transition-colors"
              >
                <Undo2 className="w-4 h-4" />
                <span>Back to Sign Up</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="text-sm font-medium text-[#4B5E7B] hover:text-[#005BE6] transition-colors"
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

interface ResetPasswordScreenProps {
  onNavigate: (screen: Screen) => void;
  onResetComplete: () => void;
}

export const ResetPasswordScreen: React.FC<ResetPasswordScreenProps> = ({
  onNavigate,
  onResetComplete,
}) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setDone(true);
    setTimeout(() => {
      onResetComplete();
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full bg-[#005B8A] flex items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-[1040px] bg-white rounded-sm shadow-2xl px-6 sm:px-12 lg:px-16 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Form */}
        <div className="max-w-[380px] mx-auto md:mx-0 w-full">
          <h1 className="font-[Barlow_Condensed] text-[clamp(2.8rem,4.5vw,3.9rem)] font-bold text-[#143778] leading-[0.98] tracking-tight">
            Reset
            <br />
            Your
            <br />
            Password
          </h1>
          <div className="w-full h-[2px] bg-[#143778] mt-5 mb-7" />

          {done ? (
            <div className="rounded-xl bg-[#ECFDF3] border border-[#ABEFC6] p-5 flex items-center gap-3 text-[#067647]">
              <CheckCircle2 className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-semibold text-[15px]">Password updated</p>
                <p className="text-sm">Redirecting you to login...</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="new-password"
                  className="block text-[15px] font-medium text-[#0A0E17] mb-1.5"
                >
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="new-password"
                    type={showNew ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full h-[46px] pl-4 pr-11 rounded-md bg-white border border-[#5B6CE0] text-[#0C2142] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#2F7394]/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#0A0E17] hover:text-[#1449A8]"
                    aria-label={showNew ? 'Hide password' : 'Show password'}
                  >
                    {showNew ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="confirm-new-password"
                  className="block text-[15px] font-medium text-[#0A0E17] mb-1.5"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirm-new-password"
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full h-[46px] pl-4 pr-11 rounded-md bg-white border border-[#5B6CE0] text-[#0C2142] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#2F7394]/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#0A0E17] hover:text-[#1449A8]"
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                  >
                    {showConfirm ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#B42318]">
                  {error}
                </p>
              )}

              <div className="pt-1 flex flex-col items-start gap-3">
                <button
                  type="submit"
                  className="px-10 h-[44px] rounded-xl bg-[#2E7496] hover:bg-[#235D7A] text-white text-[15px] font-bold transition-colors"
                >
                  Reset Password
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="text-sm font-medium text-[#143778] hover:underline"
                >
                  Back to Login
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Illustration */}
        <div className="flex items-center justify-center">
          <ResetPasswordIllustration />
        </div>
      </div>
    </div>
  );
};

interface AdminLoginScreenProps {
  onNavigate: (screen: Screen) => void;
  onAdminLogin: (username: string, password: string) => Promise<void>;
}

export const AdminLoginScreen: React.FC<AdminLoginScreenProps> = ({
  onNavigate,
  onAdminLogin,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Enter your admin username and password.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onAdminLogin(username.trim(), password);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to log in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left Admin Login Form */}
      <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-10">
        <div className="w-full max-w-[420px] mx-auto">
          <div className="mb-8">
            <RideOnLogo onClick={() => onNavigate('landing')} size="md" />
          </div>

          <h1 className="font-[Outfit] text-4xl font-extrabold text-[#0C2142] tracking-tight">
            Admin Login
          </h1>
          <p className="mt-2 text-[15px] text-[#526582]">
            Sign in to the RIDEON admin workspace.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label
                htmlFor="admin-username"
                className="block text-sm font-semibold text-[#0C2142] mb-2"
              >
                Admin Username
              </label>
              <input
                id="admin-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your admin username"
                autoComplete="username"
                className="w-full h-[48px] px-4 rounded-xl bg-[#EEF4FC] border border-[#B2C9EE] text-[#0C2142] placeholder:text-[#667D9E] text-[15px] focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-[#0C2142] mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full h-[48px] pl-4 pr-11 rounded-xl bg-[#EEF4FC] border border-[#B2C9EE] text-[#0C2142] placeholder:text-[#667D9E] text-[15px] focus:outline-none focus:border-[#1449A8] focus:ring-2 focus:ring-[#1449A8]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#445B7C] hover:text-[#1449A8]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0C2142] select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-[#8EA3C3] text-[#1449A8] accent-[#1449A8]"
              />
              <span>Remember Me</span>
            </label>

            {error && (
              <p
                role="alert"
                className="text-sm font-medium text-[#B42318] bg-[#FEECEE] border border-[#FBC7CC] rounded-xl px-4 py-2.5"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-[50px] rounded-full bg-[#1248A8] hover:bg-[#0E3A8A] text-white text-[16px] font-bold shadow-md shadow-[#1248A8]/20 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
            >
              {submitting ? 'Logging in...' : 'Login'}
            </button>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('landing')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1248A8] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right Full-Height Automotive Photo */}
      <div className="hidden lg:block relative overflow-hidden bg-[#0E2B5C]">
        <CarImage
          src={ASSETS.loginBmwHighway}
          alt="Royal blue luxury sedan driving on city highway"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
};
