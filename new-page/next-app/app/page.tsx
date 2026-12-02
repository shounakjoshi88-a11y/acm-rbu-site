import Experience from "@/components/Experience";
import Journey from "@/components/Journey";

/* Content from the official RBU ACM site at acm-official-website-plum.vercel.app.
   Names, roles, dates, questions and answers are kept as published there. */
const PILLARS = [
  {
    title: "Innovation",
    text: "Driving breakthrough ideas through hackathons, workshops, and collaborative projects. We encourage creative problem-solving and push the boundaries of technology.",
  },
  {
    title: "Leadership",
    text: "Developing the next generation of tech leaders through mentorship programs, speaker sessions, and hands-on experience in managing technical communities.",
  },
  {
    title: "Networking",
    text: "Building lasting connections with industry professionals, alumni, and peers. Access exclusive opportunities and expand your professional network globally.",
  },
];

const OFFICIAL_EVENTS = [
  { date: "28 January", title: "ACM × REEF Collaboration", text: "Industry-academia collaboration event with Reef." },
  { date: "20 January", title: "Installation Ceremony", text: "Celebrating Student Leadership and New Beginnings." },
  { date: "19 January", title: "Technofrenzy 3.0", text: "Flagship ACM RBU technical fest." },
  { date: "15 December", title: "Winter School", text: "Winter training school on tech." },
  { date: "12 November", title: "Crib Meetup", text: "Community networking meetup." },
  { date: "25 September", title: "Robotics Workshop", text: "Hands-on robotics workshop." },
  { date: "23 August", title: "JugNgp", text: "Java User Group community meetup." },
  { date: "17 January", title: "Technofrenzy 2.0", text: "Flagship ACM RBU technical fest." },
];

const TEAM = [
  {
    group: "Lead Office Bearers",
    note: "The core leadership driving our vision forward",
    people: [
      { name: "Prathamesh Ghodmare", role: "Vice President", branch: "Data Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/prathamesh.jpeg" },
      { name: "Anuj Parwal", role: "Secretary", branch: "AIML", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Anuj-Parwal.jpeg" },
      { name: "Arya Shamka", role: "Joint Secretary", branch: "Data Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Arya-Shamka.jpg" },
      { name: "Sarthak Rathi", role: "Treasurer", branch: "Data Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Sarthak-Rathi.jpeg" },
      { name: "Mohammed Tailor", role: "Web Operational Lead", branch: "AIML", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Mohammed-Tailor-1-1.jpg" },
    ],
  },
  {
    group: "Technical Team",
    note: "Driving innovation through workshops and technical projects",
    people: [
      { name: "Ramharsh Dandekar", role: "Technical Lead", branch: "AIML", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Ramharsh-Sanjay-Dandekar-1.jpg" },
      { name: "Aditya Kayasth", role: "Technical Co-Lead", branch: "Data Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Aditya_Kayasth-1.jpg" },
    ],
  },
  {
    group: "Event Management",
    note: "Organizing memorable experiences for our community",
    people: [
      { name: "Priyal Khandelwal", role: "Event Lead", branch: "Data Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Priyal_Khandelwal-scaled.jpg" },
      { name: "Anish Hedau", role: "Joint Event Head", branch: "Data Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Anish-Hedau-2.png" },
    ],
  },
  {
    group: "Graphics & Design",
    note: "Creating visual identity and digital assets",
    people: [
      { name: "Yash Dhayal", role: "Graphic Lead", branch: "Information Technology", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Yash_Dhayal-1.jpg" },
      { name: "Himani Goenka", role: "Digital Media Head", branch: "Information Technology", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Himani-Goenka-min.png" },
      { name: "Om Charjan", role: "Joint Digital Media Head", branch: "Information Technology", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Om-Charjan-1-scaled.jpg" },
    ],
  },
  {
    group: "Publicity & Outreach",
    note: "Spreading the word and building connections",
    people: [
      { name: "Vedant Siraskar", role: "Publicity Head", branch: "Data Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/IMG-_20250815.jpg" },
      { name: "Swapnil Patil", role: "Joint Publicity Head", branch: "Data Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Swapnil-patil-1.jpg" },
      { name: "Siddhi Gangan", role: "Joint Content Writer", branch: "Computer Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Siddhi-Gangan-1.jpg" },
    ],
  },
  {
    group: "Management",
    note: "The student handling and management",
    people: [
      { name: "Aditya Pandey", role: "Executive Member", branch: "Data Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Aditya_Pandey-scaled.jpeg" },
      { name: "Himanshu Madan", role: "Public Relation Head", branch: "Computer Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Himanshu-Madan-1-1-scaled.jpg" },
      { name: "Nishi Singh", role: "Associate Editor", branch: "AIML", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Nishi-.webp" },
      { name: "Bhakti Chandak", role: "Student Development Head", branch: "Computer Science", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Bhakti-chandak-1-1.jpg" },
      { name: "Devyansh Patle", role: "Hospitality Head", branch: "Information Technology", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Devyansh.jpeg" },
    ],
  },
  {
    group: "Members",
    note: "The wider chapter community",
    people: [
      { name: "Anuj Agrawal", role: "Member", branch: "AIML", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Anuj-agarwal.jpeg" },
      { name: "Nishant Tekdiwal", role: "Member", branch: "Information Technology", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/Nishant-tekdiwal.jpeg" },
      { name: "Prathamesh Chikkali", role: "Member", branch: "AIML", photo: "https://rbustudentchapter.acm.org/blog/wp-content/uploads/2026/01/prathamesh-chik.jpeg" },
    ],
  },
];

const FAQS = [
  {
    q: "What is ACM RBU Student Chapter?",
    intro: "ACM RBU Student Chapter is the official student chapter of the Association for Computing Machinery at RBU University. We are a community of technology enthusiasts dedicated to advancing computing as a science and profession. Our chapter provides students with opportunities to learn, grow, and network through workshops, hackathons, seminars, and collaborative projects with industry professionals.",
    points: [],
  },
  {
    q: "How can I become a member?",
    intro: "Campus Interviews are held. By giving this interview and qualifying successfully you can be a part of our chapter. Benefits of membership include:",
    points: [
      "Access to exclusive workshops and training sessions",
      "Priority registration for events and hackathons",
      "Networking opportunities with industry professionals",
      "Resume building through leadership positions",
      "Access to ACM Digital Library resources",
    ],
  },
  {
    q: "Are there any membership fees?",
    intro: "Basic membership to ACM RBU Student Chapter is FREE for all students. However, we encourage members to also join the international ACM organization for additional benefits.",
    points: [],
  },
  {
    q: "What kind of events do you organize?",
    intro: "We organize a diverse range of events throughout the academic year:",
    points: [
      "Workshops: Hands-on training on technologies like web development, AI/ML, cloud computing, etc.",
      "Hackathons: 24-48 hour coding marathons with prizes and mentorship",
      "Guest Lectures: Industry experts sharing insights and career guidance",
      "Coding Competitions: Test your skills in competitive programming",
      "Study Groups: Collaborative learning sessions on various tech topics",
      "Networking Events: Connect with alumni and industry professionals",
    ],
  },
  {
    q: "Do I need to be a Computer Science student to join?",
    intro: "Absolutely not! ACM RBU welcomes students from ALL majors and backgrounds. Whether you are a computer science student or a student from any branch you can be a member of our group. We believe that technology intersects with every field, and diverse perspectives make our community stronger. Many of our successful members come from non-CS backgrounds!",
    points: [],
  },
  {
    q: "How can I get involved beyond attending events?",
    intro: "There are many ways to actively contribute to ACM RBU:",
    points: [
      "Join one of our teams (Technical, Events, Design, Publicity, Digital Media, Content)",
      "Lead or mentor in workshops and study groups",
      "Apply for leadership positions during annual elections",
      "Contribute to chapter projects and initiatives",
      "Help organize events and hackathons",
      "Create content for our blog and social media",
    ],
  },
  {
    q: "How can I stay updated about upcoming events?",
    intro: "Stay connected with us through multiple channels:",
    points: [
      "Follow us on Instagram and LinkedIn",
      "Join our WhatsApp/Discord community groups",
      "Subscribe to our newsletter for weekly updates",
    ],
    outro: "We announce all events at least 2 weeks in advance to give everyone time to register and prepare.",
  },
] as Array<{ q: string; intro: string; points: string[]; outro?: string }>;

export default function Home() {
  return (
    <>
      <a className="skip" href="#record">
        Skip to the record
      </a>

      <Experience />

      <div className="chapters">
        <Journey />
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

        <section className="chapter" id="mission" aria-labelledby="mission-title">
          <div className="chapter__panel">
            <p className="chapter__eyebrow">Our mission</p>
            <h2 id="mission-title">Empowering Future Tech Leaders</h2>
            <p className="chapter__note">
              Our mission is to promote innovation, leadership, and technical excellence among
              students in computing through practical learning and academic-industry collaboration.
            </p>
            <ul className="pillars">
              {PILLARS.map((pillar) => (
                <li key={pillar.title}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="chapter" id="about" aria-labelledby="about-title">
          <div className="chapter__panel">
            <p className="chapter__eyebrow">About</p>
            <h2 id="about-title">About RBU ACM</h2>
            <p className="chapter__note">
              The Association for Computing Machinery (ACM) Student Chapter at Ramdeobaba University
              is a dynamic and vibrant community that brings together students passionate about
              computing and technology. As an officially recognized student chapter of the global ACM
              organization, it fosters innovation, collaboration, and leadership among its members.
            </p>
            <p className="chapter__note">
              The chapter serves as a platform for learning, networking, and professional growth
              through student driven initiatives. Its vision is to inspire and empower students to
              become future leaders in computer science and information technology. By providing
              exposure to cutting edge research, hands on learning experiences, and community
              engagement, ACM RBU nurtures technical excellence.
            </p>
            <p className="chapter__note">
              The chapter actively promotes interest in computer science and allied disciplines. It
              encourages student led technical events, workshops, and hackathons to enhance practical
              skills. Additionally, ACM RBU bridges the gap between academia and industry through
              expert talks, panel discussions, and industry interactions.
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
                  <p className="lines__last"><span className="latest">Latest:</span> Fundamentals of Deep Learning with NVIDIA, March 2024.</p>
                </div>
              </li>
              <li>
                <span className="lines__n" aria-hidden="true">P2</span>
                <div>
                  <h3>Hackathons and contests</h3>
                  <p>Competitive programming that sharpens how you think under a clock.</p>
                  <p className="lines__last"><span className="latest">Latest:</span> Prajwalan, a DSA contest with ₹12,000 in prizes, October 2025.</p>
                </div>
              </li>
              <li>
                <span className="lines__n" aria-hidden="true">P3</span>
                <div>
                  <h3>Talks and guest lectures</h3>
                  <p>Sessions with engineers, alumni and researchers who do the work.</p>
                  <p className="lines__last"><span className="latest">Latest:</span> a principal engineer at Autodesk on cracking MNC interviews, March 2025.</p>
                </div>
              </li>
              <li>
                <span className="lines__n" aria-hidden="true">P4</span>
                <div>
                  <h3>Research and paper writing</h3>
                  <p>Academic writing, and sending students to conferences and journals.</p>
                  <p className="lines__last"><span className="latest">Latest:</span> the ACM Winter School on Digital Twins, December 2025.</p>
                </div>
              </li>
              <li>
                <span className="lines__n" aria-hidden="true">P5</span>
                <div>
                  <h3>Tech for good</h3>
                  <p>Technology pointed at problems outside the campus gate.</p>
                  <p className="lines__last"><span className="latest">Latest:</span> ECOTHON, the sustainability hackathon with REEF RBU.</p>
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
            <h3 className="subhead" id="official-events-title">From the chapter site</h3>
            <p className="chapter__note">
              Event showcase from the official RBU ACM site for the 2025-26 session.
            </p>
            <ul className="log" aria-labelledby="official-events-title">
              {OFFICIAL_EVENTS.map((event) => (
                <li key={event.title}>
                  <time>{event.date}</time>
                  <div>
                    <h3>{event.title}</h3>
                    <p>{event.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="chapter__note">
              No upcoming events at the time of publishing. Stay tuned for updates.
            </p>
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
                  full roster from the chapter site is listed in the team section below.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section className="chapter" id="team" aria-labelledby="team-title">
          <div className="chapter__panel">
            <p className="chapter__eyebrow">The people behind ACM RBU</p>
            <h2 id="team-title">Meet Our Team</h2>
            <p className="chapter__note">
              Our dedicated team of passionate individuals working together to build a thriving tech
              community. The names and roles below come from the official chapter site.
            </p>
            <div className="teams">
              {TEAM.map((group, groupIndex) => (
                <section className="team-group" key={group.group} aria-labelledby={`team-${groupIndex}`}>
                  <h3 id={`team-${groupIndex}`}>{group.group}</h3>
                  <p className="team-group__note">{group.note}</p>
                  <ul className="people">
                    {group.people.map((person) => (
                      <li key={person.name}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={person.photo} alt="" width="72" height="72" loading="lazy" />
                        <div>
                          <h4>{person.name}</h4>
                          <p>{person.role}</p>
                          <p className="people__branch">{person.branch}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="chapter" id="faq" aria-labelledby="faq-title">
          <div className="chapter__panel">
            <p className="chapter__eyebrow">Questions</p>
            <h2 id="faq-title">Frequently Asked Questions</h2>
            <p className="chapter__note">
              Got questions? We have answers. Find everything you need to know about ACM RBU
              membership and activities.
            </p>
            <div className="faqs">
              {FAQS.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.intro}</p>
                  {faq.points.length > 0 && (
                    <ul>
                      {faq.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {faq.outro && <p>{faq.outro}</p>}
                </details>
              ))}
            </div>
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
              <a href="https://discord.com/channels/1424409163370594446/1424409164209197170" rel="noopener" target="_blank">
                The chapter on Discord
              </a>
            </p>
            <p className="join__contact">
              <a href="tel:+918668253437">+91 8668253437</a>
              <span>Ramdeobaba University, Nagpur</span>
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
            <a href="#mission">Mission</a>
            <a href="#about">About</a>
            <a href="#record">Record</a>
            <a href="#work">What we run</a>
            <a href="#events">Events</a>
            <a href="#crew">Crew</a>
            <a href="#team">Team</a>
            <a href="#faq">FAQ</a>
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
            <p>Chapter channels</p>
            <a href="https://www.instagram.com/acm_rbu/" rel="noopener" target="_blank">Instagram</a>
            <a href="https://www.linkedin.com/company/acm-rbu-student-chapter" rel="noopener" target="_blank">LinkedIn</a>
            <a href="https://discord.com/channels/1424409163370594446/1424409164209197170" rel="noopener" target="_blank">Discord</a>
            <a href="tel:+918668253437">+91 8668253437</a>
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
