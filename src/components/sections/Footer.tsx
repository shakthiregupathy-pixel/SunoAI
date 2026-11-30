import { AudioLines, Mail, Phone, MapPin } from 'lucide-react';

const COLUMNS = [
  {
    title: 'About SUNO AI',
    links: ['Our mission', 'How it works', 'Accessibility', 'Languages we support', 'Press'],
  },
  {
    title: 'Explore Schemes',
    links: ['Education', 'Healthcare', 'Agriculture', 'Pension', 'Housing', 'Financial Assistance'],
  },
  {
    title: 'Accessibility',
    links: ['Voice-first design', 'Low-literacy support', 'Elderly friendly', 'Multilingual access'],
  },
  {
    title: 'Privacy & Help',
    links: ['Privacy policy', 'Data security', 'Terms of use', 'Help center', 'Contact us'],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-ice-300/[0.07] pt-16 pb-10 overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[80vw] max-w-3xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.08),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-10 lg:gap-8">
          {/* brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center">
                <AudioLines className="w-4.5 h-4.5 text-midnight-950" />
              </div>
              <span className="font-display text-xl tracking-wide text-ice-50">SUNO <span className="text-accent-teal">AI</span></span>
            </div>
            <p className="mt-4 text-[13px] text-ice-300/55 font-light leading-relaxed max-w-xs">
              A voice-first AI service navigator that helps every citizen discover and access the benefits they deserve.
            </p>
            <div className="mt-5 space-y-2">
              <a href="mailto:hello@suno.ai" className="flex items-center gap-2.5 text-[12.5px] text-ice-300/60 hover:text-accent-teal transition-colors">
                <Mail className="w-3.5 h-3.5" /> hello@suno.ai
              </a>
              <a href="tel:+918001234567" className="flex items-center gap-2.5 text-[12.5px] text-ice-300/60 hover:text-accent-teal transition-colors">
                <Phone className="w-3.5 h-3.5" /> 1800 123 4567
              </a>
              <p className="flex items-center gap-2.5 text-[12.5px] text-ice-300/60">
                <MapPin className="w-3.5 h-3.5" /> Available across India
              </p>
            </div>
          </div>

          {/* link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[12px] uppercase tracking-wider2 text-ice-100/80 font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#schemes" className="text-[12.5px] text-ice-300/50 hover:text-accent-teal transition-colors duration-300">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-7 border-t border-ice-300/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11.5px] text-ice-300/40">© 2026 SUNO AI · Access made conversational</p>
          <div className="flex items-center gap-5 text-[11.5px] text-ice-300/40">
            <a href="#accessibility" className="hover:text-accent-teal transition-colors">Accessibility</a>
            <a href="#schemes" className="hover:text-accent-teal transition-colors">Privacy</a>
            <a href="#schemes" className="hover:text-accent-teal transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
