const categories = [
  {
    title: 'MINI MAKERS',
    desc: 'Where Creativity Meets Technology',
    icon: <span className="text-xl font-extrabold text-highlight">M</span>,
    iconClass: 'bg-highlight/10 ring-1 ring-highlight/30',
  },
  {
    title: 'JUNIOR INNOVATORS',
    desc: 'Engineering & Programming for Ages [x]',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="1.5" className="h-6 w-6">
        <path d="M9 18h6M10 22h4M12 2a7 7 0 017 7c0 2.38-1.19 4.47-3 5.74V17H8v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 017-7z" />
      </svg>
    ),
    iconClass: 'bg-highlight/10 ring-1 ring-highlight/30',
  },
  {
    title: 'YOUNG ENGINEERS',
    desc: 'Advanced Wireless & Autonomous Careers',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="1.5" className="h-6 w-6">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
      </svg>
    ),
    iconClass: 'bg-highlight/10 ring-1 ring-highlight/30',
  },
  {
    title: 'ROBO MINDS',
    desc: 'Elite Professional Robots & Robotics',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="1.5" className="h-6 w-6">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 9h6v6H9zM12 8V4M12 20v-4M8 12H4M20 12h-4" />
      </svg>
    ),
    iconClass: 'bg-highlight/10 ring-1 ring-highlight/30',
  },
];

export function Categories() {
  return (
    <section id="categories" className="bg-primary py-16 md:py-20">
      <div className="px-8">
        <h2 className="mb-8 text-[clamp(22px,3vw,32px)] font-bold uppercase text-highlight">CATEGORIES</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="flex flex-col rounded-lg border border-border bg-card p-5"
            >
              <div
                className={`mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-full ${cat.iconClass}`}
              >
                {cat.icon}
              </div>
              <h3 className="mb-2 text-sm font-bold">{cat.title}</h3>
              <p className="mb-4 flex-1 text-xs leading-relaxed text-secondary">{cat.desc}</p>
              <a href="#categories" className="text-xs font-semibold text-accent hover:opacity-80">
                LEARN MORE &gt;
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
