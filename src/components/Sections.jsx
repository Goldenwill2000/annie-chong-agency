import { ArrowIcon, Brand, SectionLabel } from './shared.jsx'
import annieChongImage from '../assets/annie-chong.jpeg'
import annieChongDirectorImage from '../assets/annie-chong-director.jpeg'
import allianzAwardsImage from '../assets/allianz-awards.jpeg'

const insuranceServices = [
  {
    icon: 'motor',
    title: 'Motor Insurance',
    copy: 'Explore cover options for your vehicle and the risks you want to manage.',
  },
  {
    icon: 'fire',
    title: 'Fire Insurance',
    copy: 'Consider cover for your property and belongings against fire-related risks.',
  },
  {
    icon: 'theft',
    title: 'Theft Insurance',
    copy: 'Find options to help protect your insured property against theft.',
  },
  {
    icon: 'travel',
    title: 'Travel Insurance',
    copy: 'Explore cover for unexpected events that may affect your travels.',
  },
]

function InsuranceIcon({ type }) {
  return (
    <svg className="service-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {type === 'motor' && (
        <>
          <path d="M7 23.5h26l-2.5-8H10l-3 8Z" />
          <path d="M9 23.5V30h4v-3h14v3h4v-6.5M13 15.5l2-5h10l3 5" />
          <circle cx="13" cy="28.5" r="2.5" />
          <circle cx="27" cy="28.5" r="2.5" />
        </>
      )}
      {type === 'fire' && (
        <>
          <path d="M5 18 20 7l15 11v15H5V18Z" />
          <path d="M14 33v-8h12v8" />
          <path d="M20 15c2.6 3.1-1 4.7.7 6.5 1-.8 1.5-1.6 1.5-2.5 3.2 2.9 2.1 7.3-2.2 8.2-4.1-.6-5.8-4.3-3.1-7.9.4 1.5 1.1 1.9 1.7 2.1-.8-2.5-.3-4.2 1.4-6.4Z" />
        </>
      )}
      {type === 'theft' && (
        <>
          <path d="M20 5 31 9v8c0 8-4 14-11 18-7-4-11-10-11-18V9l11-4Z" />
          <circle cx="20" cy="18" r="3" />
          <path d="M20 21v5" />
        </>
      )}
      {type === 'travel' && (
        <>
          <rect x="7" y="13" width="26" height="21" rx="2" />
          <path d="M15 13V9h10v4M7 20h26M16 20v4h8v-4" />
        </>
      )}
    </svg>
  )
}

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <p className="hero-kicker">
          <span /> General insurance, made more human
        </p>
        <h1>
          Confidence
          <br />
          for what <em>matters.</em>
        </h1>
        <p className="hero-description">
          Clear guidance and dependable support to help protect the people,
          property, and businesses that matter to you.
        </p>
        <a className="button button-light" href="#story">
          Get to know us <ArrowIcon />
        </a>
      </div>
      <div className="hero-caption">
        <span>01 / 04</span>
        <span>Here when it matters</span>
      </div>
      <a className="scroll-cue" href="#story">
        Discover our approach <span />
      </a>
    </section>
  )
}

export function IntroSection() {
  return (
    <section className="intro section-wrap" id="story">
      <div className="intro-aside">
        <SectionLabel>01 — The introduction</SectionLabel>
        <span className="intro-coordinate">GENERAL INSURANCE · PEOPLE FIRST</span>
      </div>
      <div className="intro-copy">
        <h2>
          Protection
          <br />
          with people
          <br />
          <em>at its heart.</em>
        </h2>
        <div className="intro-bottom">
          <p>
            Annie Chong Agency is a general insurance company focused on
            helping individuals and businesses understand the cover
            available for risks such as property, motor, liability, and
            commercial needs. We value clear information, considered
            advice, and responsive service.
          </p>
          <a className="text-link" href="#vision">
            What we believe <ArrowIcon />
          </a>
        </div>
      </div>
      <div className="intro-photo" role="img" aria-label="A modern professional workspace" />
      <div className="photo-note">
        <span>GENERAL INSURANCE</span>
        <span>BUILT AROUND PEOPLE.</span>
      </div>
    </section>
  )
}

export function VisionSection() {
  return (
    <section className="vision" id="vision">
      <div className="vision-photo" role="img" aria-label="Colleagues working together in a meeting" />
      <div className="vision-content">
        <SectionLabel light>02 — Vision &amp; mission</SectionLabel>
        <p className="vision-overline">OUR NORTH STAR</p>
        <h2>
          Confidence to
          <br />
          <em>move forward.</em>
        </h2>
        <p className="vision-copy">
          Our vision is a future where people feel more confident facing
          uncertainty. Our mission is to make general insurance easier to
          understand through practical cover options, honest communication,
          and support that puts people first.
        </p>
        <a className="button button-outline" href="#awards">
          Our recognition <ArrowIcon />
        </a>
        <span className="vision-index">PROTECTION WITH PURPOSE</span>
      </div>
    </section>
  )
}

export function JourneySection() {
  return (
    <section className="journey section-wrap">
      <div className="journey-heading">
        <div>
          <SectionLabel>03 — Insurance &amp; experience</SectionLabel>
          <h2>
            Cover for
            <br />
            <em>what matters.</em>
          </h2>
        </div>
        <p>
          Explore our insurance options and meet the experience behind our
          service.
        </p>
      </div>
      <div className="service-grid">
        {insuranceServices.map((service, index) => (
          <article className="service-card" key={service.title}>
            <div className="service-card-top">
              <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
              <InsuranceIcon type={service.icon} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
          </article>
        ))}
      </div>
      <div className="agent-feature">
        <div className="agent-photo">
          <img
            src={annieChongImage}
            alt="Annie Chong at a scenic rocky overlook"
            loading="lazy"
          />
        </div>
        <div className="agent-content">
          <p className="agent-kicker"><span aria-hidden="true">★</span> STAR AGENT</p>
          <h3>Annie Chong</h3>
          <p className="agent-description">
            With expertise across all types of general insurance, Annie has
            served clients for decades, helping them navigate their insurance
            needs. She builds lasting partnerships through attentive guidance
            and excellent customer service.
          </p>
          <a className="agent-cta" href="#contact">
            Why wait for the unexpected? Talk with Annie about getting the
            right cover in place. <ArrowIcon diagonal />
          </a>
        </div>
        <div className="agent-experience">
          <span>INDUSTRY EXPERIENCE</span>
          <strong>Since 2001</strong>
        </div>
      </div>
    </section>
  )
}

export function AwardsSection() {
  return (
    <section className="awards" id="awards">
      <div className="section-wrap awards-layout">
        <div className="awards-content">
          <SectionLabel>04 — Awards &amp; recognition</SectionLabel>
          <h2>
            Allianz General
            <br />
            <em>Insurance Club.</em>
          </h2>
          <p className="awards-intro">
            Recognised across the Allianz General Insurance Club&apos;s
            membership distinctions.
          </p>
          <ul className="award-levels" aria-label="Allianz Club membership distinctions">
            <li>Elite Member</li>
            <li>Premier Elite</li>
            <li>Eagle Member</li>
          </ul>
          <p className="awards-caption">
            Pictured: Premier Elite Club Member (2023), Star P-Line Club (2023),
            and the 20 Years Loyalty Program certificate (2024).
          </p>
        </div>
        <div className="awards-photo">
          <img
            src={allianzAwardsImage}
            alt="Annie Chong with her Allianz Premier Elite Club Member 2023 award, Star P-Line Club 2023 trophy, and 20 Years Loyalty Program 2024 certificate"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export function ApproachSection() {
  return (
    <section className="approach" id="approach">
      <div className="approach-image" role="img" aria-label="A team reviewing information together" />
      <div className="approach-panel">
        <SectionLabel>05 — Our business approach</SectionLabel>
        <h2>
          Clear
          <br />
          by <em>design.</em>
        </h2>
        <p>
          Good insurance starts with understanding. We take time to learn
          what matters, explain available options, and support you through
          the process.
        </p>
        <ol className="approach-list">
          <li><span>01</span> Understand your needs and risks</li>
          <li><span>02</span> Explain relevant cover options</li>
          <li><span>03</span> Support you through next steps</li>
        </ol>
        <a className="text-link" href="#contact">
          Talk to our team <ArrowIcon />
        </a>
      </div>
    </section>
  )
}

export function DirectorSection() {
  return (
    <section className="director">
      <div className="director-image">
        <img
          src={annieChongDirectorImage}
          alt="Annie Chong seated in a green landscape beside a lake"
          loading="lazy"
        />
      </div>
      <div className="director-content">
        <SectionLabel light>06 — A note from our Star Agent</SectionLabel>
        <span className="quote-mark">“</span>
        <blockquote>
          Why wait for the unexpected? Get insured today and face tomorrow
          with confidence.
        </blockquote>
        <div className="director-signoff">
          <span />
          <p>Annie Chong <small>ANNIE CHONG AGENCY · STAR AGENT</small></p>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section className="contact section-wrap" id="contact">
      <div className="contact-heading">
        <SectionLabel>07 — Find us</SectionLabel>
        <h2>
          Let&apos;s talk
          <br />
          about <em>protection.</em>
        </h2>
      </div>
      <div className="contact-bottom">
        <p>
          Whether you have a question about general insurance or want to
          explore working together, our team is ready to listen.
          <a className="contact-email" href="mailto:adventures6096@gmail.com">
            adventures6096@gmail.com
          </a>
        </p>
        <a className="button button-dark" href="mailto:adventures6096@gmail.com">
          Contact our team <ArrowIcon diagonal />
        </a>
      </div>
      <div className="contact-footer">
        <Brand footer />
        <p>Clear cover. Dependable support.</p>
        <a className="back-top" href="#home">Back to top ↑</a>
      </div>
      <p className="contact-disclaimer">
        All cover is subject to policy terms, conditions, limits, and exclusions.
      </p>
    </section>
  )
}
