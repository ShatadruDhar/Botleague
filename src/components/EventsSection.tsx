import { Button } from './ui/Button';
import { BracketSvg } from './ui/BracketSvg';
import { scrollToSection } from '../utils/scroll';

const upcomingEvents = [
  { title: 'Event in Mumbai', date: '11/11/25', location: 'BKC', category: 'Lorem' },
  { title: 'Event in Delhi', date: '11/11/26', location: 'BKC', category: 'Lorem' },
];

const pastResults = [
  { title: 'Bengaluru Regionals', sub: 'Lorem Ipsum' },
  { title: 'Bengaluru Regionals', sub: 'Lorem Ipsum' },
  { title: 'Bengaluru Regionals', sub: 'Lorem Ipsum' },
];

export function EventsSection() {
  return (
    <section id="events" className="w-full bg-alt py-16 md:py-20">
      <div className="px-6 lg:px-12">
        <h2 className="font-display mb-10 inline-block border border-highlight/80 px-4 py-2 text-[clamp(20px,2.8vw,30px)] font-bold uppercase tracking-wide text-white">
          COMPETITIONS &amp; EVENTS
        </h2>

        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <span className="mb-4 block font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              LIVE NOW
            </span>
            <div className="rounded border border-border bg-card p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">Bengaluru Regionals</h3>
                <span className="rounded bg-accent/20 px-2 py-0.5 text-[10px] font-semibold uppercase text-accent">
                  Ongoing
                </span>
              </div>
              <BracketSvg />
            </div>
          </div>

          <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <span className="mb-4 block font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              UPCOMING
            </span>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.title} className="rounded border border-border bg-card p-4">
                  <h3 className="mb-3 text-sm font-semibold">{event.title}</h3>
                  <div className="mb-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-secondary">
                    <span>Date</span>
                    <span>{event.date}</span>
                    <span>Location</span>
                    <span>{event.location}</span>
                    <span>Category</span>
                    <span>{event.category}</span>
                  </div>
                  <Button fullWidth small onClick={() => scrollToSection('ecosystem')}>
                    REGISTER
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <span className="mb-4 block font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              PAST RESULTS
            </span>
            <ul>
              {pastResults.map((item, index) => (
                <li key={index} className="border-b border-border py-3 last:border-b-0">
                  <span className="mb-0.5 block text-sm font-medium">{item.title}</span>
                  <span className="block text-xs text-secondary">{item.sub}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
