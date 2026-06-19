import { PageFrame } from './components/layout/PageFrame';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EventsSection } from './components/EventsSection';
import { UserJourney } from './components/UserJourney';
import { WhatIsBotLeague } from './components/WhatIsBotLeague';
import { Categories } from './components/Categories';
import { Disciplines } from './components/Disciplines';
import { LeagueAdvantage } from './components/LeagueAdvantage';
import { EcosystemForms } from './components/EcosystemForms';
import { Sponsors } from './components/Sponsors';
import { Footer } from './components/Footer';

function App() {
  return (
    <PageFrame>
      <Header />
      <main>
        <Hero />
        <EventsSection />
        <UserJourney />
        <WhatIsBotLeague />
        <Categories />
        <Disciplines />
        <LeagueAdvantage />
        <EcosystemForms />
        <Sponsors />
      </main>
      <Footer />
    </PageFrame>
  );
}

export default App;
