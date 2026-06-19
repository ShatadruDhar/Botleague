import { images } from '../constants/images';

const features = [
  {
    num: '1.',
    title: 'STRUCTURED EVENTS',
    desc: 'From one off events to a year round competitive season.',
  },
  {
    num: '2.',
    title: 'DIGITAL IDENTITY',
    desc: 'Your professional robotics legacy, tracked and verified.',
  },
  {
    num: '3.',
    title: 'NATIONAL RANKING',
    desc: 'Benchmark your skills against the best engineers in India.',
  },
  {
    num: '4.',
    title: 'CAREER PATHWAY',
    desc: 'Turning arena victories into real-world industry opportunities.',
  },
];

export function WhatIsBotLeague() {
  return (
    <section id="about" className="w-full bg-alt py-16 md:py-20">
      <div className="grid items-center gap-10 px-6 lg:grid-cols-2 lg:px-12">
        <div>
          <h2 className="font-display mb-8 text-[clamp(22px,3vw,32px)] font-bold uppercase tracking-wide text-white">
            WHAT IS BOTLEAGUE?
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.num} className="py-3">
                <span className="mb-1.5 block text-sm font-bold text-accent">{feature.num}</span>
                <h3 className="mb-1.5 text-sm font-bold uppercase">{feature.title}</h3>
                <p className="text-xs leading-relaxed text-secondary">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center py-4">
          <img
            src={images.about.diagram}
            alt="BotLeague ecosystem diagram"
            className="h-auto w-full max-w-[420px] object-contain opacity-90"
          />
        </div>
      </div>
    </section>
  );
}
