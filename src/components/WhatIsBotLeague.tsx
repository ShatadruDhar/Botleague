import { CircuitDiagram } from './ui/CircuitDiagram';

const features = [
  {
    num: '1.',
    title: 'STRUCTURED EVENTS',
    desc: 'From one-off events to a full round competitive season.',
  },
  {
    num: '2.',
    title: 'DIGITAL IDENTITY',
    desc: 'Your professional robotics legacy tracked and verified.',
  },
  {
    num: '3.',
    title: 'NATIONAL RANKING',
    desc: 'Benchmark your skills against the best engineers in India.',
  },
  {
    num: '4.',
    title: 'CAREER PATHWAY',
    desc: 'Turning early victories into real world industry opportunities.',
  },
];

export function WhatIsBotLeague() {
  return (
    <section id="about" className="bg-alt py-16 md:py-20">
      <div className="grid items-center gap-10 px-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-8 text-[clamp(22px,3vw,32px)] font-bold uppercase text-highlight">
            WHAT IS BOTLEAGUE?
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.num} className="py-4">
                <span className="mb-1.5 block text-sm font-bold text-accent">{feature.num}</span>
                <h3 className="mb-1.5 text-base font-bold">{feature.title}</h3>
                <p className="text-xs leading-relaxed text-secondary">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center py-4">
          <CircuitDiagram />
        </div>
      </div>
    </section>
  );
}
