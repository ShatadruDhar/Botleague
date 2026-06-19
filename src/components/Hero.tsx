import { ButtonLink } from './ui/Button';
import { images } from '../constants/images';

export function Hero() {
  return (
    <section id="hero" className="relative w-full bg-black">
      {/* Desktop — full-bleed image with left fade like Figma */}
      <div className="relative hidden min-h-[620px] w-full overflow-hidden md:block">
        <img
          src={images.hero}
          alt="Battle bots in combat arena"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black from-35% via-black/85 via-50% to-black/10" />
        <LiveBadge className="absolute right-10 top-10 z-20" />

        <div className="relative z-10 flex min-h-[620px] w-full items-center px-10 lg:px-16">
          <div className="max-w-[520px]">
            <HeroContent />
          </div>
        </div>
      </div>

      {/* Mobile */}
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
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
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
        'flex max-w-[340px] flex-wrap items-center gap-2 rounded-full border border-white/10 bg-black/80 px-4 py-2 backdrop-blur-sm',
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
      <h1 className="font-display mb-5 text-[clamp(34px,4.8vw,64px)] font-extrabold uppercase leading-[1.02] tracking-wide text-white">
        INDIA&apos;S ULTIMATE
        <br />
        ROBOTICS ARENA
      </h1>
      <p className="mb-8 font-sans text-sm font-normal leading-relaxed text-white/75 md:text-[15px]">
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
