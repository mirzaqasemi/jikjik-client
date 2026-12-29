import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, Code2, Globe2, Mail, Maximize2, Menu, X } from 'lucide-react'
import { en, fa } from './content'
import ScreenshotViewer from './ScreenshotViewer'
import Mascot from './Mascot'
import Skills from './Skills'
import { useLandingMotion } from './useLandingMotion'
import type { Language } from './content'
import { screenshots } from './screenshots'
import type { Shot } from './screenshots'

const repo = 'https://github.com/mirzaqasemi/jikjik-client'
const profile = 'https://github.com/DianaQasemian'
const linkedin = 'https://www.linkedin.com/in/diana-qasemian-452440120/'
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
const galleryGroups = [
  ['desktop', 'conversation', 'contact', 'pending', 'retry'],
  ['group', 'groupMembers', 'groupInvite', 'groupEdit', 'groupSearch'],
  ['profile', 'profileOverview', 'blocked'],
] as const
function galleryFor(id: Shot): Shot[] {
  if (id === 'mobile') return ['mobile', 'desktop']
  const group = galleryGroups.find((items) => (items as readonly string[]).includes(id))
  return group ? [id, ...group.filter((item) => item !== id)] as Shot[] : [id]
}


function Github({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.82c.85 0 1.71.11 2.51.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
}

function Linkedin({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1ZM8.4 18H5.7V9.4h2.7V18ZM7.05 8.2a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.3 18h-2.7v-4.2c0-1-.02-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V18H10V9.4h2.6v1.2h.04a2.85 2.85 0 0 1 2.56-1.4c2.74 0 3.1 1.8 3.1 4.1V18Z" /></svg>
}

function ExternalLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeShot, setActiveShot] = useState<Shot | null>(null)
  const [initialImage, setInitialImage] = useState(0)
  const [failedImages, setFailedImages] = useState<Set<string>>(() => new Set())
  const headerRef = useRef<HTMLElement>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const t = language === 'en' ? en : fa

  useLandingMotion()

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr'
    document.title = language === 'en' ? 'JikJik — A little chat. A real connection.' : 'جیک‌جیک — یک گفت‌وگوی ساده. یک ارتباط واقعی.'
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.intro)
  }, [language, t.intro])

  useEffect(() => {
    if (!menuOpen) return
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); headerRef.current?.querySelector<HTMLButtonElement>('.mobile-menu-button')?.focus() } }
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false) }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', outside)
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside) }
  }, [menuOpen])

  const openShot = (opener: HTMLButtonElement, id: Shot, first: Shot = id) => {
    openerRef.current = opener
    setInitialImage(Math.max(0, galleryFor(id).indexOf(first)))
    setActiveShot(id)
  }
  const shot = (id: Shot, className = '', eager = false) => {
    const image = screenshots[id]
    return (
    <button type="button" className={`screenshot ${className}`} aria-label={t.imageLabels[id]}
      onClick={(event) => openShot(event.currentTarget, id)}>
      <img src={asset(image.preview)} srcSet={image.variants.map((variant) => `${asset(variant.src)} ${variant.width}w`).join(', ')} sizes={id === 'mobile' ? '(max-width: 450px) 110px, 220px' : id === 'group' || id === 'profile' ? '(max-width: 800px) 85vw, 360px' : '(max-width: 800px) 90vw, 650px'} alt={t.imageAlts[id]} loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'} width={image.width} height={image.height}
        onError={() => setFailedImages((prev) => new Set(prev).add(id))} />
      {failedImages.has(id) && <span className="image-error">{t.imageError}</span>}
      <span className="zoom-affordance" aria-hidden="true"><Maximize2 size={16} /></span>
    </button>
  )
  }

  const navigate = () => setMenuOpen(false)
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <header ref={headerRef} className="site-header">
      <a href="#" className="brand" aria-label={language === 'fa' ? 'جیک‌جیک، ابتدای صفحه' : 'JikJik, back to top'}>
        <img src={asset('images/jikjik.png')} alt="" width="38" height="38" />
        <span>{language === 'fa' ? 'جیک‌جیک' : 'jikjik'}<span className="brand-dot">.</span></span>
      </a>
      <nav className="desktop-nav" aria-label={language === 'fa' ? 'ناوبری اصلی' : 'Main navigation'}>
        {t.nav.map((label, i) => <a key={i} href={['#the-app', '#the-build', '#developer'][i]}>{label}</a>)}
      </nav>
      <div className="flex items-center gap-2 sm:gap-4">
        <button type="button" className="language-button" lang={language === 'en' ? 'fa' : 'en'}
          aria-label={language === 'en' ? 'Switch to Persian' : 'Switch to English'}
          onClick={() => { setLanguage(language === 'en' ? 'fa' : 'en'); setMenuOpen(false) }}>
          <Globe2 size={17} /><span>{language === 'en' ? 'فارسی' : 'English'}</span>
        </button>
        <ExternalLink href={repo} className="header-source"><Github size={17} /><span>{t.source}</span></ExternalLink>
        <button type="button" className="mobile-menu-button" aria-expanded={menuOpen} aria-controls="mobile-nav"
          aria-label={language === 'fa' ? 'فهرست بخش‌ها' : 'Navigation menu'} onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`menu-glyph ${menuOpen ? 'is-open' : ''}`} aria-hidden="true"><Menu size={22} /><X size={22} /></span>
        </button>
      </div>
      <nav id="mobile-nav" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} inert={!menuOpen} aria-hidden={!menuOpen} aria-label={language === 'fa' ? 'ناوبری موبایل' : 'Mobile navigation'}>
        {t.nav.map((label, i) => <a key={i} onClick={navigate} href={['#the-app', '#the-build', '#developer'][i]}>{label}</a>)}
        <ExternalLink href={repo}>{t.source}<ArrowUpRight size={16} /></ExternalLink>
      </nav>
    </header>

    <main id="main">
      <section className="hero page-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">{t.hero[0]}<br /><span>{t.hero[1]}</span></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions flex flex-wrap items-center gap-3">
            <a className="button button-dark" href="#the-app">{t.explore}<ArrowDown size={18} /></a>
            <ExternalLink href={repo} className="button button-outline"><Github size={18} />{t.source}</ExternalLink>
          </div>
          <a href="#developer" className="creator-note"><span className="creator-monogram" aria-hidden="true">D</span>{t.heroNote}<ArrowUpRight size={15} /></a>
        </div>
        <div className="hero-stage" dir="ltr">
          <div className="stage-wordmark" aria-hidden="true">hello<span>.</span></div>
          <Mascot source={asset('images/jikjik-mascot-atlas.webp')} />
          <div className="desktop-window">
            <div className="window-bar" aria-hidden="true"><i /><i /><i /><span>JikJik</span></div>
            {shot('desktop', 'hero-desktop', true)}
          </div>
          <div className="phone-shell hero-phone">{shot('mobile', '', true)}</div>
          <div className="stage-footnote"><span className="sample-dot" />{t.caption}</div>
        </div>
      </section>

      <section id="the-app" className="app-intro page-width section-space" aria-labelledby="overview-title">
        <h2 id="overview-title" className="display-heading whitespace-pre-line">{t.overview}</h2>
        <p className="section-description">{t.overviewText}</p>
      </section>

      <section className="feature-row page-width" aria-labelledby="conversation-title">
        <div className="feature-visual conversation-visual">
          <div className="feature-window"><div className="window-bar" aria-hidden="true"><i /><i /><i /><span>JikJik</span></div>{shot('conversation')}</div>
        </div>
        <div className="feature-copy">
          <h2 id="conversation-title" className="display-heading whitespace-pre-line">{t.conversation.title}</h2>
          <p>{t.conversation.body}</p>
          <ul className="feature-points">{t.conversation.points.map((point, index) => <li key={point}><Check size={17} aria-hidden="true" /><button type="button" className="feature-topic" onClick={(event) => openShot(event.currentTarget, 'conversation', (['desktop', 'contact', 'pending'] as const)[index])}>{point}</button></li>)}</ul>
          <button className="text-link" onClick={(event) => openShot(event.currentTarget, 'conversation')}>{t.imageLabels.conversation}<ArrowUpRight size={18} /></button>
        </div>
      </section>

      <section className="feature-row feature-reverse page-width" aria-labelledby="groups-title">
        <div className="feature-visual groups-visual">{shot('group', 'dialog-shot')}</div>
        <div className="feature-copy">
          <h2 id="groups-title" className="display-heading whitespace-pre-line">{t.groups.title}</h2>
          <p>{t.groups.body}</p>
          <ul className="feature-points">{t.groups.points.map((point, index) => <li key={point}><Check size={17} aria-hidden="true" /><button type="button" className="feature-topic" onClick={(event) => openShot(event.currentTarget, 'group', (['group', 'groupInvite', 'groupEdit'] as const)[index])}>{point}</button></li>)}</ul>
          <button className="text-link" onClick={(event) => openShot(event.currentTarget, 'group')}>{t.imageLabels.group}<ArrowUpRight size={18} /></button>
        </div>
      </section>

      <section className="feature-row page-width" aria-labelledby="profile-title">
        <div className="feature-visual profile-visual">{shot('profile', 'dialog-shot')}</div>
        <div className="feature-copy">
          <h2 id="profile-title" className="display-heading whitespace-pre-line">{t.profile.title}</h2>
          <p>{t.profile.body}</p>
          <button className="text-link" onClick={(event) => openShot(event.currentTarget, 'profile')}>{t.imageLabels.profile}<ArrowUpRight size={18} /></button>
        </div>
      </section>

      <section className="responsive-section" aria-labelledby="responsive-title">
        <div className="page-width responsive-inner">
          <div className="responsive-copy">
            <h2 id="responsive-title" className="display-heading whitespace-pre-line">{t.responsive.title}</h2>
            <p>{t.responsive.body}</p>
            <span className="responsive-note">{t.responsive.note}</span>
            <button className="text-link" onClick={(event) => openShot(event.currentTarget, 'mobile')}>{t.imageLabels.mobile}<ArrowUpRight size={18} /></button>
          </div>
          <div className="responsive-phones" dir="ltr">
            <div className="responsive-desktop">{shot('desktop')}</div>
            <div className="phone-shell responsive-phone">{shot('mobile')}</div>
          </div>
        </div>
      </section>

      <section id="the-build" className="engineering page-width section-space" aria-labelledby="build-title">
        <div className="engineering-heading">
          <h2 id="build-title" className="display-heading whitespace-pre-line">{t.engineering.title}</h2>
          <p className="section-description">{t.engineering.body}</p>
        </div>
        <p className="skills-instruction">{t.skillsInstruction}</p><Skills items={t.skills} />
        <div className="engineering-grid">{t.engineering.items.map((item, index) => <article key={index}>
          <h3>{item.title}</h3><p>{item.body}</p>
        </article>)}</div>
        <div className="scope-note"><Code2 size={23} aria-hidden="true" /><div><p>{t.scopeSummary}</p><details className="scope-details"><summary>{t.scopeDetails}</summary><p>{t.engineering.scope}</p></details></div></div>
        <ExternalLink href={repo} className="text-link"><Github size={18} />{t.source}<ArrowUpRight size={18} /></ExternalLink>
      </section>

      <section id="developer" className="creator-section page-width" aria-labelledby="creator-title">
        <div><h2 id="creator-title" className="display-heading whitespace-pre-line">{t.creator.title}</h2><a href="mailto:ghasemian29fatemeh@gmail.com" className="button button-dark">{t.creator.contact}<ArrowUpRight size={19} /></a></div>
        <div className="creator-bio"><h3>{t.creator.name}</h3><p>{t.creator.body}</p>
          <div className="creator-socials"><ExternalLink href={profile}><Github size={19} />GitHub<ArrowUpRight size={15} /></ExternalLink><ExternalLink href={linkedin}><Linkedin size={19} />LinkedIn<ArrowUpRight size={15} /></ExternalLink><a href="mailto:ghasemian29fatemeh@gmail.com"><Mail size={19} />{language === 'fa' ? 'ایمیل' : 'Email'}<ArrowUpRight size={15} /></a></div>
        </div>
      </section>
    </main>
    <footer className="site-footer page-width"><a href="#" className="footer-brand"><img src={asset('images/jikjik.png')} alt="" width="25" height="25" />{t.footer}</a><span>© {new Date().getFullYear()} Diana Qasemian</span><ExternalLink href={repo}>{t.source}<ArrowUpRight size={15} /></ExternalLink></footer>

    {activeShot && <ScreenshotViewer items={galleryFor(activeShot).map((id) => ({ id, source: asset(screenshots[id].full), thumbnail: asset(screenshots[id].thumbnail), width: screenshots[id].width, height: screenshots[id].height, title: t.galleryTitles[id] || t.imageLabels[id], alt: t.imageAlts[id] || t.galleryTitles[id] }))} initialIndex={initialImage} copy={t} opener={openerRef} onClose={() => setActiveShot(null)} />}
  </>
}
