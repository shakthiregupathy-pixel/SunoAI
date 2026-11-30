import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/lib/auth';
import { setStorageUser } from '@/lib/storage';
import { SignInPage } from '@/components/auth/SignInPage';
import { SignUpPage } from '@/components/auth/SignUpPage';
import { ForgotPasswordPage } from '@/components/auth/ForgotPasswordPage';
import { MyProfilePage } from '@/components/auth/MyProfilePage';
import { Navbar } from '@/components/Navbar';
import { Dashboard } from '@/components/Dashboard';
import { VoiceAssistant } from '@/components/VoiceAssistant';
import { ExploreSchemes } from '@/components/ExploreSchemes';
import { EligibilityChecker } from '@/components/EligibilityChecker';
import { ProfileSettings } from '@/components/ProfileSettings';
import { SavedSchemes } from '@/components/SavedSchemes';
import { Hero } from '@/components/sections/Hero';
import { Trust } from '@/components/sections/Trust';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Categories } from '@/components/sections/Categories';
import { Demo } from '@/components/sections/Demo';
import { Languages } from '@/components/sections/Languages';
import { Accessibility } from '@/components/sections/Accessibility';
import { FinalCta } from '@/components/sections/FinalCta';
import { Footer } from '@/components/sections/Footer';

// ---------- route guards ----------

function RequireAuth({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) {
    return (
      <div className="min-h-screen bg-midnight flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-accent-teal/30 border-t-accent-teal animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}

function RedirectIfAuthed({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-midnight flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-accent-teal/30 border-t-accent-teal animate-spin" />
      </div>
    );
  }
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
}

// ---------- pages ----------

function LandingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const goAuth = (screen: 'signin' | 'signup') => {
    navigate(user ? '/dashboard' : screen === 'signin' ? '/login' : '/signup');
  };
  return (
    <div className="relative bg-midnight text-ice-50 antialiased">
      <Navbar
        onGetStarted={() => goAuth('signup')}
        onSignIn={() => goAuth('signin')}
        onExplore={() => navigate('/explore-schemes')}
      />
      <main>
        <Hero onTalkToSuno={() => goAuth('signup')} onExplore={() => navigate('/explore-schemes')} />
        <Trust />
        <HowItWorks />
        <Categories onExplore={() => navigate('/explore-schemes')} />
        <Demo />
        <Languages />
        <Accessibility />
        <FinalCta onGetStarted={() => goAuth('signup')} />
      </main>
      <Footer />
    </div>
  );
}

function PublicExplorePage() {
  const navigate = useNavigate();
  return <ExploreSchemes onExit={() => navigate('/')} />;
}

function AuthedExplorePage() {
  const navigate = useNavigate();
  return <ExploreSchemes onExit={() => navigate('/dashboard')} />;
}

function AuthedAssistantPage() {
  const navigate = useNavigate();
  return <VoiceAssistant onExit={() => navigate('/dashboard')} />;
}

function AuthedEligibilityPage() {
  const navigate = useNavigate();
  return <EligibilityChecker onExit={() => navigate('/dashboard')} />;
}

function AuthedProfileSettingsPage() {
  const navigate = useNavigate();
  return <ProfileSettings onExit={() => navigate('/dashboard')} />;
}

function AuthedSavedPage() {
  const navigate = useNavigate();
  return <SavedSchemes onExit={() => navigate('/dashboard')} />;
}

function AuthedMyProfilePage() {
  const navigate = useNavigate();
  return <MyProfilePage onExit={() => navigate('/dashboard')} />;
}

function DashboardPage() {
  const navigate = useNavigate();
  return (
    <Dashboard
      onExit={() => navigate('/')}
      onOpenAssistant={() => navigate('/assistant')}
      onOpenExplore={() => navigate('/explore-schemes')}
      onOpenEligibility={() => navigate('/eligibility')}
      onOpenProfile={() => navigate('/settings')}
      onOpenSaved={() => navigate('/saved-schemes')}
      onOpenMyProfile={(edit) => navigate(edit ? '/profile?edit=1' : '/profile')}
    />
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

// ---------- app ----------

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/explore-schemes" element={<PublicExplorePage />} />
          <Route
            path="/login"
            element={
              <RedirectIfAuthed>
                <SignInPage
                  onSuccess={() => {}}
                  onSwitchToSignUp={() => {}}
                  onForgotPassword={() => {}}
                />
              </RedirectIfAuthed>
            }
          />
          <Route
            path="/signup"
            element={
              <RedirectIfAuthed>
                <SignUpPage
                  onSuccess={() => {}}
                  onSwitchToSignIn={() => {}}
                />
              </RedirectIfAuthed>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <RedirectIfAuthed>
                <ForgotPasswordPage onBackToSignIn={() => {}} />
              </RedirectIfAuthed>
            }
          />

          {/* private */}
          <Route path="/dashboard" element={<RequireAuth><DashboardPage /></RequireAuth>} />
          <Route path="/assistant" element={<RequireAuth><AuthedAssistantPage /></RequireAuth>} />
          <Route path="/eligibility" element={<RequireAuth><AuthedEligibilityPage /></RequireAuth>} />
          <Route path="/saved-schemes" element={<RequireAuth><AuthedSavedPage /></RequireAuth>} />
          <Route path="/history" element={<RequireAuth><AuthedSavedPage /></RequireAuth>} />
          <Route path="/profile" element={<RequireAuth><AuthedMyProfilePage /></RequireAuth>} />
          <Route path="/settings" element={<RequireAuth><AuthedProfileSettingsPage /></RequireAuth>} />

          {/* fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
