import { ButtonLink } from './ui/Button';
import { images } from '../constants/images';

export function Hero() {
  return (
    <section id="hero" className="w-full bg-primary">
      <div className="relative hidden min-h-[600px] w-full items-stretch overflow-hidden md:flex">
        <div className="relative z-10 flex w-[44%] shrink-0 items-center px-10 py-20 lg:px-16">
          <div className="max-w-[500px]">
            <HeroContent />
          </div>
        </div>
        <div className="relative flex-1">
          <img
            src={images.hero}
            alt="Battle bots in combat arena"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary from-25% via-primary/75 to-primary/20" />
          <LiveBadge className="absolute right-8 top-8 z-20" />
        </div>
      </div>

      <div className="relative flex w-full flex-col md:hidden">
        <div className="px-6 py-12">
          <HeroContent />
        </div>
        <div className="relative h-[300px] w-full">
          <img
            src={images.hero}
            alt="Battle bots in combat arena"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
          <LiveBadge className="absolute right-4 top-4 z-20 scale-90" />
        </div>
      </div>
    </section>
  );
}

function LiveBadge({ className = '' }: { className?: string }) {
  return (
    <div
      className={[
        'flex max-w-[320px] flex-wrap items-center gap-2 rounded-full border border-border bg-black/75 px-4 py-2 backdrop-blur-sm',
        className,
      ].join(' ')}
    >
      <span className="flex items-center gap-1.5 text-[11px] font-medium text-white">
        <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
        LIVE : Episode 14 - Bengaluru Regionals
      </span>
      <button
        type="button"
        className="text-[11px] font-semibold uppercase tracking-wide text-accent"
        onClick={() => window.open('https://youtube.com/live', '_blank', 'noopener,noreferrer')}
      >
        WATCH LIVE
      </button>
    </div>
  );
}

function HeroContent() {
  return (
    <>
      <h1 className="font-display mb-5 text-[clamp(34px,4.8vw,62px)] font-extrabold uppercase leading-[1.02] tracking-wide text-white">
        INDIA&apos;S ULTIMATE
        <br />
        ROBOTICS ARENA
      </h1>
      <p className="mb-8 font-sans text-sm font-normal leading-relaxed text-secondary md:text-[15px]">
        Build.Compete.Rank.The National
        <br />
        Ecosystem for Robotics Arena
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="#ecosystem" className="!text-[12px] !tracking-[0.1em]">
          CREATE ACCOUNT
        </ButtonLink>
        <ButtonLink href="#events" variant="outline" className="!text-[12px] !tracking-[0.1em]">
          EXPLORE EVENTS
        </ButtonLink>
      </div>
    </>
  );
}
