import { images } from '../constants/images';

const categories = [
  {
    title: 'MINI MAKERS',
    desc: 'Where Creativity Meets Logic.',
    icon: images.categories.miniMakers,
    highlighted: true,
  },
  {
    title: 'JUNIOR INNOVATORS',
    desc: 'Engineering & Strategy Fundamentals.',
    icon: images.categories.juniorInnovators,
    highlighted: false,
  },
  {
    title: 'YOUNG ENGINEERS',
    desc: 'Advanced Wireless & Autonomous Control.',
    icon: images.categories.youngEngineers,
    highlighted: false,
  },
  {
    title: 'ROBO MINDS',
    desc: 'Elite Professional Sports & Robotics.',
    icon: images.categories.roboMinds,
    highlighted: false,
  },
];

export function Categories() {
  return (
    <section id="categories" className="w-full bg-primary py-16 md:py-20">
      <div className="px-6 lg:px-12">
        <h2 className="font-display mb-8 text-[clamp(22px,3vw,32px)] font-bold uppercase tracking-wide text-white">
          CATEGORIES
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className={[
                'flex flex-col rounded-lg border bg-card p-5',
                cat.highlighted ? 'border-highlight' : 'border-border',
              ].join(' ')}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center">
                <img src={cat.icon} alt="" className="h-12 w-12 object-contain" />
              </div>
              <h3 className="mb-2 text-sm font-bold uppercase">{cat.title}</h3>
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
