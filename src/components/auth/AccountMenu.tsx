// Profile avatar + account dropdown menu for the dashboard top bar.

import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  UserRound, Settings, Bookmark, LogOut, ChevronDown, ShieldAlert,
} from 'lucide-react';
import { useAuth, initialsOf } from '@/lib/auth';

const EASE = [0.22, 1, 0.36, 1] as const;

interface AccountMenuProps {
  onOpenSaved: () => void;
}

export function AccountMenu({ onOpenSaved }: AccountMenuProps) {
  const { user, isDemoMode, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  if (!user) return null;

  const go = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  const items = [
    { icon: UserRound, label: 'My Profile', to: '/profile' },
    { icon: Settings, label: 'Edit Profile', to: '/profile?edit=1' },
    { icon: Bookmark, label: 'Saved Schemes', to: '/saved-schemes' },
  ];

  return (
    <div ref={rootRef} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2.5 group"
      >
        <span className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center text-[13px] font-semibold text-midnight-950 shadow-[0_0_18px_rgba(41,121,255,0.35)] group-hover:shadow-[0_0_26px_rgba(41,121,255,0.55)] transition-shadow">
          {initialsOf(user.fullName)}
        </span>
        <span className="hidden sm:block text-left leading-tight">
          <span className="block text-[12.5px] text-ice-50 font-medium max-w-[120px] truncate">
            {user.fullName || user.email}
          </span>
          <span className="block text-[10.5px] text-ice-300/50 max-w-[120px] truncate">{user.email}</span>
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-ice-300/50 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute right-0 top-[calc(100%+10px)] w-64 glass rounded-2xl p-2 shadow-[0_24px_60px_rgba(3,7,18,0.65)] z-50"
          >
            <div className="px-3 py-3 border-b border-ice-300/[0.08]">
              <p className="text-[13px] font-semibold text-ice-50 truncate">{user.fullName || 'Signed in'}</p>
              <p className="mt-0.5 text-[11.5px] text-ice-300/55 truncate">{user.email}</p>
            </div>

            <div className="py-1.5">
              {items.map((item) => (
                <Link
                  key={item.label}
                  role="menuitem"
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-ice-200/85 hover:text-ice-50 hover:bg-ice-300/[0.06] transition-colors text-left"
                >
                  <item.icon className="w-4 h-4 text-accent-teal shrink-0" />
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="pt-1.5 border-t border-ice-300/[0.08]">
              {isDemoMode && (
                <p className="px-3 pb-2 flex items-start gap-2 text-[10.5px] leading-relaxed text-amber-200/80">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  Local demo mode — data stays in this browser.
                </p>
              )}
              <button
                role="menuitem"
                onClick={() => { setOpen(false); signOut(); navigate('/'); }}
                className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-rose-200/90 hover:text-rose-100 hover:bg-rose-400/[0.08] transition-colors text-left"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                Sign Out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
