import { siteContent } from "@/content";
import { ContactForm } from "@/components/contact-form";
import { HeroVisual } from "@/components/hero-visual";
import { ThemeToggle } from "@/components/theme-toggle";

const sectionMarker = "section-marker";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.7" cy="6.4" r="1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M14.2 3.5h3.1c.3 2 1.5 3.3 3.4 3.7v3.2a8.3 8.3 0 0 1-3.6-1.1v5.2a6 6 0 1 1-6-6c.4 0 .8 0 1.2.1v3.4a2.7 2.7 0 1 0 1.9 2.6V3.5Z" fill="currentColor" />
    </svg>
  );
}

function WhatsAppLink({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      className={`button button-primary ${className}`}
      href={siteContent.contact.whatsappUrl}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <ArrowIcon />
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Prazwal Sensei home">
          <span className="wordmark-seal" aria-hidden="true">日</span>
          <span>{siteContent.titleName}</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {siteContent.navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="header-contact" href="#contact">
          {siteContent.headerContactLabel} <span aria-hidden="true">↗</span>
        </a>
        <ThemeToggle />
      </header>

      <section className="hero notebook-grid" id="home">
        <div className="hero-copy">
          <p className="eyebrow">{siteContent.hero.eyebrow}</p>
          <h1>
            {siteContent.name.split(" ")[0]}
            <br />
            <span className="hero-last-name">{siteContent.name.split(" ").slice(1).join(" ")}</span>
            <span className="hero-period">.</span>
          </h1>
          <p className="hero-role">{siteContent.role} <span>·</span> {siteContent.titleName}</p>
          <p className="hero-promise">{siteContent.promise}</p>
          <p className="hero-description">{siteContent.hero.description}</p>
          <WhatsAppLink className="hero-button">{siteContent.hero.action}</WhatsAppLink>
          <div className="hero-footnote">
            <span className="footnote-line" />
            <span>{siteContent.hero.audienceNote}</span>
          </div>
        </div>
        <div className="hero-art" aria-label={siteContent.hero.visualLabel}>
          <HeroVisual
            levels={siteContent.hero.levels}
            cornerTop={siteContent.hero.visualCornerTop}
            cornerBottom={siteContent.hero.visualCornerBottom}
          />
          <div className="art-caption">
            <span className="caption-dot" />
            {siteContent.hero.visualLabel}
          </div>
        </div>
        <a className="scroll-cue" href="#about"><span /> {siteContent.hero.scrollLabel}</a>
        <div className="hero-index" aria-hidden="true">{siteContent.hero.indexLabel}</div>
      </section>

      <section className="about-section section-wrap" id="about">
        <div className="section-aside">
          <p className={sectionMarker}>{siteContent.about.eyebrow}</p>
          <span className="vertical-note" aria-hidden="true">{siteContent.about.verticalLabel}</span>
        </div>
        <div className="about-card">
          <div className="portrait-frame notebook-grid">
            <img src={siteContent.photo.src} alt={siteContent.photo.alt} />
            <span className="portrait-stamp" aria-hidden="true">{siteContent.about.portraitStamp}</span>
            <span className="portrait-caption">{siteContent.about.portraitCaption}</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow">{siteContent.about.eyebrow}</p>
            <h2>{siteContent.about.heading}</h2>
            <p>{siteContent.introduction}</p>
            <p className="about-signoff">{siteContent.about.signoff}</p>
            <span className="signature">{siteContent.titleName}</span>
          </div>
        </div>
      </section>

      <section className="courses-section notebook-grid" id="courses">
        <div className="section-heading">
          <p className="eyebrow">{siteContent.courses.eyebrow}</p>
          <h2>{siteContent.courses.heading}</h2>
          <p>{siteContent.courses.description}</p>
        </div>
        <div className="course-grid">
          {siteContent.courses.items.map((course, index) => (
            <article className={`course-card course-card-${course.level.toLowerCase()}`} key={course.level}>
              <div className="course-card-top">
                <span className="course-index">0{index + 1} / {siteContent.courses.levelLabel}</span>
                <span className="course-level">{course.level}</span>
              </div>
              <h3>{course.title}</h3>
              <p className="course-audience">{course.audience}</p>
              <div className="course-learning">
                <span>{siteContent.courses.learningLabel}</span>
                <p>{course.learning}</p>
              </div>
              <dl className="course-details">
                <div><dt>{siteContent.courses.durationLabel}</dt><dd>{course.duration}</dd></div>
                <div><dt>{siteContent.courses.feeLabel}</dt><dd>{course.fee}</dd></div>
              </dl>
              <a className="course-link" href={`#contact`} aria-label={`${siteContent.courses.action}: ${course.level}`}>
                {siteContent.courses.action}<ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="class-options section-wrap">
        <div className="section-heading compact-heading">
          <p className="eyebrow">{siteContent.classes.eyebrow}</p>
          <h2>{siteContent.classes.heading}</h2>
        </div>
        <div className="class-option-grid">
          {siteContent.classes.options.map((option, index) => (
            <article className="class-option" key={option.title}>
              <span className="option-mark" aria-hidden="true">{index === 0 ? "画面" : "対面"}</span>
              <div>
                <h3>{option.title}</h3>
                <p>{option.description}</p>
                <span className="option-detail">{option.detail}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="japan-section" id="japan">
        <div className="japan-inner">
          <div className="japan-intro">
            <p className="eyebrow">{siteContent.japan.eyebrow}</p>
            <h2>{siteContent.japan.heading}</h2>
            <p>{siteContent.japan.description}</p>
            <a className="text-link" href="#contact">Talk through your goals <ArrowIcon /></a>
          </div>
          <ol className="timeline">
            {siteContent.japan.steps.map((step, index) => (
              <li className="timeline-step" key={step.title}>
                <span className="timeline-number">0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="japan-note">{siteContent.japan.note}</p>
        </div>
      </section>

      <section className="free-lessons section-wrap">
        <div className="free-lessons-copy">
          <p className="eyebrow">{siteContent.freeLessons.eyebrow}</p>
          <h2>{siteContent.freeLessons.heading}</h2>
          <p>{siteContent.freeLessons.description}</p>
        </div>
        <div className="social-links">
          <a href={siteContent.contact.instagramUrl} target="_blank" rel="noreferrer">
            <span className="social-symbol social-symbol-instagram"><InstagramIcon /></span>
            <span>{siteContent.freeLessons.instagramLabel}</span><ArrowIcon />
          </a>
          {siteContent.contact.tiktokUrls.map((account) => (
            <a href={account.url} key={account.url} target="_blank" rel="noreferrer">
              <span className="social-symbol social-symbol-tiktok"><TikTokIcon /></span>
              <span>{siteContent.freeLessons.tiktokLabel} <small>{account.label}</small></span><ArrowIcon />
            </a>
          ))}
        </div>
      </section>

      <section className="contact-section notebook-grid" id="contact">
        <div className="contact-intro">
          <p className="eyebrow">{siteContent.contactForm.eyebrow}</p>
          <h2>{siteContent.contactForm.heading}</h2>
          <p>{siteContent.contactForm.description}</p>
          <div className="contact-direct">
            <span>{siteContent.contactForm.quickContactLabel}</span>
            <a href={siteContent.contact.whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp {siteContent.contact.whatsappDisplay}<ArrowIcon />
            </a>
          </div>
        </div>
        <ContactForm />
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-seal" aria-hidden="true">日</span>
          <span>{siteContent.titleName}</span>
        </a>
        <p>{siteContent.footer.note}</p>
        <span>{siteContent.footer.location}</span>
        <a className="back-top" href="#home" aria-label="Back to top">↑</a>
      </footer>
    </main>
  );
}
