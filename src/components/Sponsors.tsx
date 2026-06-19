import { images } from '../constants/images';

const sponsors = [
  { id: 'nit-delhi', label: 'NIT DELHI', src: images.sponsors.nitDelhi },
  { id: 'indian-bit', label: 'INDIAN BIT', src: images.sponsors.indianBit },
  { id: 'nit-silchar', label: 'NIT SILCHAR', src: images.sponsors.nitSilchar },
  { id: 'robo-company-delhivery', label: 'ROBO COMPANY', src: images.sponsors.delhiveryRobotics },
  { id: 'iit-bombay', label: 'IIT BOMBAY', src: images.sponsors.iitBombay },
  { id: 'robo-company-general', label: 'ROBO COMPANY', src: images.sponsors.generalRobotics },
];

export function Sponsors() {
  return (
    <section id="sponsors" className="bg-primary py-16 md:py-20">
      <div className="px-8">
        <h2 className="mb-12 text-sm font-bold uppercase tracking-[0.2em] text-white">SPONSORS</h2>

        <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-20 lg:gap-y-14">
          {sponsors.map((sponsor) => (
            <a
              key={sponsor.id}
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
              onClick={(e) => {
                e.preventDefault();
                window.open('https://example.com', '_blank', 'noopener,noreferrer');
              }}
            >
              <img
                src={sponsor.src}
                alt={sponsor.label}
                className="h-14 w-auto max-w-[140px] shrink-0 object-contain object-left opacity-80 transition-opacity group-hover:opacity-100"
              />
              <span className="text-sm font-medium uppercase tracking-wide text-secondary">
                {sponsor.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
