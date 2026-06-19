import { images } from '../constants/images';

const advantages = [
  {
    title: 'NATIONAL RECOGNITION',
    desc: 'Showcase your skills and earn official robotics credentials.',
    icon: (
      <path d="M6 9H4.5a2.5 2.5 0 010-5H6M18 9h1.5a2.5 2.5 0 000-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0012 0V2z" />
    ),
  },
  {
    title: 'FAIR JUDGING',
    desc: 'Transparent scoring system and expert-led evaluation.',
    icon: <path d="M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5" />,
  },
  {
    title: 'CAREER OPS',
    desc: 'Bridge the gap between talent and industry opportunities.',
    icon: (
      <>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      </>
    ),
  },
  {
    title: 'HIGH-ENERGY ECO',
    desc: 'Join a community of students, innovators and robotics enthusiasts.',
    icon: <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />,
  },
];

export function LeagueAdvantage() {
  return (
    <section id="ranks" className="bg-primary py-16 md:py-20">
      <div className="grid items-start gap-10 px-8 lg:grid-cols-2">
        <div>
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            WHY REGISTER?
          </span>
          <h2 className="mb-8 text-[clamp(22px,3vw,32px)] font-bold uppercase">THE LEAGUE ADVANTAGE</h2>

          <ul className="space-y-6">
            {advantages.map((item) => (
              <li key={item.title} className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#FF3B00" strokeWidth="1.5" className="h-6 w-6">
                    {item.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center lg:justify-end">
          <img
            src={images.leaderboard}
            alt="Leaderboard"
            className="h-auto w-full max-w-[360px] rounded-xl object-contain shadow-[0_0_24px_rgba(34,211,238,0.2)]"
          />
        </div>
      </div>
    </section>
  );
}
