import { useState } from "react";

// Put your resume PDF in the /public folder with this exact name.
const CV_URL = "/Divanshu_Gaur_Resume.pdf";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700&family=Zen+Maru+Gothic:wght@400;500;700&display=swap');
:root{--sky1:#b9dcf0;--sky2:#f7e9e4;--mist:#f6f9fb;--teal:#2f5d73;--ink:#1f3b4a;--soft:#5f7d8c;--sakura:#f0b4c2;--sun:#ffe2a0;--card:rgba(255,255,255,.82)}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{background:var(--mist);color:var(--ink);font-family:'Zen Maru Gothic',sans-serif;font-size:17px;line-height:1.75}
h1,h2,h3{font-family:'Shippori Mincho',serif;font-weight:700;line-height:1.25}
a{color:inherit}
:focus-visible{outline:3px solid var(--teal);outline-offset:3px;border-radius:6px}
.top{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.7rem 1.4rem;background:rgba(246,249,251,.82);backdrop-filter:blur(10px)}
.top nav{display:flex;gap:1.3rem;flex-wrap:wrap}
.top a{text-decoration:none;color:var(--soft)}.top a:hover{color:var(--teal)}
.btn{display:inline-block;padding:.55rem 1.4rem;border-radius:999px;border:1.5px solid var(--teal);color:var(--teal)!important;text-decoration:none;font-weight:500;background:transparent;transition:background .3s,color .3s}
.btn:hover{background:var(--teal);color:#fff!important}
.btn.fill{background:var(--teal);color:#fff!important}
.btn.fill:hover{background:var(--ink)}
.hero{position:relative;overflow:hidden;min-height:92vh;display:grid;align-items:center;padding:4rem 1.4rem 9rem;background:linear-gradient(180deg,var(--sky1) 0%,#dfeaf1 55%,var(--sky2) 100%)}
.sun{position:absolute;top:12%;right:14%;width:130px;height:130px;border-radius:50%;background:var(--sun);opacity:.75;box-shadow:0 0 90px 40px rgba(255,226,160,.55)}
.cloud{position:absolute;height:46px;background:#fff;border-radius:999px;opacity:.75;filter:blur(2px);animation:float linear infinite}
.cloud::before,.cloud::after{content:"";position:absolute;background:#fff;border-radius:50%}
.cloud::before{width:60px;height:60px;top:-26px;left:22px}.cloud::after{width:44px;height:44px;top:-18px;left:70px}
@keyframes float{from{transform:translateX(-30vw)}to{transform:translateX(130vw)}}
.petal{position:absolute;top:-20px;width:11px;height:14px;background:var(--sakura);border-radius:80% 0 80% 0;opacity:.85;animation:fall linear infinite}
@keyframes fall{to{transform:translate(60px,105vh) rotate(380deg)}}
.hero-in{position:relative;z-index:2;max-width:900px;margin:0 auto;width:100%}
.hero-in p.hi{color:var(--teal);margin-bottom:.4rem}
.hero h1{font-size:clamp(2.6rem,9vw,5rem);letter-spacing:.01em}
.hero h2.role{font-size:clamp(1.2rem,3.6vw,1.7rem);font-weight:500;color:var(--teal);margin:.4rem 0 1rem}
.hero p.lead{max-width:40ch;color:var(--ink);margin-bottom:1.6rem}
.row{display:flex;gap:.8rem;flex-wrap:wrap}
.hills{position:absolute;left:0;bottom:-1px;width:100%;height:150px;z-index:1}
main{max-width:980px;margin:0 auto;padding:0 1.4rem}
section{padding:4rem 0 1rem}
section>h2{font-size:clamp(1.8rem,5vw,2.3rem);margin-bottom:.4rem}
.sub{color:var(--soft);margin-bottom:1.8rem}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem}
.card{background:var(--card);border-radius:20px;padding:1.5rem;box-shadow:0 10px 40px rgba(47,93,115,.1);transition:transform .35s,box-shadow .35s}
.card:hover{transform:translateY(-4px);box-shadow:0 16px 50px rgba(47,93,115,.16)}
.card h3{font-size:1.3rem;margin-bottom:.5rem}
.chip{display:inline-block;padding:0 .8rem;margin:0 .35rem .4rem 0;border-radius:999px;background:#e3eef4;color:var(--teal);font-size:.88rem}
.card.pink .chip{background:#fbe6ec;color:#8a4b5c}
.more{background:none;border:0;font:inherit;color:var(--teal);font-weight:700;cursor:pointer;padding:0;margin-top:.4rem;text-decoration:underline;text-underline-offset:4px}
.card ul{padding-left:1.1rem;color:var(--soft);font-size:.97rem;margin-top:.6rem}
.card li{margin-bottom:.3rem}
.path{border-left:2px solid var(--sakura);padding-left:1.4rem;margin-left:.3rem}
.path .card{margin-bottom:1.3rem}
.path small{color:var(--soft)}
.end{text-align:center;padding-bottom:4rem}
.end .card{max-width:540px;margin:0 auto 1.6rem}
footer{text-align:center;padding:2rem 1rem 3rem;color:var(--soft)}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;

const projects = [
  {
    name: "Hotel Booking Web App",
    stack: ["Spring Boot", "Hibernate", "MySQL", "React", "Tailwind"],
    blurb: "An Airbnb-style booking platform with listings, reviews and a full booking flow.",
    points: [
      "Spring Security and JWT login with role-based access and listing CRUD",
      "User, Listing, Booking and Review entities; layered REST APIs with validation and global exception handling",
      "Cloudinary image upload and Google Maps locations",
      "React UI with search, filters and booking flow via Axios",
    ],
  },
  {
    name: "Video Conferencing App",
    stack: ["Spring Boot", "WebSocket", "WebRTC", "React", "Docker"],
    blurb: "Real-time meetings with chat and screen sharing.",
    points: [
      "Low-latency calls with WebSocket (STOMP) and WebRTC",
      "JWT auth, meeting create and join, data stored with JPA and MySQL",
      "Live chat, screen sharing, guest access and meeting controls",
      "Containerized with Docker",
    ],
  },
  {
    name: "Servlet & JSP Web App",
    stack: ["Servlets", "JSP", "JDBC", "Hibernate"],
    blurb: "A session-based CRUD application built on the MVC pattern.",
    points: ["Filters for authentication and request handling", "Hibernate for data access"],
  },
];

const skills = {
  Languages: ["Java", "OOP", "Collections", "Multithreading", "DSA", "JavaScript", "SQL"],
  Backend: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Spring Security", "JWT", "Hibernate", "Servlets", "JSP", "REST APIs", "Maven"],
  Frontend: ["React.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
  Database: ["MySQL", "MongoDB"],
  "DevOps & Tools": ["Docker", "Kubernetes", "CI/CD", "Git", "GitHub", "Postman", "IntelliJ IDEA"],
};

const petals = Array.from({ length: 10 }, (_, i) => ({
  left: `${(i * 11 + 4) % 100}%`,
  dur: `${11 + (i % 5) * 3}s`,
  delay: `${-i * 2.3}s`,
}));

export default function CalmPortfolio() {
  const [open, setOpen] = useState(null);

  return (
    <div>
      <style>{css}</style>

      <header className="top">
        <nav aria-label="Sections">
          <a href="#home">Home</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn fill" href={CV_URL} download="Divanshu_Gaur_Resume.pdf">Download Resumev </a>
      </header>

      <div className="hero" id="home">
        <div className="sun" aria-hidden="true" />
        <span className="cloud" style={{ top: "18%", width: 150, animationDuration: "70s" }} aria-hidden="true" />
        <span className="cloud" style={{ top: "34%", width: 110, animationDuration: "95s", animationDelay: "-40s" }} aria-hidden="true" />
        {petals.map((p, i) => (
          <span className="petal" key={i} style={{ left: p.left, animationDuration: p.dur, animationDelay: p.delay }} aria-hidden="true" />
        ))}
        <div className="hero-in">
          <p className="hi">Hello, I'm</p>
          <h1>Divanshu Gaur</h1>
          <h2 className="role">Java Full Stack Developer</h2>
          <p className="lead">
            I build calm, reliable web apps with Spring Boot and React, from secure APIs to interfaces that are easy to use.
          </p>
          <div className="row">
            <a className="btn fill" href={CV_URL} download="Divanshu_Gaur_Resume.pdf">Download Resume</a>
            <a className="btn" href={CV_URL} target="_blank" rel="noreferrer">View Resume</a>
            <a className="btn" href="#work">See my work</a>
          </div>
        </div>
        <svg className="hills" viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90 Q 200 30 400 80 T 800 70 T 1200 60 V150 H0Z" fill="#cfe0e8" />
          <path d="M0 120 Q 250 70 500 115 T 1000 100 T 1200 110 V150 H0Z" fill="#f6f9fb" />
        </svg>
      </div>

      <main>
        <section id="work">
          <h2>Selected work</h2>
          <p className="sub">Three projects I built end to end.</p>
          <div className="grid">
            {projects.map((p, i) => (
              <article className="card" key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <div style={{ margin: ".6rem 0 .2rem" }}>{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                <button className="more" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  {open === i ? "Show less" : "Show details"}
                </button>
                {open === i && <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>}
              </article>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            More on <a href="https://github.com/Divanshugaur001" target="_blank" rel="noreferrer" style={{ color: "var(--teal)", fontWeight: 700 }}>GitHub</a>.
          </p>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <p className="sub">What I work with every day.</p>
          <div className="grid">
            {Object.entries(skills).map(([k, list], i) => (
              <div className={`card ${i % 2 ? "pink" : ""}`} key={k}>
                <h3>{k}</h3>
                <div>{list.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="journey">
          <h2>Journey</h2>
          <p className="sub">Education and certificates.</p>
          <div className="path">
            <div className="card">
              <small>2025 to 2027</small>
              <h3>MCA, Kamla Nehru Institute of Technology</h3>
              <p>Sultanpur</p>
            </div>
            <div className="card">
              <small>2022 to 2025</small>
              <h3>BCA, Institute of Information Management and Technology</h3>
              <p>Aligarh, 71%</p>
            </div>
            <div className="card">
              <small>Certificates</small>
              <h3>Full Stack Java Developer</h3>
              <p>PW Skills</p>
              <h3 style={{ marginTop: ".6rem" }}>Full Stack Web Developer</h3>
              <p>Apna College</p>
            </div>
          </div>
        </section>

        <section id="contact" className="end">
          <h2>Let's talk</h2>
          <p className="sub">I'm open to Java Full Stack roles.</p>
          <div className="card">
            <p><a href="mailto:divanshugaur001@gmail.com">divanshugaur001@gmail.com</a></p>
            <p><a href="tel:+917500262264">+91 75002 62264</a></p>
            <p><a href="https://github.com/Divanshugaur001" target="_blank" rel="noreferrer">github.com/Divanshugaur001</a></p>
          </div>
          <a className="btn fill" href={CV_URL} download="Divanshu_Gaur_Resume.pdf">Download Resume</a>
        </section>
      </main>

      <footer>Thanks for visiting. © Divanshu Gaur</footer>
    </div>
  );
}
