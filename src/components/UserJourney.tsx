import { images } from '../constants/images';

const steps = [
  {
    step: 'STEP 1',
    title: 'BUILD YOUR TEAM',
    icon: images.journey.tools,
    alt: 'Build your team',
  },
  {
    step: 'STEP 2',
    title: 'COMPETE ACROSS INDIA',
    icon: images.journey.palace,
    alt: 'Compete across India',
  },
  {
    step: 'STEP 3',
    title: 'EARN NATIONAL RANKING & VALUE',
    icon: images.journey.ranking,
    alt: 'Earn national ranking and value',
  },
  {
    step: 'STEP 4',
    title: 'JOIN THE LEAGUE',
    icon: images.journey.community,
    alt: 'Join the league',
  },
];

export function UserJourney() {
  return (
    <section id="programs" className="w-full bg-primary py-16 md:py-20">
      <div className="w-full px-6 md:px-10 lg:px-12">
        <div className="mb-12 text-center">
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            USER JOURNEY
          </span>
          <h2 className="mb-2 text-[clamp(22px,3vw,34px)] font-bold uppercase">YOUR PATH TO THE LEAGUE</h2>
          <p className="text-xs text-secondary">
            Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-5xl">
          <div
            className="absolute left-[12%] right-[12%] top-9 hidden h-px bg-[#3b82f6]/70 md:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0">
            {steps.map((item) => (
              <div key={item.step} className="flex flex-col items-center text-center">
                <div className="relative z-10 mb-3 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#0a0a12] shadow-[0_0_20px_rgba(59,130,246,0.55)] ring-2 ring-[#3b82f6]/70">
                  <img src={item.icon} alt={item.alt} className="h-8 w-8 object-contain" />
                </div>
                <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-secondary">
                  {item.step}
                </span>
                <span className="max-w-[160px] text-xs font-semibold uppercase leading-snug">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
