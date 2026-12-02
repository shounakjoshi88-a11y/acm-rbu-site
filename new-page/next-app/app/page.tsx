import Experience from "@/components/Experience";

export default function Home() {
  return (
    <>
      <a className="skip" href="#record">
        Skip to the record
      </a>

      <Experience />

      <div className="chapters">
        <section className="chapter chapter--hero" id="top" aria-labelledby="hero-title">
          <div className="chapter__panel">
            <p className="dateline">
              <span>Established 18 October 2018</span>
              <span>Session 2026–27</span>
            </p>
            <h1 id="hero-title">Where computing is built, not just studied.</h1>
            <p className="chapter__note">
              The ACM student chapter at Ramdeobaba University, Nagpur. Eight years of workshops,
              hackathons and late-night builds, run by students for students.
            </p>
            <p className="hero__cta">
              <a className="btn" href="#join">
                Join the chapter
              </a>
              <a className="hero__next" href="#record">
                See the record
              </a>
            </p>
          </div>
        </section>

        <section className="chapter" id="record" aria-labelledby="record-title">
          <div className="chapter__panel">
            <p className="chapter__eyebrow">The chapter's own file</p>
            <h2 id="record-title">The record</h2>
            <p className="chapter__note">Six numbers from the chapter&apos;s own file. Nothing rounded up.</p>
            <ol className="stats">
              <li>
                <b>1300</b>
                <div>
                  <h3>INNOVANZA&apos;25</h3>
                  <p>Participants in the national project competition, 14 May 2025.</p>
                </div>
              </li>
              <li>
                <b>300</b>
                <div>
                  <h3>AICWiC 2020</h3>
                  <p>Delegates at ACM India&apos;s celebration of women in computing, 5 September 2020.</p>
                </div>
              </li>
              <li>
                <b>629</b>
                <div>
                  <h3>One session</h3>
                  <p>Students in a single sitting for Essential Platforms for CSE, 28 November 2024.</p>
                </div>
              </li>
              <li>
                <b>350</b>
                <div>
                  <h3>Dr. Aditya Abhyankar</h3>
                  <p>In the hall for the ACM Distinguished Speaker, 14 May 2025.</p>
                </div>
              </li>
              <li>
                <b>50</b>
                <div>
                  <h3>Winter School</h3>
                  <p>Students selected nationally for Digital Twins, hosted at RBU, December 2025.</p>
                </div>
              </li>
              <li>
                <b>18</b>
                <div>
                  <h3>The crew</h3>
                  <p>Students who run the chapter right now, per its LinkedIn roster.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="chapter" id="work" aria-labelledby="work-title">
          <div className="chapter__panel">
            <p className="chapter__eyebrow">Programme lines</p>
            <h2 id="work-title">What we run</h2>
            <p className="chapter__note">Five program lines, each with the last thing it actually did.</p>
            <ul className="lines">
              <li>
                <span className="lines__n" aria-hidden="true">P1</span>
                <div>
                  <h3>Workshops and bootcamps</h3>
                  <p>Hands-on learning in AI/ML, cybersecurity, web development and open source.</p>
                  <p className="lines__last">Latest: Fundamentals of Deep Learning with NVIDIA, March 2024.</p>
                </div>
              </li>
              <li>
                <span className="lines__n" aria-hidden="true">P2</span>
                <div>
                  <h3>Hackathons and contests</h3>
                  <p>Competitive programming that sharpens how you think under a clock.</p>
                  <p className="lines__last">Latest: Prajwalan, a DSA contest with ₹12,000 in prizes, October 2025.</p>
                </div>
              </li>
              <li>
                <span className="lines__n" aria-hidden="true">P3</span>
                <div>
                  <h3>Talks and guest lectures</h3>
                  <p>Sessions with engineers, alumni and researchers who do the work.</p>
                  <p className="lines__last">Latest: a principal engineer at Autodesk on cracking MNC interviews, March 2025.</p>
                </div>
              </li>
              <li>
                <span className="lines__n" aria-hidden="true">P4</span>
                <div>
                  <h3>Research and paper writing</h3>
                  <p>Academic writing, and sending students to conferences and journals.</p>
                  <p className="lines__last">Latest: the ACM Winter School on Digital Twins, December 2025.</p>
                </div>
              </li>
              <li>
                <span className="lines__n" aria-hidden="true">P5</span>
                <div>
                  <h3>Tech for good</h3>
                  <p>Technology pointed at problems outside the campus gate.</p>
                  <p className="lines__last">Latest: ECOTHON, the sustainability hackathon with REEF RBU.</p>
                </div>
              </li>
              <li className="lines__open">
                <span className="lines__n" aria-hidden="true">P6</span>
                <div>
                  <h3>Something new</h3>
                  <p>An empty slot this year&apos;s crew hasn&apos;t filled yet. It usually goes to whoever asks first.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="chapter" id="events" aria-labelledby="events-title">
          <div className="chapter__panel">
            <p className="chapter__eyebrow">From our announcements</p>
            <h2 id="events-title">Recent events</h2>
            <p className="chapter__note">The last five things the chapter ran, from its own announcements.</p>
            <ul className="log">
              <li>
                <time>October 2026</time>
                <div>
                  <h3>Technical Interview Readiness Program</h3>
                  <p>
                    Crew members invigilated the HackerRank skill-assessment round of this
                    placement-readiness program, with Lambence Pvt. Ltd. and the CDPC Cell.
                  </p>
                </div>
              </li>
              <li>
                <time>2026</time>
                <div>
                  <h3>ECOTHON — Code for a Greener Tomorrow</h3>
                  <p>
                    A sustainability hackathon with REEF RBU: environment-first problem statements,
                    judged by Hemant Barapatre, CEO of Cluematrix Technologies.
                  </p>
                </div>
              </li>
              <li>
                <time>15–24 December 2025</time>
                <div>
                  <h3>ACM Winter School: Digital Twins</h3>
                  <p>
                    Hosted at RBU for fifty students selected across the country, with experts from
                    TCS Research, IIT Bombay, IIT Delhi and Monash University. Covered by Tarun Bharat
                    and Navrashtra.
                  </p>
                </div>
              </li>
              <li>
                <time>12 October 2025</time>
                <div>
                  <h3>Prajwalan — ignition of ideas</h3>
                  <p>
                    The chapter&apos;s Diwali DSA contest on Unstop: two hours, certificates from ACM.
                    It has its own site,{" "}
                    <a href="https://acm-prajwalan.vercel.app/" rel="noopener" target="_blank">
                      acm-prajwalan.vercel.app
                    </a>
                    .
                  </p>
                </div>
              </li>
              <li>
                <time>2025–26 session</time>
                <div>
                  <h3>Technofrenzy 3.0 — Shadows of Hollywood</h3>
                  <p>
                    The flagship event, three acts in: Lights Out &amp; Logic On, Ultimate Bid Battle,
                    and Fast &amp; Furious, a code circuit.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="chapter" id="crew" aria-labelledby="crew-title">
          <div className="chapter__panel">
            <p className="chapter__eyebrow">Faculty and students</p>
            <h2 id="crew-title">The crew</h2>
            <p className="chapter__note">
              Two faculty coordinators on the university record, and eighteen students who do the work.
            </p>
            <ul className="crew">
              <li>
                <h3>Dr. Devishree Naidu</h3>
                <p>Faculty coordinator</p>
              </li>
              <li>
                <h3>Prof. Dhanashree Junghare</h3>
                <p>Faculty coordinator</p>
              </li>
              <li>
                <h3>The student crew</h3>
                <p>
                  Eighteen members run sessions, sponsorships, media and the events on this page. The
                  full roster goes up when the crew page ships.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section className="chapter chapter--join" id="join" aria-labelledby="join-title">
          <div className="chapter__panel">
            <p className="chapter__eyebrow">Get in touch</p>
            <h2 id="join-title">Come build with us.</h2>
            <p className="chapter__note">
              The chapter is students. Turn up to a workshop, pitch an event, or write the first line of
              the next thing we ship.
            </p>
            <a className="join__mail" href="mailto:info@rbustudentchapter.acm.org">
              info@rbustudentchapter.acm.org
            </a>
            <p className="join__links">
              <a href="https://www.instagram.com/acm_rbu/" rel="noopener" target="_blank">
                @acm_rbu on Instagram
              </a>
              <a href="https://www.linkedin.com/company/acm-rbu-student-chapter" rel="noopener" target="_blank">
                The chapter on LinkedIn
              </a>
            </p>
          </div>
        </section>
      </div>

      <footer className="foot">
        <div className="foot__grid">
          <div className="foot__brand">
            <p>
              ACM RBU Student Chapter
              <br />
              Association for Computing Machinery
              <br />
              Ramdeobaba University, Nagpur
            </p>
          </div>
          <nav className="foot__col" aria-label="Sections">
            <a href="#record">Record</a>
            <a href="#work">What we run</a>
            <a href="#events">Events</a>
            <a href="#crew">Crew</a>
            <a href="#join">Join</a>
          </nav>
          <nav className="foot__col" aria-label="Elsewhere">
            <a href="https://www.acm.org" rel="noopener" target="_blank">ACM</a>
            <a href="https://in.linkedin.com/company/indiaacm" rel="noopener" target="_blank">ACM India</a>
            <a href="https://acm-prajwalan.vercel.app/" rel="noopener" target="_blank">Prajwalan</a>
            <a
              href="https://rbunagpur.in/computer-science-engineering-and-emerging-technologies/acm/"
              rel="noopener"
              target="_blank"
            >
              The university record
            </a>
          </nav>
          <div className="foot__col foot__col--soon">
            <p>Still being wired up</p>
            <span>Events archive</span>
            <span>Gallery</span>
            <span>Crew page</span>
          </div>
        </div>
        <div className="foot__legal">
          <span>© 2026 ACM RBU Student Chapter</span>
          <span>Assembled by the student crew.</span>
        </div>
      </footer>
    </>
  );
}
