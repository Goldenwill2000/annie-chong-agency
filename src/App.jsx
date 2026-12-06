import SiteHeader from './components/SiteHeader.jsx'
import ScrollReveal from './components/ScrollReveal.jsx'
import {
  ApproachSection,
  AwardsSection,
  ContactSection,
  DirectorSection,
  HeroSection,
  IntroSection,
  JourneySection,
  VisionSection,
} from './components/Sections.jsx'

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <ScrollReveal>
          <HeroSection />
        </ScrollReveal>
        <ScrollReveal>
          <IntroSection />
        </ScrollReveal>
        <ScrollReveal>
          <VisionSection />
        </ScrollReveal>
        <ScrollReveal>
          <JourneySection />
        </ScrollReveal>
        <ScrollReveal>
          <AwardsSection />
        </ScrollReveal>
        <ScrollReveal>
          <ApproachSection />
        </ScrollReveal>
        <ScrollReveal>
          <DirectorSection />
        </ScrollReveal>
        <ScrollReveal>
          <ContactSection />
        </ScrollReveal>
      </main>
    </>
  )
}

export default App
