import "./App.css";

function App() {
  return (
    <div className="page">
      <a className="skipLink" href="#main">
        Skip to content
      </a>

      <header className="header">
        <div className="container headerInner">
          <a className="brand" href="#top" aria-label="Go to top">
            <span className="brandMark" aria-hidden="true">
              R
            </span>
            <span className="brandText">Rajvi</span>
          </a>

          <nav className="nav" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a className="navCta" href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-label="Intro">
          <div className="container heroGrid">
            <div className="heroCopy">
              <p className="pill">
                Open to internships · Frontend / Full‑stack
              </p>
              <h1 className="heroTitle">
                Hi, I’m <span className="accent">Rajvi</span>.
                <br />I build clean, fast web experiences.
              </h1>
              <p className="heroSubtitle">
                I’m a developer who loves shipping polished UI, accessible
                design, and reliable code. Here are a few projects I’m proud of.
              </p>

              <div className="heroActions">
                <a className="button primary" href="#projects">
                  View projects
                </a>
                <a className="button ghost" href="#contact">
                  Get in touch
                </a>
              </div>

              <div className="heroMeta" aria-label="Quick links">
                <a href="https://github.com/" target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <span className="dot" aria-hidden="true">
                  ·
                </span>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <span className="dot" aria-hidden="true">
                  ·
                </span>
                <a href="mailto:rajvi@example.com">rajvi@example.com</a>
              </div>
            </div>

            <div className="heroCard" aria-label="Profile card">
              <div className="heroCardTop">
                <div className="avatar" aria-hidden="true">
                  <span>R</span>
                </div>
                <div>
                  <p className="heroName">Rajvi</p>
                  <p className="heroRole">Developer · UI-focused</p>
                </div>
              </div>
              <dl className="facts">
                <div className="fact">
                  <dt>Location</dt>
                  <dd>India (remote-friendly)</dd>
                </div>
                <div className="fact">
                  <dt>Focus</dt>
                  <dd>React, TypeScript, APIs</dd>
                </div>
                <div className="fact">
                  <dt>Strength</dt>
                  <dd>Design + engineering</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="section" id="about" aria-label="About">
          <div className="container">
            <h2 className="sectionTitle">About</h2>
            <p className="sectionLead">
              I like building products that feel great to use—clean layout,
              smooth interactions, and thoughtful edge-cases. I’m comfortable
              across the stack, but I’m happiest when I’m turning ideas into a
              crisp interface.
            </p>

            <div className="grid2">
              <div className="card">
                <h3 className="cardTitle">What I care about</h3>
                <ul className="list">
                  <li>Accessible, responsive UI</li>
                  <li>Performance and correctness</li>
                  <li>Simple code that scales</li>
                </ul>
              </div>
              <div className="card">
                <h3 className="cardTitle">What I’m looking for</h3>
                <ul className="list">
                  <li>Internship / entry-level roles</li>
                  <li>Mentorship + real product work</li>
                  <li>Teams that ship and learn</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects" aria-label="Projects">
          <div className="container">
            <div className="sectionHeader">
              <h2 className="sectionTitle">Projects</h2>
              <p className="sectionHint">
                Replace these with your real projects.
              </p>
            </div>

            <div className="cards3">
              <article className="projectCard">
                <div className="projectTop">
                  <h3 className="projectTitle">TaskFlow</h3>
                  <span className="badge">React</span>
                </div>
                <p className="projectDesc">
                  A tidy task manager with filters, keyboard shortcuts, and
                  local persistence.
                </p>
                <div className="projectLinks">
                  <a href="#" aria-disabled="true">
                    Live
                  </a>
                  <a href="#" aria-disabled="true">
                    Code
                  </a>
                </div>
              </article>

              <article className="projectCard">
                <div className="projectTop">
                  <h3 className="projectTitle">ShopLite</h3>
                  <span className="badge">TypeScript</span>
                </div>
                <p className="projectDesc">
                  Product listing UI with search, sorting, and a cart
                  experience.
                </p>
                <div className="projectLinks">
                  <a href="#" aria-disabled="true">
                    Live
                  </a>
                  <a href="#" aria-disabled="true">
                    Code
                  </a>
                </div>
              </article>

              <article className="projectCard">
                <div className="projectTop">
                  <h3 className="projectTitle">API Dashboard</h3>
                  <span className="badge">Full‑stack</span>
                </div>
                <p className="projectDesc">
                  A small dashboard consuming a REST API with loading/error
                  states done right.
                </p>
                <div className="projectLinks">
                  <a href="#" aria-disabled="true">
                    Live
                  </a>
                  <a href="#" aria-disabled="true">
                    Code
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="skills" aria-label="Skills">
          <div className="container">
            <h2 className="sectionTitle">Skills</h2>
            <div className="chips">
              {[
                "React",
                "TypeScript",
                "JavaScript",
                "HTML",
                "CSS",
                "Vite",
                "Node.js",
                "Git",
                "REST APIs",
                "Accessibility",
              ].map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact" aria-label="Contact">
          <div className="container contact">
            <div>
              <h2 className="sectionTitle">Contact</h2>
              <p className="sectionLead">
                Want to collaborate or hire me? Send a message—I'll reply
                quickly.
              </p>
              <div className="contactLinks">
                <a className="button primary" href="mailto:rajvi@example.com">
                  Email me
                </a>
                <a
                  className="button ghost"
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>

            <form
              className="contactForm"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Demo form — wire this to a backend or form provider.");
              }}
            >
              <label className="field">
                <span>Name</span>
                <input
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>
              <label className="field fieldFull">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell me about your idea..."
                  required
                />
              </label>
              <button className="button primary" type="submit">
                Send
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footerInner">
          <p>© {new Date().getFullYear()} Rajvi. Built with React + Vite.</p>
          {/* <a href="#top">Back to top</a> */}
        </div>
      </footer>
    </div>
  );
}

export default App;
