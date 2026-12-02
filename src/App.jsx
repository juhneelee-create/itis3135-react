import { useEffect } from 'react'
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom'

const pageTitles = {
  '/': 'Welcome to My ITIS 3135 Course Site',
  '/introduction': 'Introduction',
  '/contract': 'Course Contract',
  '/about': 'About',
}

function PageTitle({ path }) {
  useEffect(() => {
    document.title = `Chingtzu Lee's Courageous Leopards | ITIS3135 | ${pageTitles[path]}`
  }, [path])

  return null
}

function Header() {
  return (
    <header>
      <h1 className="site-title">Chingtzu Lee's Courageous Leopards | ITIS3135</h1>
      <nav className="primary-nav" aria-label="Main navigation">
        <ul>
          <li><NavLink to="/">Course Home</NavLink></li>
          <li><NavLink to="/introduction">Introduction</NavLink></li>
          <li><NavLink to="/contract">Contract</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
        </ul>
      </nav>
      <nav className="secondary-nav" aria-label="Course and other sites">
        <ul>
          <li><NavLink to="/">Course Home</NavLink></li>
          <li><NavLink to="/introduction">Introduction</NavLink></li>
          <li><a href="https://webpages.charlotte.edu/clee188/itis3135/introduction_form.html">Introduction Form</a></li>
          <li><NavLink to="/contract">Contract</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><a href="https://webpages.charlotte.edu/clee188/itis3135/hobby/">Hobby</a></li>
          <li><a href="https://juhneelee-create.github.io/courageousleopards/">Courageous Leopard's Cartography</a></li>
          <li><a href="https://webpages.charlotte.edu/clee188/itis3135/website_evaluations.html">Website Evaluations</a></li>
          <li><a href="https://juhneelee-create.github.io/clee188.github.io-1/stuff/bLa%20BlAb%20%E2%98%85.HTM" target="_blank" rel="noopener noreferrer">Crappy Page</a></li>
          <li><a href="https://divonbriesen.github.io/teaching/itis3135/">Course Resources</a></li>
          <li><a href="https://www.linkedin.com">LinkedIn</a></li>
          <li><a href="https://www.freecodecamp.org">freeCodeCamp</a></li>
          <li><a href="https://www.codecademy.com">Codecademy</a></li>
        </ul>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <nav className="profile-links" aria-label="Profile links">
        <ul>
          <li><a href="https://webpages.charlotte.edu/clee188/" target="_blank" rel="noopener noreferrer">CLT Web</a></li>
          <li><a href="https://juhneelee-create.github.io/" target="_blank" rel="noopener noreferrer">GitHub.io</a></li>
          <li><a href="https://github.com/clee188" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href="https://www.freecodecamp.org/" target="_blank" rel="noopener noreferrer">freeCodeCamp</a></li>
          <li><a href="https://www.codecademy.com/profiles/clee188" target="_blank" rel="noopener noreferrer">Codecademy</a></li>
          <li><a href="https://www.linkedin.com/in/justin-lee-97872b328/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="https://juhneelee-create.github.io/itis3135/">Course Page</a></li>
        </ul>
      </nav>
      <p>Chingtzu Lee Designs ©2026 — Chingtzu Lee</p>
      <p>Page designed by <a href="../chingtzuleedesigns.co/">Chingtzu Lee Designs</a>.</p>
      <p>Certified in HTML5, CSS, and accessible web design.</p>
      <nav className="validator-links" aria-label="Validator links">
        <ul>
          <li><a href="https://validator.w3.org/check?uri=referer" target="_blank" rel="noopener noreferrer">HTML Validator</a></li>
          <li><a href="https://jigsaw.w3.org/css-validator/validator?uri=referer" target="_blank" rel="noopener noreferrer">CSS Validator</a></li>
        </ul>
      </nav>
      <p><em>Curiosity builds clever solutions.</em></p>
    </footer>
  )
}

function CourseLayout({ path, heading, children }) {
  return (
    <>
      <PageTitle path={path} />
      <Header />
      <main>
        <h2 className="page-heading">{heading}</h2>
        {children}
      </main>
      <Footer />
    </>
  )
}

function Home() {
  return (
    <CourseLayout path="/" heading="Welcome to My ITIS 3135 Course Site">
      <p>This is my official course website for ITIS 3135. Explore class projects, practical tools, and creative experiments from the semester.</p>
      <img className="course-illustration" src="https://th.bing.com/th/id/OIP.Pc6_rz64VI3EEyDwLye1ZAHaFj?w=253&amp;h=190&amp;c=7&amp;r=0&amp;o=7&amp;dpr=1.5&amp;pid=1.7&amp;rm=3" alt="A curious llama looks over a stack of course books" />
    </CourseLayout>
  )
}

function Introduction() {
  const portraitUrl = `${import.meta.env.BASE_URL}frisbee-next-to-head@divonbriesen-300x300.jpg`

  return (
    <CourseLayout path="/introduction" heading="Introduction">
      <h6>Chingtzu 'Chi' Lee ~ Courageous Leopard</h6>
      <figure className="introduction-photo">
        <img src={portraitUrl} alt="Photo of Chingtzu Lee" />
        <figcaption>A cheerful portrait of Chi.</figcaption>
      </figure>
      <p>Hey, I'm Chingtzu ~ Chi ~ Lee — a UNC Charlotte student studying ITIS 3135. I enjoy building clean, functional websites and learning how to make them look good while staying accessible and easy to navigate. Outside of class, I'm into coding, design, and exploring new tech tools that make life easier.</p>
      <p>This page is part of my official course site for ITIS 3135, following the structure and requirements outlined by Professor von Briesen.</p>
      <p><strong>Full name:</strong> Chingtzu M. Lee</p>
      <p><strong>Acknowledgment date:</strong> 8/20/26</p>
      <p><strong>Preferred name:</strong> Chi</p>
      <p><strong>Mascot:</strong> Courageous Leopard</p>
      <ul>
        <li><strong>Personal Background:</strong> I grew up in Charlotte and have spent most of my life building curiosity around technology, design, and creative problem solving.</li>
        <li><strong>Professional Background:</strong> I enjoy hands-on experiences that blend technology and communication, and I am always looking for ways to improve how people interact with digital tools.</li>
        <li><strong>Academic Background:</strong> I am currently pursuing a degree in Information Technology with a focus on web development and creating user-centered digital experiences.</li>
        <li><strong>Primary Work Computer:</strong> A modern laptop running a current operating system and a browser-based toolchain for HTML, CSS, and JavaScript projects.</li>
        <li><strong>Primary Work Location:</strong> UNC Charlotte campus and collaborative study spaces where I can focus and create.</li>
        <li><strong>Alternate Computer Location:</strong> When I am away from campus, I work from home or coworking spaces with the same development workflow and project notes.</li>
        <li><strong>Personal Statement:</strong> Hey, I'm Chingtzu Lee, a UNC Charlotte student studying ITIS 3135. I enjoy building clean, functional websites and learning how to make them look good while staying accessible and easy to navigate. Outside of class, I'm into coding, design, and exploring new tech tools that make life easier.</li>
      </ul>
      <section>
        <h3>Courses</h3>
        <ol>
          <li><strong>Courses I'm Taking:</strong>
            <ol>
              <li><strong>ITIS</strong> 3135: <NavLink to="/contract">Front-End Web Development</NavLink> — This class helps me turn design ideas into polished, usable websites.</li>
              <li><strong>ITIS</strong> 2110: Introduction to Information Systems — It gives me a stronger foundation in digital systems and how people use them.</li>
            </ol>
          </li>
        </ol>
      </section>
      <blockquote>
        “The best way to learn is to build, test, iterate, and make the details better each time.”
        <cite>- Chingtzu Lee</cite>
      </blockquote>
      <p><strong>Funny thing:</strong> I once tried to debug a small layout issue for so long that I started calling it a personal side quest.</p>
      <p><strong>Something I would like to share:</strong> I like combining technical problem solving with creativity, which is why I enjoy designing webpages that feel both useful and welcoming.</p>
    </CourseLayout>
  )
}

function Contract() {
  const llamaUrl = `${import.meta.env.BASE_URL}curious-llama.svg`

  return (
    <CourseLayout path="/contract" heading="Course Contract">
      <p>I, <NavLink to="/introduction">Chingtzu Lee</NavLink>, agree to abide by the terms of the course contract for ITIS 3135 during the Fall 2026 semester. I understand that I am responsible for completing all assignments on time, participating in class activities, and maintaining academic integrity throughout the course.</p>
      <p>I will follow the course policies established by Professor von Briesen, ask for help when needed, and communicate respectfully with my instructor and classmates.</p>
      <p>I will complete my work honestly and to the best of my ability throughout 2026, contributing to a positive and productive learning environment.</p>
      <p>Signed:<br /><em>Chingtzu Lee<br />September 2026</em></p>
      <img className="course-illustration" src={llamaUrl} alt="An illustrated llama looks over a stack of course books" />
    </CourseLayout>
  )
}

function About() {
  const llamaUrl = `${import.meta.env.BASE_URL}curious-llama.svg`

  return (
    <CourseLayout path="/about" heading="About">
      <img className="course-illustration" src={llamaUrl} alt="Curious llama mascot for the course site" />
      <p><strong>This page is built in part to demonstrate work for the Charlotte class ITIS3135 - Front-End Web Application Development for those sections run by Mr. von Briesen. You may find additional information about this course at <a href="https://divonbriesen.github.io/teaching/itis3135/" target="_blank" rel="noopener noreferrer">https://divonbriesen.github.io/teaching/itis3135/</a>.</strong></p>
      <p><strong>This course seeks to provide students relevant experience in front-end web application development by building multiple websites using a variety of tools and techniques.</strong></p>
      <ul>
        <li><strong>The tools the course uses specifically include:</strong>
          <ul>
            <li>VS Code</li>
            <li>Emmet within VS Code</li>
            <li>SFTP via Filezilla</li>
            <li>Git via GitHub Desktop and GitHub.com</li>
            <li>Various Browser tools</li>
            <li>The Accumulus Validator</li>
          </ul>
        </li>
        <li><strong>The sites students will build, and which this page links to, should include:</strong>
          <ul>
            <li>A personal home portfolio</li>
            <li>This course site</li>
            <li>A design firm site - representing a fictitious/aspirational design/consulting firm for the student and named after them.</li>
            <li>A Crappy page - intended to do all the bad things, so as to avoid them anywhere else</li>
            <li>A whimsical product company</li>
            <li>A student/colleague/peer management tool</li>
            <li>A client project website</li>
          </ul>
        </li>
      </ul>
    </CourseLayout>
  )
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/introduction" element={<Introduction />} />
        <Route path="/contract" element={<Contract />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </HashRouter>
  )
}

export default App
