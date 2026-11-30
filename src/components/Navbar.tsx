import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AudioLines, Menu, X } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { cn } from '@/lib/utils';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#trust' },
  { label: 'Features', href: '#categories' },
  { label: 'How It Works', href: '#how' },
  { label: 'Explore Schemes', to: '/explore-schemes' as const },
];

export function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            'mt-4 flex items-center justify-between rounded-full px-4 sm:px-5 py-2.5 transition-all duration-500',
            scrolled ? 'glass shadow-[0_10px_40px_rgba(3,7,18,0.45)]' : 'bg-transparent'
          )}
        >
          {/* logo */}
          <a href="#home" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shadow-[0_0_22px_rgba(41,121,255,0.4)]">
              <AudioLines className="w-4.5 h-4.5 text-midnight-950" strokeWidth={2} />
            </div>
            <span className="font-display text-lg tracking-wide text-ice-50">
              SUNO <span className="text-accent-teal">AI</span>
            </span>
          </a>

          {/* desktop links */}
          <nav className="hidden md:flex items-center gap-7 text-[13.5px] text-ice-300/70">
            {LINKS.map((l) =>
              'to' in l ? (
                <Link key={l.label} to={l.to} className="hover:text-ice-50 transition-colors duration-300">
                  {l.label}
                </Link>
              ) : (
                <a key={l.label} href={l.href} className="hover:text-ice-50 transition-colors duration-300">
                  {l.label}
                </a>
              ),
            )}
          </nav>

          {/* actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="rounded-full bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 text-[13px] font-semibold px-5 py-2.5 shadow-[0_0_24px_rgba(41,121,255,0.3)] hover:shadow-[0_0_34px_rgba(41,121,255,0.5)] transition-shadow duration-300"
              >
                Go to Dashboard
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[13.5px] text-ice-300/80 hover:text-ice-50 transition-colors px-3 py-2"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="rounded-full bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 text-[13px] font-semibold px-5 py-2.5 shadow-[0_0_24px_rgba(41,121,255,0.3)] hover:shadow-[0_0_34px_rgba(41,121,255,0.5)] transition-shadow duration-300"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-10 h-10 rounded-full glass flex items-center justify-center text-ice-100"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden"
            >
              <div className="glass rounded-3xl mt-3 p-5 flex flex-col gap-1">
                {LINKS.map((l) =>
                  'to' in l ? (
                    <Link
                      key={l.label}
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-left text-[15px] text-ice-200/90 hover:bg-ice-300/[0.06] transition-colors"
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      key={l.label}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-left text-[15px] text-ice-200/90 hover:bg-ice-300/[0.06] transition-colors"
                    >
                      {l.label}
                    </a>
                  ),
                )}
                <div className="h-px bg-ice-300/10 my-2" />
                {user ? (
                  <button
                    onClick={() => { setOpen(false); navigate('/dashboard'); }}
                    className="rounded-xl px-4 py-3 text-center text-[15px] font-semibold text-midnight-950 bg-gradient-to-r from-accent-blue to-accent-teal mt-1"
                  >
                    Go to Dashboard
                  </button>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-left text-[15px] text-ice-200/90 hover:bg-ice-300/[0.06] transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-center text-[15px] font-semibold text-midnight-950 bg-gradient-to-r from-accent-blue to-accent-teal mt-1"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
