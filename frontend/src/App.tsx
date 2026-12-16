import { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from "react-router-dom";

type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  accent: string;
  visual: "orbit" | "type" | "shape";
  image: string;
};

const projects: Project[] = [
  {
    slug: "dakaar-creatif",
    number: "01",
    title: "Dakaar Créatif",
    category: "Identité & culture",
    year: "2026",
    description: "Une identité culturelle solaire, inspirée par les rythmes, les couleurs et les paysages du Sénégal.",
    accent: "#ff4d2e",
    visual: "orbit",
    image: "/images/senegal-dakar.jpg",
  },
  {
    slug: "teranga-studio",
    number: "02",
    title: "Teranga Studio",
    category: "Direction artistique",
    year: "2025",
    description: "Une identité généreuse et contemporaine, portée par l'esprit de la teranga sénégalaise.",
    accent: "#c9ff5a",
    visual: "type",
    image: "/images/senegal-touba.jpg",
  },
  {
    slug: "mbalax-collective",
    number: "03",
    title: "Mbalax Collective",
    category: "Communauté & expérience",
    year: "2025",
    description: "Une plateforme communautaire vivante qui met les nouvelles voix créatives sénégalaises en lumière.",
    accent: "#6e66ff",
    visual: "shape",
    image: "/images/senegal-people.jpg",
  },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link className="logo" to="/" aria-label="Accueil">
        <span className="logo-mark">L</span>
        <span>LIKCLICK</span>
      </Link>
      <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span />
        <span />
        <span className="sr-only">Menu</span>
      </button>
      <nav className={open ? "nav open" : "nav"} aria-label="Navigation principale">
        <a href="/#work" onClick={() => setOpen(false)}>Projets</a>
        <a href="/#about" onClick={() => setOpen(false)}>À propos</a>
        <a href="/#services" onClick={() => setOpen(false)}>Expertises</a>
        <a className="nav-contact" href="/#contact" onClick={() => setOpen(false)}>Me contacter <span>↗</span></a>
      </nav>
    </header>
  );
}

function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div className={`project-visual ${project.visual} ${large ? "large" : ""}`} style={{ "--accent": project.accent } as React.CSSProperties}>
      <img src={project.image} alt={`Aperçu du projet ${project.title}`} />
      {project.visual === "orbit" && <>
        <span className="orbit-ring ring-one" />
        <span className="orbit-ring ring-two" />
        <span className="orbit-core">D</span>
      </>}
      {project.visual === "type" && <span className="visual-type">TERANGA</span>}
      {project.visual === "shape" && <>
        <span className="shape shape-one" />
        <span className="shape shape-two" />
        <span className="shape shape-three" />
      </>}
      <span className="visual-label">{project.category}</span>
    </div>
  );
}

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-kicker reveal"><span>Studio créatif & digital</span><span>Paris · Disponible</span></div>
        <h1 className="hero-title reveal">
          Je crée des expériences
          <span>qui restent en mémoire.</span>
        </h1>
        <div className="hero-bottom reveal">
          <p>Je transforme les idées ambitieuses en identités, produits numériques et expériences singulières.</p>
          <a className="circle-link" href="#work" aria-label="Découvrir les projets"><span>Voir<br />mes projets</span><b>↓</b></a>
        </div>
        <div className="hero-stamp" aria-hidden="true">CREATIVE • DIGITAL • HUMAN • </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <div><span className="section-number">01</span><p>Travaux sélectionnés</p></div>
          <h2>Des idées qui prennent<br />une forme <em>singulière.</em></h2>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Link className={`project-card project-${index + 1}`} to={`/projects/${project.slug}`} key={project.slug}>
              <ProjectVisual project={project} />
              <div className="project-meta">
                <span>{project.number}</span>
                <div><h3>{project.title}</h3><p>{project.category}</p></div>
                <span>{project.year}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-label"><span className="section-number">02</span><p>À propos</p></div>
        <div className="about-copy">
          <p className="eyebrow">Bonjour, nous sommes LIKCLICK.</p>
          <h2>Je suis convaincu que le <em>beau</em> doit aussi être utile.</h2>
          <div className="about-columns">
            <p>Studio indépendant depuis 2018, nous accompagnons les marques audacieuses du premier croquis à leur lancement digital.</p>
            <p>Notre pratique mêle stratégie, direction artistique et développement frontend pour créer des expériences cohérentes, humaines et durables.</p>
          </div>
          <a className="text-link" href="#contact">En savoir plus sur moi <span>↗</span></a>
        </div>
        <div className="about-photo">
          <img src="/images/senegal-people.jpg" alt="Jeunes sénégalaises réunies dans une scène communautaire" />
          <span>Créativité sénégalaise · Dakar</span>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading light">
          <div><span className="section-number">03</span><p>Expertises</p></div>
          <h2>Une approche globale,<br />du <em>concept</em> au code.</h2>
        </div>
        <div className="services-list">
          {[
            ["01", "Direction artistique", "Construire une signature visuelle forte, cohérente et reconnaissable."],
            ["02", "Design produit", "Imaginer des interfaces simples, utiles et plaisantes à utiliser."],
            ["03", "Développement frontend", "Donner vie aux idées avec des interfaces rapides, fluides et accessibles."],
          ].map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span><h3>{title}</h3><p>{text}</p><b>↗</b>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonial-section">
        <span className="quote-mark">“</span>
        <blockquote>LIKCLICK possède cette rare capacité à comprendre l’essentiel, puis à lui donner une forme inattendue.</blockquote>
        <p>Awa Ndiaye <span>— Fondatrice, Dakaar Créatif</span></p>
      </section>

      <section className="contact-section" id="contact">
        <p>Vous avez un projet en tête ?</p>
        <h2>Créons quelque chose<br />de <em>remarquable.</em></h2>
        <a href="mailto:hello@likclick.design">hello@likclick.design <span>↗</span></a>
      </section>
    </main>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFound />;
  return (
    <main className="case-study">
      <section className="case-hero">
        <div className="case-top"><span>{project.number} / {project.year}</span><span>{project.category}</span></div>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </section>
      <ProjectVisual project={project} large />
      <section className="case-content">
        <div><span className="section-number">Rôle</span><p>Direction artistique<br />Design produit<br />Développement</p></div>
        <div>
          <h2>Une identité pensée pour durer.</h2>
          <p>Ce projet a été construit autour d’une idée simple : créer une expérience claire qui laisse toute la place à la personnalité de la marque. Chaque détail, du rythme éditorial aux interactions, contribue à une narration fluide.</p>
          <p>Le résultat est une plateforme expressive, accessible et facile à faire évoluer — conçue pour accompagner la croissance du studio.</p>
        </div>
      </section>
      <section className="case-outcome">
        <p>Résultat</p><h2>Une présence digitale<br /><em>plus forte et plus claire.</em></h2>
        <div><span>+42%</span><p>de temps passé<br />sur le site</p></div>
      </section>
      <Link className="back-link" to="/#work">← Retour aux projets</Link>
    </main>
  );
}

function NotFound() {
  return <main className="not-found"><span>404</span><h1>Projet introuvable.</h1><Link to="/">Retour à l’accueil</Link></main>;
}

function Footer() {
  return (
    <footer>
      <Link className="logo footer-logo" to="/"><span className="logo-mark">L</span><span>LIKCLICK</span></Link>
      <p>Studio créatif & digital — Paris, France</p>
      <div><a href="#contact">Instagram</a><a href="#contact">LinkedIn</a><a href="#contact">Behance</a></div>
      <span>© 2026 — Tous droits réservés</span>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
