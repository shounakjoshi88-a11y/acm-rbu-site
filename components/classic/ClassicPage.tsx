"use client";

import { scripts } from "@/generated/classic";
import { useThemeScripts } from "@/components/useThemeScripts";

const STATS = [
  { n: "1300", title: "INNOVANZA'25", text: "Participants in the national project competition, 14 May 2025." },
  { n: "300", title: "AICWiC 2020", text: "Delegates at ACM India's celebration of women in computing, 5 September 2020." },
  { n: "629", title: "One session", text: "Students in a single sitting for Essential Platforms for CSE, 28 November 2024." },
  { n: "350", title: "Dr. Aditya Abhyankar", text: "In the hall for the ACM Distinguished Speaker, 14 May 2025." },
  { n: "50", title: "Winter School", text: "Students selected nationally for Digital Twins, hosted at RBU, December 2025." },
  { n: "18", title: "The crew", text: "Students who run the chapter right now, per its LinkedIn roster." },
];

const PROGRAMMES = [
  { n: "P1", title: "Workshops and bootcamps", text: "Hands-on learning in AI/ML, cybersecurity, web development and open source.", latest: "Fundamentals of Deep Learning with NVIDIA, March 2024." },
  { n: "P2", title: "Hackathons and contests", text: "Competitive programming that sharpens how you think under a clock.", latest: "Prajwalan 2K26, three rounds on Unstop with more than 1000 registrations, October 2026." },
  { n: "P3", title: "Talks and guest lectures", text: "Sessions with engineers, alumni and researchers who do the work.", latest: "a principal engineer at Autodesk on cracking MNC interviews, March 2025." },
  { n: "P4", title: "Research and paper writing", text: "Academic writing, and sending students to conferences and journals.", latest: "the ACM Winter School on Digital Twins, December 2025." },
  { n: "P5", title: "Tech for good", text: "Technology pointed at problems outside the campus gate.", latest: "ECOTHON, the sustainability hackathon with REEF RBU." },
  { n: "P6", title: "Something new", text: "An empty slot this year's crew hasn't filled yet. It usually goes to whoever asks first." },
];

const webp = (stem: string) => ({
  src: `media/${stem}-640.webp`,
  srcSet: `media/${stem}-320.webp 320w, media/${stem}-640.webp 640w`,
});

const EVENTS = [
  {
    date: "28 October 2026",
    title: "Prajwalan 2K26",
    text: "The chapter's online DSA contest on Unstop: three rounds, six problems and more than 1000 registrations, with cash prizes for the top three. Details are on ",
    link: "https://unstop.com/p/prajwalan-2k26-ramdeobaba-university-1771520",
    linkText: "the contest page on Unstop",
    img: webp("post-2025-10-prajwalan"),
    alt: "The Prajwalan announcement card: a lit diya and the words Ignition of Ideas",
    w: 640, h: 440,
  },
  {
    date: "October 2026",
    title: "Technical Interview Readiness Program",
    text: "Crew members invigilated the HackerRank skill-assessment round of this placement-readiness program, with Lambence Pvt. Ltd. and the CDPC Cell. Around 2400 third and fourth year students took part, and the top 200 fourth year students were offered interviews.",
    img: webp("post-2026-10-11-b"),
    alt: "The chapter crew with faculty and guests at the Technical Interview Readiness Program",
    w: 640, h: 440,
  },
  {
    date: "28 January 2026",
    title: "ECOTHON: Code for a Greener Tomorrow",
    text: "A sustainability hackathon with REEF RBU under Prakriti'26. 190 teams and around 800 students tackled environment-first problems, judged by Hemant Barapatre, CEO of Cluematrix Technologies.",
    img: webp("post-2026-02-04-a"),
    alt: "The crew with guests after ECOTHON, in front of the event board",
    w: 640, h: 440,
  },
  {
    date: "19 January 2026",
    title: "Technofrenzy 3.0: Shadows of Hollywood",
    text: "The flagship event, three acts in: Lights Out & Logic On, Ultimate Bid Battle, and Fast & Furious, a code circuit.",
    img: webp("post-2026-01-technofrenzy"),
    alt: "The crew with a giant ACM letter cut-out at Technofrenzy 3.0",
    w: 640, h: 440,
  },
  {
    date: "15–24 December 2025",
    title: "ACM Winter School: Digital Twins",
    text: "Hosted at RBU for fifty students selected across the country, with experts from TCS Research, IIT Bombay, IIT Delhi and Monash University. Covered by Tarun Bharat and Navrashtra.",
    img: webp("post-2025-12-winter"),
    alt: "Faculty and guests at the head table during the ACM Winter School 2025 inauguration",
    w: 640, h: 440,
  },
];

function Header() {
  return (
    <header className="nav">
      <div className="wrap nav__row">
        <a className="brand" href="./">
          <img className="brand__logo" src="media/acm-logo-200.png" alt="" width={34} height={34} />
          <span className="brand__word">
            <strong>ACM RBU</strong>
            <span>Student Chapter</span>
          </span>
        </a>
        <nav className="nav__links" aria-label="Sections">
          <a href="#record">Record</a>
          <a href="#work">What we run</a>
          <a href="#events">Events</a>
          <a href="#crew">Crew</a>
        </nav>
        <nav className="modes" aria-label="Page style">
          <a className="modes__btn" href="./" aria-current="page">Classic</a>
          <a className="modes__btn" href="/next/">City fold</a>
          <a className="modes__btn" href="/professional/">Professional</a>
        </nav>
        <a className="btn btn--primary btn--sm" href="#join">Join</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__pin">
        <div className="wrap hero__inner">
          <p className="dateline">
            <span>Established 18 October 2018</span>
            <span className="dateline__end">Session 2026–27</span>
          </p>
          <div className="hero__copy">
            <h1>Where computing is built, not just studied.</h1>
            <p className="hero__lead">
              The ACM student chapter at Ramdeobaba University, Nagpur. Eight years of workshops,
              hackathons and late-night builds, run by students for students.
            </p>
            <div className="hero__cta">
              <a className="btn btn--primary" href="#join">Join the chapter</a>
              <a className="btn btn--quiet" href="#record">See the record</a>
            </div>
          </div>
          <div className="stage-wrap">
            <canvas className="stage-glow" data-glow aria-hidden="true" />
            <canvas className="stage" data-stage aria-hidden="true" />
            <img
              className="stage-poster"
              src="media/board-poster.jpg"
              alt="The chapter's mark drawn as a field of blue ink glyphs: three stacked plates turning into a cube and then into the ACM chevron."
              width={2400}
              height={1600}
            />
            <div className="steps" role="group" aria-label="Choose a form of the mark">
              <button className="steps__btn" type="button" data-form="0" aria-pressed="true"><span className="steps__n">01</span>Plates</button>
              <button className="steps__btn" type="button" data-form="1" aria-pressed="false"><span className="steps__n">02</span>Frame</button>
              <button className="steps__btn" type="button" data-form="2" aria-pressed="false"><span className="steps__n">03</span>Chevron</button>
            </div>
            <p className="steps__caption" data-form-caption="" aria-live="polite">Three stacked plates — the mark lying flat.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Record() {
  return (
    <section className="sect" id="record">
      <div className="wrap">
        <header className="sect__head">
          <h2>The record</h2>
          <p className="sect__note">Six numbers from the chapter's own file. Nothing rounded up.</p>
        </header>
        <ol className="stats">
          {STATS.map((s) => (
            <li key={s.title}>
              <span className="stats__n">{s.n}</span>
              <div className="stats__body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Programmes() {
  return (
    <section className="sect" id="work">
      <div className="wrap">
        <header className="sect__head">
          <h2>What we run</h2>
          <p className="sect__note">Five program lines, each with the last thing it actually did.</p>
        </header>
        <ul className="grid6">
          {PROGRAMMES.map((p) => (
            <li key={p.n} className={p.n === "P6" ? "grid6__open" : undefined}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              {p.latest ? <p className="grid6__last"><span className="latest">Latest:</span> {p.latest}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Roll() {
  const photos = [
    ["post-2026-02-04-c", "Students filling the hall during ECOTHON"],
    ["post-2026-02-04-d", "Two students presenting their team's idea on stage at ECOTHON"],
    ["post-2026-10-11-c", "Students working at lab machines during the Technical Interview Readiness Program"],
    ["post-2026-02-04-b", "A memento presented at the front of the hall, with the ECOTHON boards behind"],
    ["post-2026-02-04-e", "Judges and organisers at the front of the hall during ECOTHON"],
  ];
  return (
    <section className="roll" aria-label="Photos from the chapter's events">
      <ul className="roll__strip">
        {photos.map(([stem, alt]) => {
          const img = webp(stem);
          return (
            <li key={stem}>
              <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 640px) 74vw, 30vw" alt={alt} width={640} height={400} loading="lazy" decoding="async" />
            </li>
          );
        })}
      </ul>
      <p className="roll__note">ECOTHON and the Technical Interview Readiness Program, from the chapter's own photos.</p>
    </section>
  );
}

function Events() {
  return (
    <section className="sect" id="events">
      <div className="wrap">
        <header className="sect__head">
          <h2>Recent events</h2>
          <p className="sect__note">The last five things the chapter ran, from its own announcements.</p>
        </header>
        <ul className="log">
          {EVENTS.map((e) => (
            <li className="log__item" key={e.title}>
              <p className="log__date">{e.date}</p>
              <div className="log__body">
                <h3>{e.title}</h3>
                <p>{e.text}{e.link ? <><a href={e.link}>{e.linkText}</a>.</> : null}</p>
              </div>
              <img src={e.img.src} srcSet={e.img.srcSet} sizes="(max-width: 1023px) 100vw, 46vw" alt={e.alt} width={e.w} height={e.h} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
        <p className="events__more"><a href="/professional/events/">Read the full event reports</a></p>
      </div>
    </section>
  );
}

function Crew() {
  return (
    <section className="sect sect--crew" id="crew">
      <div className="wrap">
        <header className="sect__head">
          <h2>The crew</h2>
          <p className="sect__note">Two faculty coordinators on the university record, and the students who do the work.</p>
        </header>
        <ul className="people">
          <li>
            <img src="/next/faculty/devishree-naidu.jpg" alt="Dr. Devishree Naidu" width={180} height={220} loading="lazy" decoding="async" />
            <h3>Dr. Devishree Naidu</h3><p>Faculty coordinator</p>
          </li>
          <li>
            <img src="/next/faculty/dhanashree-junghare.jpg" alt="Prof. Dhanashree Junghare" width={180} height={220} loading="lazy" decoding="async" />
            <h3>Prof. Dhanashree Junghare</h3><p>Faculty coordinator</p>
          </li>
          <li>
            <h3>The student crew</h3>
            <p>Students run sessions, sponsorships, media and the events on this page.</p>
            <p className="people__more"><a href="/professional/team/">Meet the 2026-27 crew</a></p>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section className="sect sect--join" id="join">
      <div className="wrap join">
        <div className="join__say">
          <h2>Come build with us.</h2>
          <p className="join__note">The chapter is students. Turn up to a workshop, pitch an event, or write the first line of the next thing we ship.</p>
        </div>
        <a className="join__mail" href="mailto:info@rbustudentchapter.acm.org">info@rbustudentchapter.acm.org</a>
        <div className="join__links">
          <a className="join__text" href="https://www.instagram.com/acm_rbu/" rel="noopener noreferrer" target="_blank">@acm_rbu on Instagram</a>
          <a className="join__text" href="https://www.linkedin.com/company/acm-rbu-student-chapter" rel="noopener noreferrer" target="_blank">The chapter on LinkedIn</a>
          <a className="join__text" href="https://discord.com/channels/1424409163370594446/1424409164209197170" rel="noopener noreferrer" target="_blank">The chapter on Discord</a>
          <a className="join__text" href="tel:+918668253437">+91 8668253437</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__grid">
        <div className="foot__brand">
          <img src="media/acm-logo-200.png" alt="" width={38} height={38} />
          <p>ACM RBU Student Chapter<br /> Association for Computing Machinery<br /> Ramdeobaba University, Nagpur</p>
        </div>
        <nav className="foot__col" aria-label="Sections">
          <a href="#record">Record</a><a href="#work">What we run</a><a href="#events">Events</a><a href="#crew">Crew</a><a href="#join">Join</a>
        </nav>
        <nav className="foot__col" aria-label="Elsewhere">
          <a href="https://www.acm.org" rel="noopener" target="_blank">ACM</a>
          <a href="https://in.linkedin.com/company/indiaacm" rel="noopener" target="_blank">ACM India</a>
          <a href="https://acm-prajwalan.vercel.app/" rel="noopener" target="_blank">Prajwalan</a>
          <a href="https://rbunagpur.in/computer-science-engineering-and-emerging-technologies/acm/" rel="noopener" target="_blank">The university record</a>
        </nav>
        <nav className="foot__col" aria-label="Detail pages">
          <p className="foot__colname">Detail pages</p>
          <a href="/professional/about/">About</a><a href="/professional/domains/">Domains</a><a href="/professional/events/">Events</a><a href="/professional/team/">Team</a><a href="/professional/contact/">Contact</a>
        </nav>
      </div>
      <div className="wrap foot__legal">
        <span>© 2026 ACM RBU Student Chapter</span>
        <span>Assembled by the student crew.</span>
      </div>
    </footer>
  );
}

export default function ClassicPage() {
  useThemeScripts(scripts);
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Record />
        <Programmes />
        <Roll />
        <Events />
        <Crew />
        <Join />
      </main>
      <Footer />
    </>
  );
}
