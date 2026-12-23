
import { useState } from "react";
import "./App.css";

const projects = [
  {
    title: "StudyFlow AI",
    category: "FULL-STACK · AI STUDY PLANNER",
    description:
      "A full-stack smart study planner with authentication, personalized study sessions, progress analytics and a separate AI/ML service for learning insights and completion prediction.",
    image: "/projects/studyflow-dashboard.png",
    tags: ["React", "Node.js", "MongoDB", "FastAPI", "Scikit-learn"],
    github: "https://github.com/kukatireshmitha986-create/StudyFlow-AI-Smart-Planner",
    featured: true,
    number: "01",
  },
  {
    title: "FinSight AI",
    category: "DATA ANALYTICS · FINTECH",
    description:
      "A personal finance advisor for transaction tracking, expense analysis, budget planning and goal monitoring, with interactive visualizations and prediction-oriented features.",
    image: "/projects/finsight-dashboard.png",
    tags: ["Python", "Pandas", "Streamlit", "SQLite", "Plotly"],
    github: "https://github.com/kukatireshmitha986-create/FinSightAI",
    number: "02",
  },
  {
    title: "TaskFlow Pro",
    category: "FULL-STACK · PRODUCTIVITY",
    description:
      "A task-management application with a structured backend API, organized workflows and interactive API documentation.",
    image: "/projects/taskflow-swagger.png",
    tags: ["React", "Node.js", "Express", "REST API"],
    github: "https://github.com/kukatireshmitha986-create/TaskFlow-Pro",
    live: "https://taskflow-pro-60ta.onrender.com/api-docs",
    number: "03",
  },
  {
    title: "Waste Classification",
    category: "DEEP LEARNING · COMPUTER VISION",
    description:
      "An image-classification project exploring automated waste-category recognition through a deep-learning workflow.",
    image: "/projects/waste-classifier.png",
    secondaryImage: "/projects/waste-confusion-matrix.png",
    tags: ["Python", "CNN", "Deep Learning", "Computer Vision"],
    github: "https://github.com/kukatireshmitha986-create/Waste-Classification-DL",
    number: "04",
  },
  {
    title: "Heart Disease EDA",
    category: "EXPLORATORY DATA ANALYSIS",
    description:
      "An interactive dashboard exploring heart-disease data through visualizations, variable relationships and correlation analysis.",
    image: "/projects/eda-dashboard.png",
    tags: ["Python", "Pandas", "Plotly", "Streamlit"],
    github: "https://github.com/kukatireshmitha986-create/EDA_Project",
    number: "05",
  },
  {
    title: "Stock Market Analytics",
    category: "DATA ANALYTICS · MARKETS",
    description:
      "An analytics project focused on exploring historical stock-market data and communicating trends through visual dashboards.",
    image: "/projects/stock-dashboard.png",
    tags: ["Python", "Pandas", "Data Visualization"],
    github: "https://github.com/kukatireshmitha986-create/Stock_Project",
    number: "06",
  },
  {
    title: "PhonePe Pulse Analytics",
    category: "DATA ANALYTICS · FINTECH",
    description:
      "An analysis of PhonePe transaction and user activity data from 2018–2022, exploring digital payment trends and regional patterns across 51,442 records.",
    image: "/projects/phonepay-dashboard.png",
    tags: ["Python", "Data Analysis", "Visualization"],
    github: "https://github.com/kukatireshmitha986-create/PhonePe-Pulse-Analytics",
    number: "07",
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    description: "Languages and programming foundations",
    icon: "⌘",
    skills: ["Python", "SQL", "Java (Basic)", "JavaScript"],
  },
  {
    number: "02",
    title: "Data Analytics & BI",
    description: "Working with data and communicating insights",
    icon: "▥",
    skills: [
      "Microsoft Excel",
      "Power BI",
      "Pandas",
      "NumPy",
      "EDA",
      "Plotly",
      "Streamlit",
    ],
  },
  {
    number: "03",
    title: "AI & Machine Learning",
    description: "Exploring intelligent systems and models",
    icon: "✳",
    skills: [
      "Scikit-learn",
      "Machine Learning",
      "Deep Learning",
      "CNN",
      "Predictive Analytics",
      "Computer Vision",
    ],
  },
  {
    number: "04",
    title: "Development & Tools",
    description: "Building, testing and managing applications",
    icon: "⌘",
    skills: [
      "HTML",
      "CSS",
      "React",
      "Node.js",
      "FastAPI",
      "MongoDB",
      "SQLite",
      "GitHub",
    ],
  },
];

const certificates = [
  {
    number: "01",
    title: "Python for Data Science",
    issuer: "NPTEL",
    result: "Elite · 78%",
    category: "Data Science",
    featured: true,
  },
  {
    number: "02",
    title: "Introduction to Internet of Things",
    issuer: "NPTEL",
    result: "Elite · 87%",
    category: "Internet of Things",
  },
  {
    number: "03",
    title: "AI for Beginners",
    issuer: "HP LIFE · HP Foundation",
    result: "Certificate",
    category: "Artificial Intelligence",
  },
  {
    number: "04",
    title: "Python Skill Up",
    issuer: "GeeksforGeeks",
    result: "Certificate",
    category: "Programming",
  },
  {
    number: "05",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    result: "Job Simulation",
    category: "Data Analytics",
  },
  {
    number: "06",
    title: "Excel Certification",
    issuer: "Microsoft Excel",
    result: "Certificate",
    category: "Excel & Productivity",
  },
];

const navigation = [
  ["About", "about"],
  ["Education", "education"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Certificates", "certificates"],
  ["Achievements", "achievements"],
  ["Contact", "contact"],
];

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="section-heading">
      <div className="heading-topline">
        <span className="eyebrow">{eyebrow}</span>
        {number && <span className="heading-number">{number}</span>}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">KR</span>
          <span className="brand-name">
            Kukati <b>Reshmitha</b>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a
            className="nav-resume"
            href="/resume.pdf"
            download="Kukati_Reshmitha_Resume.pdf"
            onClick={closeMenu}
          >
            Resume <span>↓</span>
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              OPEN TO LEARNING & OPPORTUNITIES
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1>
              Kukati
              <span>Reshmitha.</span>
            </h1>

            <h2>
              Aspiring Data Analyst
              <i>·</i>
              AI & Data Science Student
            </h2>

            <p className="hero-intro">
              I enjoy turning data into meaningful insights and building
              technology-driven solutions. I'm passionate about analytics,
              Python and exploring the possibilities of Artificial Intelligence.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <span>↗</span>
              </a>
              <a className="button button-outline" href="#contact">
                Let's connect
              </a>
              <a
                className="button button-text"
                href="/resume.pdf"
                download="Kukati_Reshmitha_Resume.pdf"
              >
                Download resume ↓
              </a>
            </div>

            <div className="hero-meta">
              <div>
                <b>01</b>
                <span>DATA ANALYTICS</span>
              </div>
              <div>
                <b>02</b>
                <span>AI & MACHINE LEARNING</span>
              </div>
              <div>
                <b>03</b>
                <span>BUILDING PROJECTS</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="portrait-frame">
              <img
                src="/profile.jpeg"
                alt="Kukati Reshmitha"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  event.currentTarget.nextElementSibling.style.display = "grid";
                }}
              />
              <div className="portrait-fallback">KR</div>
            </div>

            <div className="floating-note note-top">
              <span className="note-icon">✳</span>
              <span>
                <b>Curious mind</b>
                <small>Always learning</small>
              </span>
            </div>

            <div className="floating-note note-bottom">
              <span className="note-icon">⌁</span>
              <span>
                <b>Data to insights</b>
                <small>One project at a time</small>
              </span>
            </div>

            <div className="hero-stamp">
              LEARN
              <br />
              BUILD
              <br />
              GROW
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span />
            SCROLL TO EXPLORE
          </a>
        </section>

        {/* INTRO STRIP */}
        <div className="intro-strip">
          <div className="section-wrap intro-strip-inner">
            <span>DATA</span>
            <i>✳</i>
            <span>TECHNOLOGY</span>
            <i>✳</i>
            <span>ANALYTICS</span>
            <i>✳</i>
            <span>CONTINUOUS LEARNING</span>
          </div>
        </div>

        {/* ABOUT */}
        <section className="about-section section-wrap section-pad" id="about">
          <SectionHeading
            eyebrow="A LITTLE ABOUT ME"
            title="Curiosity, backed by code."
            number="01 / ABOUT"
            description="I'm a B.Tech student in Artificial Intelligence and Data Science, building practical skills through academic learning, independent projects and continuous exploration."
          />

          <div className="about-grid">
            <div className="about-statement">
              <span className="quote-mark">“</span>
              <p>
                I believe good analysis starts with asking the right questions
                — and good solutions come from combining clear thinking with
                hands-on building.
              </p>
              <span className="statement-caption">MY APPROACH TO LEARNING</span>
            </div>

            <div className="about-details">
              <article>
                <span className="detail-number">01</span>
                <div>
                  <h3>Data-minded</h3>
                  <p>
                    Interested in exploring datasets, identifying patterns
                    and presenting insights clearly.
                  </p>
                </div>
              </article>

              <article>
                <span className="detail-number">02</span>
                <div>
                  <h3>Technology-driven</h3>
                  <p>
                    Learning how software and AI can turn ideas into useful
                    applications.
                  </p>
                </div>
              </article>

              <article>
                <span className="detail-number">03</span>
                <div>
                  <h3>Growth-focused</h3>
                  <p>
                    Developing my foundation through coursework, projects
                    and collaborative experiences.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="education-section section-pad" id="education">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="ACADEMIC BACKGROUND"
              title="Education & academics."
              number="02 / EDUCATION"
              description="A foundation in technology, analytical thinking and continuous learning."
            />

            <div className="education-grid">
              <article className="education-card main-education">
                <span className="card-label">2024 — 2028</span>
                <div className="education-icon">ED</div>
                <h3>B.Tech — Artificial Intelligence & Data Science</h3>
                <p>Prathyusha Engineering College</p>
                <span className="muted-line">Anna University</span>
                <div className="education-bottom">
                  <span>Undergraduate</span>
                  <span>Currently pursuing</span>
                </div>
              </article>

              <article className="score-card">
                <span className="card-label">HIGHER SECONDARY</span>
                <strong>
                  95.9<span>%</span>
                </strong>
                <h3>Intermediate</h3>
                <p>Ratnam Junior College</p>
                <div className="score-line">
                  <span style={{ width: "95.9%" }} />
                </div>
              </article>

              <article className="score-card score-card-light">
                <span className="card-label">SECONDARY SCHOOL</span>
                <strong>
                  95.5<span>%</span>
                </strong>
                <h3>SSC</h3>
                <p>Ratnam High School</p>
                <div className="score-line">
                  <span style={{ width: "95.5%" }} />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills-section section-wrap section-pad" id="skills">
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title="Skills & technologies."
            number="03 / SKILLS"
            description="Technologies and concepts I have been learning and applying across academic and personal projects."
          />

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span className="skill-index">{group.number}</span>
                  <span className="skill-icon">{group.icon}</span>
                </div>
                <h3>{group.title}</h3>
                <p className="skill-description">{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects-section section-pad" id="projects">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="Projects with purpose."
              number="04 / PROJECTS"
              description="A selection of projects where I've explored data, developed applications and applied what I'm learning."
            />

            <div className="project-grid">
              {projects.map((project) => (
                <article
                  className={`project-card ${
                    project.featured ? "project-featured" : ""
                  }`}
                  key={project.title}
                >
                  <a
                    className="project-image"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} GitHub repository`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      loading="lazy"
                    />
                    <span className="image-open">↗</span>
                    <span className="project-image-number">{project.number}</span>
                  </a>

                  {project.secondaryImage && (
                    <a
                      className="secondary-project-image"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src={project.secondaryImage}
                        alt={`${project.title} additional result`}
                        loading="lazy"
                      />
                    </a>
                  )}

                  <div className="project-content">
                    <div className="project-overline">
                      <span>PROJECT {project.number}</span>
                      <span>{project.category}</span>
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub repository <span>↗</span>
                      </a>

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Live API docs <span>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          className="experience-section section-wrap section-pad"
          id="experience"
        >
          <SectionHeading
            eyebrow="PROFESSIONAL EXPERIENCE"
            title="Learning beyond the classroom."
            number="05 / EXPERIENCE"
            description="Professional and campus experiences that contribute to my learning and growth."
          />

          <div className="experience-list">
            <article className="experience-card">
              <div className="experience-date">
                <span>28 MAY — 27 JUNE 2026</span>
                <b>ONE MONTH</b>
              </div>

              <div className="experience-main">
                <span className="experience-type">INTERNSHIP</span>
                <h3>Data Science Intern</h3>
                <h4>Thiranex</h4>
                <p>
                  Worked on data preprocessing, exploratory data analysis,
                  model building and data visualization using Python.
                  Received a Certificate of Achievement.
                </p>
              </div>

              <div className="experience-mark">T.</div>
            </article>

            <article className="experience-card">
              <div className="experience-date">
                <span>CAMPUS ENGAGEMENT</span>
                <b>STUDENT ROLE</b>
              </div>

              <div className="experience-main">
                <span className="experience-type">CAMPUS AMBASSADOR</span>
                <h3>Campus Ambassador</h3>
                <h4>CodeEmy</h4>
                <p>
                  Represented campus engagement initiatives and helped
                  connect students with learning and technology opportunities.
                </p>
              </div>

              <div className="experience-mark">C.</div>
            </article>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section className="cert-section section-pad" id="certificates">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="CONTINUOUS LEARNING"
              title="Certificates & credentials."
              number="06 / CERTIFICATIONS"
              description="Learning milestones across programming, data science, AI, analytics and productivity."
            />

            <div className="certificate-grid">
              {certificates.map((certificate) => (
                <article
                  className={`certificate-card ${
                    certificate.featured ? "certificate-featured" : ""
                  }`}
                  key={certificate.title}
                >
                  <div className="certificate-top">
                    <span className="certificate-symbol">✳</span>
                    <span className="certificate-type">
                      CREDENTIAL {certificate.number}
                    </span>
                  </div>

                  <span className="certificate-category">
                    {certificate.category}
                  </span>

                  <h3>{certificate.title}</h3>
                  <p className="certificate-issuer">{certificate.issuer}</p>

                  <div className="certificate-footer">
                    <span>{certificate.result}</span>
                    <span>✓</span>
                  </div>
                </article>
              ))}
            </div>

            <p className="certificate-footnote">
              Certificate titles and issuers are presented as portfolio
              credentials. Add original certificate links when available.
            </p>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section
          className="achievements-section section-wrap section-pad"
          id="achievements"
        >
          <SectionHeading
            eyebrow="MILESTONES & RECOGNITION"
            title="Achievements & collaboration."
            number="07 / ACHIEVEMENTS"
            description="Experiences that have challenged me to learn, collaborate and keep improving."
          />

          <div className="achievement-list">
            <article className="achievement-item">
              <span className="achievement-count">01</span>
              <div>
                <span className="achievement-kicker">FELLOWSHIP · 2025</span>
                <h3>AlgoUniversity Technology Fellowship</h3>
                <p>
                  Qualified Stage 1 and advanced to Stage 2 of the
                  AlgoUniversity Technology Fellowship.
                </p>
              </div>
              <span className="achievement-arrow">↗</span>
            </article>

            <article className="achievement-item">
              <span className="achievement-count">02</span>
              <div>
                <span className="achievement-kicker">
                  24-HOUR HACKATHON · 2026
                </span>
                <h3>TechathonX 2026 — EcoExchange</h3>
                <p>
                  Participated in TechathonX, a 24-hour hackathon at
                  Prathyusha Engineering College. Worked on EcoExchange,
                  a platform concept for buying, selling and exchanging
                  reusable industrial by-products, with search and filtering,
                  user profiles and an admin dashboard.
                </p>
                <div className="achievement-links">
                  <a
                    href="https://lnkd.in/p/gFyr8wsz"
                    target="_blank"
                    rel="noreferrer"
                  >
                    EcoExchange project post ↗
                  </a>
                  <a
                    href="https://lnkd.in/p/g_zTavuC"
                    target="_blank"
                    rel="noreferrer"
                  >
                    TechathonX experience post ↗
                  </a>
                </div>
              </div>
              <span className="achievement-arrow">↗</span>
            </article>
          </div>
        </section>

        {/* LANGUAGES */}
        <section className="languages-section section-wrap section-pad" id="languages">
          <SectionHeading
            eyebrow="COMMUNICATION"
            title="Languages."
            description="Languages I use to communicate and collaborate."
          />

          <div className="language-grid">
            <article className="language-card">
              <span>01</span>
              <h3>English</h3>
              <p>Advanced</p>
            </article>
            <article className="language-card">
              <span>02</span>
              <h3>Telugu</h3>
              <p>Native</p>
            </article>
            <article className="language-card">
              <span>03</span>
              <h3>Tamil</h3>
              <p>Basic</p>
            </article>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section section-pad" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="contact-copy">
              <span className="eyebrow">LET'S CONNECT</span>
              <h2>
                Have an opportunity
                <br />
                or an idea to discuss?
              </h2>
              <p>
                I'm open to learning, meaningful collaborations and
                opportunities to grow in data analytics and technology.
              </p>

              <div className="hero-actions">
                <a
                  className="button button-light"
                  href="mailto:kukatireshmitha986@gmail.com"
                >
                  Send me an email <span>↗</span>
                </a>
                <a
                  className="button button-contact-outline"
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  View resume ↗
                </a>
              </div>
            </div>

            <div className="contact-links">
              <a href="mailto:kukatireshmitha986@gmail.com">
                <span>EMAIL</span>
                <b>kukatireshmitha986@gmail.com</b>
                <i>↗</i>
              </a>

              <a
                href="https://linkedin.com/in/kukati-reshmitha-724686335"
                target="_blank"
                rel="noreferrer"
              >
                <span>LINKEDIN</span>
                <b>Connect professionally</b>
                <i>↗</i>
              </a>

              <a
                href="https://github.com/kukatireshmitha986-create"
                target="_blank"
                rel="noreferrer"
              >
                <span>GITHUB</span>
                <b>Explore my repositories</b>
                <i>↗</i>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">KR</span>
          <span className="brand-name">
            Kukati <b>Reshmitha</b>
          </span>
        </a>

        <p>Designed with curiosity. Built with purpose.</p>

        <div className="footer-right">
          <a href="#home">Back to top ↑</a>
          <span>© {new Date().getFullYear()} Kukati Reshmitha</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
