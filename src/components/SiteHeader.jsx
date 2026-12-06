import { ArrowIcon, Brand } from './shared.jsx'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Brand />
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#story">Our story</a>
        <a href="#approach">Our approach</a>
        <a href="#contact">Find us</a>
      </nav>
      <a className="header-cta" href="#contact">
        Let&apos;s talk <ArrowIcon diagonal />
      </a>
    </header>
  )
}
