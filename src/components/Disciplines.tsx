import { images } from '../constants/images';

const disciplines = [
  { name: 'Robo Race', image: images.disciplines.roboRace },
  { name: 'Line Follower', image: images.disciplines.lineFollower },
  { name: 'RC Racing', image: images.disciplines.rcRacing },
  { name: 'FPV Drone Racing & Reconnaissance', image: images.disciplines.fpvDrone },
  { name: 'Robo Hockey', image: images.disciplines.roboHockey },
  { name: 'Robo War', image: images.disciplines.roboWar },
];

export function Disciplines() {
  return (
    <section id="disciplines" className="bg-alt py-16 md:py-20">
      <div className="px-8">
        <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          SPORTS
        </span>
        <h2 className="mb-6 text-[clamp(22px,3vw,32px)] font-bold uppercase">COMPETITION DISCIPLINES</h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((item) => (
            <div
              key={item.name}
              className="group relative h-[170px] overflow-hidden rounded-lg bg-black lg:h-[190px]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <span className="absolute bottom-3 left-3 z-10 max-w-[90%] text-sm font-bold leading-tight">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
