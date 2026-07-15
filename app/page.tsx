"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const team = [
  "/impacto/person-one.jpeg",
  "/impacto/person-two.jpeg",
  "/impacto/person-three.jpeg",
];

const projectTeam = [
  "/proyecto/aynat.jpg",
  "/proyecto/damian.jpg",
  "/proyecto/gabriela.jpg",
  "/proyecto/maholis.jpg",
];

const impactStats = [
  {
    n: "06+",
    label: "Meses Creando",
    icon: "/impacto/icon-megaphone.png",
  },
  {
    n: "12+",
    label: "Proyectos completados",
    icon: "/impacto/icon-thumbs.png",
  },
  {
    n: "30+",
    label: "Marcas atendidas",
    icon: "/impacto/icon-target.png",
  },
  {
    n: "100+",
    label: "Piezas diseñadas",
    icon: "/impacto/icon-heart.png",
  },
  {
    n: "15+",
    label: "Proyectos de desarrollo web",
    icon: "/impacto/icon-web.png",
  },
];

const designProjects = [
  {
    name: "Guralnick Gilliland and Garcia",
    shortName: "Guralnick Gilliland\nand Garcia",
    meta: "Social Media / Lawyer",
    description:
      "Social media content designed to position the firm with clarity, authority, and a consistent visual presence across every channel.",
    mark: "",
    img: "/slide/gural/main-gural.png",
    hero: "/slide/gural/background-gural.png",
    slides: [
      "/slide/gural/gural-slide1.png",
      "/slide/gural/gural-slide2.png",
      "/slide/gural/gural-slide3.png",
      "/slide/gural/gural-slide4.png",
      "/slide/gural/gural-slide6.png",
    ],
  },
  {
    name: "Desert Law Group",
    shortName: "Desert Law Group",
    meta: "Social Media / Lawyer",
    description:
      "A professional yet approachable visual system designed to translate complex legal topics into clear and useful messages.",
    mark: "",
    img: "/slide/desert-law/law-group-main.png",
    hero: "/slide/desert-law/law-group-background.png",
    slides: [
      "/slide/desert-law/Estate Planning Is an Act of Love.jpg",
      "/slide/desert-law/law-slide-1.png",
      "/slide/desert-law/law-slide-3.png",
      "/slide/desert-law/law-slide-4.png",
      "/slide/desert-law/law-slide-5.png",
      "/slide/desert-law/law-slide-6.png",
      "/slide/desert-law/law-slide-7.png",
      "/slide/desert-law/law-slide-8.png",
    ],
  },
  {
    name: "Hartunian Law Firm",
    shortName: "Hartunian Law Firm",
    meta: "Branding / Lawyer",
    description:
      "Identidad firme y contemporánea que refuerza experiencia, credibilidad y atención estratégica en cada punto de contacto.",
    mark: "",
    img: "/slide/hartunian/hartunian-main.png",
    hero: "/slide/hartunian/hartunian-main.png",
    slides: [
      "/slide/hartunian/hartunian-slide-1.jpg",
      "/slide/hartunian/hartunian-slide-3.jpg",
      "/slide/hartunian/hartunian-slide-4.jpg",
      "/slide/hartunian/hartunian-slide-5.jpg",
      "/slide/hartunian/hartunian-slide-6.jpg",
      "/slide/hartunian/hartunian-slide-7.jpg",
      "/slide/hartunian/hartunian-slide-8 .jpg",
      "/slide/hartunian/hartunian-slide-9.jpg",
    ],
  },
];

const webPills = [
  "Landing pages",
  "Sitios web corporativos",
  "Experiencias móviles",
  "Soluciones web personalizadas",
  "Rediseños de sitios web",
  "Páginas optimizadas para SEO",
  "Interfaces enfocadas en conversiones",
  "Mantenimiento de sitios web",
];

const developmentPreviews = [
  "/impacto/dev-1.png",
  "/impacto/dev-2.png",
  "/impacto/dev-3.png",
  "/impacto/dev-4.png",
];

const webSliderShots = [
  "/slide/dev-web/desert-alarm.png",
  "/slide/dev-web/desert-willow.png",
  "/slide/dev-web/exodus-cb.png",
  "/slide/dev-web/my-jump.png",
  "/slide/dev-web/preserve-homecare.png",
];

const webProcess = [
  {
    n: "01",
    t: "Analizar",
    d: "Definimos objetivos, contenido, audiencia y funcionalidades.",
    tone: "white",
  },
  {
    n: "02",
    t: "Estructurar",
    d: "Organizamos la información y desarrollamos la arquitectura del sitio.",
    tone: "yellow",
  },
  {
    n: "03",
    t: "Diseñar",
    d: "Creamos una experiencia visual alineada con la identidad de la marca.",
    tone: "black",
  },
  {
    n: "04",
    t: "Desarrollar",
    d: "Convertimos el diseño en una experiencia digital funcional y adaptable.",
    tone: "black",
  },
  {
    n: "05",
    t: "Optimizar",
    d: "Revisamos rendimiento, navegación, SEO y experiencia móvil.",
    tone: "white",
  },
  {
    n: "06",
    t: "Publicar",
    d: "Lanzamos el sitio y preparamos su mantenimiento y crecimiento.",
    tone: "yellow",
  },
];

const designProcess = [
  {
    n: "01",
    t: "Comprender",
    d: "Analizamos la marca, sus objetivos, su audiencia y sus necesidades.",
    tone: "white",
  },
  {
    n: "02",
    t: "Explorar",
    d: "Desarrollamos conceptos y direcciones visuales con una intención clara.",
    tone: "yellow",
  },
  {
    n: "03",
    t: "Crear",
    d: "Convertimos las ideas en soluciones visuales funcionales y atractivas.",
    tone: "black",
  },
  {
    n: "04",
    t: "Refinar",
    d: "Ajustamos detalles, consistencia y jerarquía hasta que cada pieza encaje.",
    tone: "black",
  },
  {
    n: "05",
    t: "Entregar",
    d: "Preparamos cada pieza para su aplicación en medios digitales, impresos y publicitarios.",
    tone: "white",
  },
];

const featuredSites = [
  {
    title: "Desert Willow Dentistry",
    meta: "Rebranding Completed",
    desc: "A refreshed visual identity and redesigned website experience that modernized the practice's online presence while strengthening brand consistency.",
    img: "/slide/dev-web/desert-willow.png",
    invert: false,
  },
  {
    title: "Exodus CBD",
    meta: "12 Pages",
    desc: "A clean, product-focused website designed to showcase premium CBD products through a modern shopping experience.",
    img: "/slide/dev-web/exodus-cb.png",
    imgSecondary: "/slide/dev-web/exodus-cb-2.png",
    invert: true,
  },
  {
    title: "Alzheimer's Coachella Valley",
    meta: "36 Pages",
    desc: "A comprehensive nonprofit website providing educational resources, support services, events, and community outreach.",
    img: "/slide/dev-web/alzheimer-coachella.png",
    imgSecondary: "/slide/dev-web/alzheimer-coachella2.png",
    invert: false,
  },
  {
    title: "Preserve Home Care",
    meta: "20 Pages",
    desc: "A compassionate and accessible website designed to help families connect with quality home care services.",
    img: "/slide/dev-web/preserve-homecare.png",
    invert: true,
  },
  {
    title: "MyJump",
    meta: "16 Pages",
    desc: "A media-driven platform focused on inspiring stories, television appearances, and community engagement.",
    img: "/slide/dev-web/my-jump.png",
    invert: false,
  },
  {
    title: "Vallejo Gallery",
    meta: "30 pages",
    highlight: "3,000+ Products",
    desc: "One of the largest projects completed this semester, featuring a full eCommerce migration, product organization, and search optimization.",
    img: "/slide/dev-web/vallejo-web.png",
    invert: true,
  },
];

const comingSoon = [
  "HVAC & Plumbing",
  "Property Disputes",
  "Personal Injury",
  "DA32 Gaming",
  "Security Team",
  "Desert Maxillofacial",
  "Guide Dogs of the Desert",
  "GodSun Entertainment",
];

function Logo({
  className = "",
  height = 42,
}: {
  className?: string;
  height?: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/isning-logo.png"
      alt="ISNING MULTIMEDIA"
      className={`brand-logo ${className}`.trim()}
      style={{ height, width: "auto" }}
      draggable={false}
    />
  );
}

/** Play dots on upward arcs — center sits below hero; angles 180–360 = top half */
const ORBIT_PLAYS = [
  { a: 205, r: "42vw", s: 26 },
  { a: 228, r: "58vw", s: 30 },
  { a: 248, r: "34vw", s: 24 },
  { a: 265, r: "72vw", s: 28 },
  { a: 278, r: "48vw", s: 22 },
  { a: 298, r: "64vw", s: 26 },
  { a: 318, r: "38vw", s: 24 },
  { a: 335, r: "78vw", s: 28 },
  { a: 352, r: "54vw", s: 22 },
];

function useReveal() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

function useProcessParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const floats = Array.from(
      document.querySelectorAll<HTMLElement>("[data-process-parallax]"),
    );
    if (!floats.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      floats.forEach((element) => {
        const stage = element.closest<HTMLElement>(".process-stage");
        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        const distance = window.innerHeight / 2 - (rect.top + rect.height / 2);
        const speed = Number(element.dataset.processParallax ?? 0);
        const offset = Math.max(-32, Math.min(32, distance * speed));
        element.style.setProperty("--parallax-y", `${offset}px`);
      });
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}

function InfiniteProjectSlider({
  name,
  slides,
}: {
  name: string;
  slides: string[];
}) {
  return (
    <Swiper
      className="case-slider"
      aria-label={`Galería de ${name}`}
      modules={[Autoplay]}
      slidesPerView="auto"
      spaceBetween={12}
      breakpoints={{
        0: { spaceBetween: 8 },
        641: { spaceBetween: 12 },
      }}
      loop
      loopAdditionalSlides={slides.length * 2}
      speed={6000}
      allowTouchMove={false}
      simulateTouch={false}
      loopPreventsSliding={false}
      autoplay={{
        delay: 1,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
        stopOnLastSlide: false,
        waitForTransition: true,
      }}
    >
      {[0, 1, 2].flatMap((copy) =>
        slides.map((src, index) => (
          <SwiperSlide
            className="case-slide"
            key={`${copy}-${src}-${index}`}
            aria-hidden={copy !== 1}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={copy === 1 ? `${name}, pieza ${index + 1}` : ""}
              draggable={false}
            />
          </SwiperSlide>
        )),
      )}
    </Swiper>
  );
}

function InfiniteWebRail({
  slides,
  reverse = false,
}: {
  slides: string[];
  reverse?: boolean;
}) {
  return (
    <Swiper
      className="web-rail"
      aria-label="Proyectos de desarrollo web"
      modules={[Autoplay]}
      slidesPerView="auto"
      spaceBetween={10}
      breakpoints={{
        0: { spaceBetween: 8 },
        641: { spaceBetween: 10 },
      }}
      loop
      loopAdditionalSlides={slides.length * 2}
      speed={10000}
      allowTouchMove={false}
      simulateTouch={false}
      loopPreventsSliding={false}
      autoplay={{
        delay: 1,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
        stopOnLastSlide: false,
        waitForTransition: true,
        reverseDirection: reverse,
      }}
    >
      {[0, 1, 2].flatMap((copy) =>
        slides.map((src, index) => (
          <SwiperSlide
            className="web-shot"
            key={`${copy}-${src}-${index}`}
            aria-hidden={copy !== 1}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={copy === 1 ? `Proyecto web ${index + 1}` : ""}
              draggable={false}
            />
          </SwiperSlide>
        )),
      )}
    </Swiper>
  );
}

export default function Page() {
  const pageRef = useReveal();
  useProcessParallax();
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const caseStudyRef = useRef<HTMLElement | null>(null);
  const portraitRowRef = useRef<HTMLDivElement | null>(null);
  const activeProject = designProjects[activeProjectIndex];

  useEffect(() => {
    const row = portraitRowRef.current;
    if (!row) return;

    const updatePointer = () => {
      const selected = row.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!selected) return;
      const rowRect = row.getBoundingClientRect();
      const tabRect = selected.getBoundingClientRect();
      row.style.setProperty(
        "--project-pointer-x",
        `${tabRect.left - rowRect.left + tabRect.width / 2}px`,
      );
    };

    updatePointer();
    const observer = new ResizeObserver(updatePointer);
    observer.observe(row);
    window.addEventListener("resize", updatePointer);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePointer);
    };
  }, [activeProjectIndex]);

  const selectProject = (index: number) => {
    setActiveProjectIndex(index);
    window.requestAnimationFrame(() => {
      caseStudyRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });
  };

  return (
    <main ref={pageRef as React.RefObject<HTMLElement>} className="page">
      {/* 1. HERO */}
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="hero-glow hero-glow-core" aria-hidden />

        <div className="orbit-system" aria-hidden>
          <span className="orbit o1" />
          <span className="orbit o2" />
          <span className="orbit o3" />
          <span className="orbit o4" />
          <span className="orbit o5" />
          {ORBIT_PLAYS.map((p, i) => (
            <i
              key={i}
              className="orbit-play"
              style={{
                ["--a" as string]: `${p.a}deg`,
                ["--r" as string]: p.r,
                width: p.s,
                height: p.s,
                animationDelay: `${i * 0.35}s`,
              }}
            />
          ))}
        </div>

        <div className="hero-content">
          <header className="brand-lockup reveal">
            <Logo height={48} />
          </header>

          <h1 className="reveal">
            Informe Creativo de
            <br />
            mitad de Año 2026
          </h1>
          <p className="hero-lead reveal">
            Seis meses de ideas, diseño y experiencias digitales creadas para
            ayudar a cada marca a destacar.
          </p>
          <p className="hero-dates reveal">Enero — Junio 2026</p>
          <a className="btn-gold reveal" href="#informe">
            Explorar el informe
          </a>
        </div>
      </section>

      {/* 2. CREANDO — overlaps hero */}
      <section className="creando" id="informe">
        <div className="creando-glow" aria-hidden />
        <div className="creando-panel">
          <h2 className="creando-title reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/creando-ref-lg.png"
              alt="Medio Año Creando"
              draggable={false}
            />
          </h2>

          <p className="creando-copy reveal">
            Durante la primera mitad del año, los departamentos de Diseño
            Gráfico y Desarrollo Web transformaron ideas, estrategias y
            objetivos comerciales en soluciones visuales claras, funcionales y
            memorables.
          </p>
          <p className="creando-copy muted reveal">
            Este informe reúne una selección de los proyectos que mejor
            representan nuestra evolución creativa, colaboración y compromiso
            con cada cliente.
          </p>
        </div>
      </section>

      {/* 3. IMPACTO — yellow pillar is leftmost of the team row, extends into mountain */}
      <section className="impacto">
        <div className="impacto-compose reveal">
          <div className="impacto-pillar" aria-hidden>
            <div className="yellow-pillar" />
          </div>

          <div className="impacto-main">
            <div className="team-row">
              {team.map((src, i) => (
                <figure key={i} className={`team-card team-${i + 1}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Miembro del equipo ${i + 1}`} />
                </figure>
              ))}
            </div>

            <div className="stats">
              <h2>
                Nuestros números
                <br />
                <span>de Impacto</span>
              </h2>
              <div className="stats-grid">
                {impactStats.map(({ n, label, icon }, i) => (
                  <article key={i} className="stat-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="stat-ico" src={icon} alt="" />
                    <div>
                      <strong>{n}</strong>
                      <span>{label}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Mountain stays outside impacto-compose so it can extend below it. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="peak-bg" src="/impacto/montain-final.png" alt="" />
      </section>

      {/* 4. DISEÑO GRÁFICO INTRO */}
      <section className="dg-intro">
        <span className="badge-03 reveal">03</span>
        <h2 className="reveal">
          <span className="gold">Diseño</span>
          <br />
          Gráfico
        </h2>
        <p className="reveal">
          Creamos piezas que comunican con claridad, fortalecen identidades y
          mantienen cada marca consistente en todos sus canales.
        </p>
        <div className="device-collage reveal">
          <img
            className="image-diseno"
            src="/impacto/graphic-mockup.png"
            alt=""
          />
        </div>
      </section>

      {/* 5. DISEÑAR CON PROPÓSITO */}
      <section className="proposito">
        <div className="pill-label reveal">Lo que desarrollamos:</div>
        <ul className="service-line reveal">
          {[
            <>
              Identidad <br /> de marca
            </>,
            <>
              Contenido para <br /> redes sociales
            </>,
            <>
              Campañas <br /> publicitarias
            </>,
            <>Presentaciones</>,
            <>
              Materiales <br /> impresos
            </>,
            <>
              Diseño para <br /> sitios web
            </>,
          ].map((service, index) => (
            <li key={index}>{service}</li>
          ))}
        </ul>

        <h2 className="purpose-lockup reveal">
          <span className="white">Diseñar</span>
          <span className="script">con</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="pen"
            src="/icons/creando/pen.svg"
            alt=""
            aria-hidden="true"
          />
          <span className="serif">Propósito</span>
        </h2>

        <div className="q-row reveal">
          <p>Cada pieza comienza con una pregunta:</p>
          <p>¿Qué necesita comunicar la marca?</p>
        </div>
        <p className="proposito-body reveal">
          A partir de ahí, combinamos estrategia, jerarquía visual y creatividad
          para desarrollar diseños que no solo se ven bien, sino que cumplen una
          función.
        </p>

        <div className="claro-wrap reveal">
          <h3 className="claro">
            Claro. <span>&nbsp;Consistente</span>
          </h3>
        </div>
      </section>

      {/* 6. PROYECTOS DESTACADOS DG */}
      <section className="dg-projects">
        <div className="process-stage reveal">
          <div className="glass">
            <h3>Nuestro Proceso de Diseño</h3>
            <div className="process-grid five">
              {designProcess.map((c) => (
                <article key={c.n} className={`p-card ${c.tone}`}>
                  <span className="num">{c.n}</span>
                  <h4>{c.t}</h4>
                  <p>{c.d}</p>
                </article>
              ))}
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="process-float process-cube process-cube-tl"
            src="/icons/creando/cube.png"
            alt=""
            aria-hidden="true"
            data-process-parallax="-0.055"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="process-float process-ball process-ball-tr"
            src="/icons/creando/ball.png"
            alt=""
            aria-hidden="true"
            data-process-parallax="0.035"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="process-float process-ball process-ball-bl"
            src="/icons/creando/ball.png"
            alt=""
            aria-hidden="true"
            data-process-parallax="-0.075"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="process-float process-cube process-cube-br"
            src="/icons/creando/cube.png"
            alt=""
            aria-hidden="true"
            data-process-parallax="0.065"
          />
        </div>

        <p className="kicker reveal">PROYECTOS DESTACADOS</p>
        <h2 className="reveal">
          Diseño <em>Gráfico</em>
        </h2>
        <div
          ref={portraitRowRef}
          className="portrait-row reveal"
          role="tablist"
          aria-label="Proyectos destacados"
        >
          {designProjects.map((p, index) => (
            <div
              key={p.name}
              className={`project-tab-shell${activeProjectIndex === index ? " active" : ""}`}
            >
              <button
                id={`project-tab-${index}`}
                className="project-tab"
                type="button"
                role="tab"
                aria-selected={activeProjectIndex === index}
                aria-controls="project-case-panel"
                onClick={() => selectProject(index)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.name} />
                <div className="project-caption">{p.shortName}</div>
              </button>
            </div>
          ))}
          <div className="project-pointer" aria-hidden="true" />
        </div>
      </section>

      {/* 7. ACTIVE DESIGN PROJECT */}
      <section
        ref={caseStudyRef}
        id="project-case-panel"
        className="case-showcase"
        role="tabpanel"
        aria-labelledby={`project-tab-${activeProjectIndex}`}
      >
        <div
          key={`${activeProject.name}-backdrop`}
          className="case-backdrop"
          style={{ backgroundImage: `url(${activeProject.hero})` }}
          aria-hidden="true"
        />

        <div className="case-main">
          <div className="case-copy">
            <h2>{activeProject.name}</h2>
            <p className="meta">{activeProject.meta}</p>
            <p>{activeProject.description}</p>
          </div>
          <div className="case-visual" aria-hidden="true">
            <span className="big-mark">{activeProject.mark}</span>
          </div>
        </div>

        <div className="case-gallery">
          <InfiniteProjectSlider
            key={activeProject.name}
            name={activeProject.name}
            slides={activeProject.slides}
          />
        </div>
      </section>

      {/* 8. DESARROLLO WEB */}
      <section className="web-intro">
        <div className="web-head reveal">
          <h2>Desarrollo Web</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="astronaut"
            src="/icons/creando/astronaut.svg"
            alt=""
            aria-hidden="true"
          />
        </div>
        <p className="reveal">
          Creamos experiencias digitales modernas, intuitivas y estratégicamente
          diseñadas para conectar marcas con sus audiencias.
        </p>
        <h3 className="reveal">Lo que desarrollamos:</h3>
        <div className="pills reveal" aria-label="Servicios de desarrollo web">
          {[webPills.slice(0, 4), webPills.slice(4)].map((row, rowIndex) => (
            <div className="pills-row" key={rowIndex}>
              {row.map((pill) => (
                <span key={pill}>{pill}</span>
              ))}
            </div>
          ))}
        </div>
        <div className="web-rails reveal">
          <InfiniteWebRail slides={webSliderShots} />
          <InfiniteWebRail slides={[...webSliderShots].reverse()} reverse />
        </div>
      </section>

      {/* 9. PROCESO WEB */}
      <section className="proceso-web">
        <h2 className="reveal">Nuestro Proceso Web</h2>
        <div className="process-grid six reveal">
          {webProcess.map((c) => (
            <article key={c.n} className={`p-card ${c.tone}`}>
              <span className="num">{c.n}</span>
              <h4>{c.t}</h4>
              <p>{c.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 13. FEATURED WEB PROJECTS */}
      <section className="featured-web">
        <div className="featured-head">
          <div>
            <p className="kicker dark">PROYECTOS DESTACADOS</p>
            <h2>
              Desarrollo <em>Web</em>
            </h2>
          </div>
          <div className="online">
            ONLINE <i />
          </div>
        </div>

        <article className="willow-feature reveal">
          <div className="willow-copy">
            <h3>{featuredSites[0].title}</h3>
            <p className="meta">{featuredSites[0].meta}</p>
            <p>{featuredSites[0].desc}</p>
          </div>
          <div
            className="willow-visual"
            aria-label="Desert Willow Dentistry website"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="willow-screen willow-screen-back"
              src={featuredSites[0].img}
              alt=""
              aria-hidden="true"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="willow-screen willow-screen-front"
              src={featuredSites[0].img}
              alt="Desert Willow Dentistry website"
            />
          </div>
        </article>

        <article className="exodus-feature reveal">
          <div className="exodus-visual" aria-label="Exodus CBD website">
            <div className="exodus-mockups">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="exodus-screen exodus-screen-front"
                src={featuredSites[1].img}
                alt="Exodus CBD website"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="exodus-screen exodus-screen-back"
                src={featuredSites[1].imgSecondary}
                alt=""
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="exodus-copy">
            <h3>{featuredSites[1].title}</h3>
            <p className="meta">{featuredSites[1].meta}</p>
            <p>{featuredSites[1].desc}</p>
          </div>
        </article>

        <article className="alz-feature reveal">
          <div className="alz-copy">
            <h3>{featuredSites[2].title}</h3>
            <p className="meta">{featuredSites[2].meta}</p>
            <p>{featuredSites[2].desc}</p>
          </div>
          <div
            className="alz-visual"
            aria-label="Alzheimer's Coachella Valley website"
          >
            <div className="alz-mockups">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="alz-screen alz-screen-back"
                src={featuredSites[2].imgSecondary}
                alt=""
                aria-hidden="true"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="alz-screen alz-screen-front"
                src={featuredSites[2].img}
                alt="Alzheimer's Coachella Valley website"
              />
            </div>
          </div>
        </article>
      </section>

      {/* 14. READY FOR LAUNCH */}
      <section className="ready">
        <h2 className="reveal">
          Ready For <span>Launch</span>
        </h2>
        <div className="launch-list">
          {featuredSites.slice(3).map((site, index) => (
            <article
              key={site.title}
              className={`launch-project ${index % 2 ? "reverse" : ""} reveal`}
            >
              <div className="launch-shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={site.img} alt={`${site.title} website`} />
              </div>
              <div className="launch-copy">
                <h3>{site.title}</h3>
                <p className="meta">{site.meta}</p>
                {site.highlight && (
                  <p className="highlight">{site.highlight}</p>
                )}
                <p className="description">{site.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 15. CURRENTLY IN DEV */}
      <section className="in-dev">
        <h2 className="reveal">Currently in Development</h2>
        <div className="dev-grid reveal">
          {comingSoon.map((name, i) => {
            const hasPreview = i < 3 || i === 4;

            return (
              <figure key={name} className={hasPreview ? "preview" : "pending"}>
                {hasPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={developmentPreviews[i === 4 ? 3 : i]} alt={name} />
                ) : (
                  <>
                    <div className="soon">
                      <span>
                        COMING
                        <br />
                        SOON
                      </span>
                    </div>
                    <figcaption>{name}</figcaption>
                  </>
                )}
              </figure>
            );
          })}
        </div>
      </section>

      {/* 18. DETRÁS */}
      <section className="detras">
        <div className="detras-top reveal">
          <div>
            <p className="gold-line">Detrás de cada</p>
            <h2>Proyecto</h2>
            <p className="sub">
              Cada resultado es producto de la colaboración, investigación,
              revisión y atención a los detalles.
            </p>
          </div>
          <div className="avatars">
            {projectTeam.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt={`Project team member ${i + 1}`} />
            ))}
          </div>
        </div>

        <div className="values reveal">
          {[
            ["Ideas que evolucionan.", "/impacto/ideas.jpg", "white"],
            ["Equipos que colaboran.", "/impacto/equipos.jpg", "white"],
            ["Marcas que crecen.", "/impacto/marcas.jpg", "gold"],
          ].map(([t, img, color], i) => (
            <article key={t as string} style={{ ["--d" as string]: i }}>
              <h3 className={color as string}>{t as string}</h3>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img as string} alt="" />
            </article>
          ))}
        </div>

        <div className="meses reveal">
          <div className="six">6</div>
          <div className="meses-text">
            <span>Meses</span>
            <span>Completados</span>
          </div>
        </div>
        <div className="progress reveal" aria-hidden>
          <i />
        </div>
      </section>

      {/* 19. FOOTER */}
      <footer className="footer">
        <div className="footer-top reveal">
          <h2>Lo que sigue</h2>
          <p>
            Más creatividad. Más innovación.
            <br />
            Más experiencias digitales. Más resultados.
          </p>
        </div>

        <div className="footer-brand reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="footer-logo"
            src="/brand/isning-logo.svg"
            alt="ISNING Multimedia"
          />
        </div>
        <p className="services reveal">
          Diseño Gráfico • Desarrollo Web • Producción de Video • Marketing
          Digital
        </p>
        <p className="tagline reveal">
          Soluciones creativas diseñadas para
          <br />
          ayudar a las marcas a destacar.
        </p>

        <div className="footer-team reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="footer-team-image"
            src="/impacto/Grupo.png"
            alt="ISNING Multimedia team"
          />
        </div>
      </footer>

      <style jsx global>{`
        :root {
          --yellow: #ffcc00;
          --yellow-deep: #c49200;
          --black: #000000;
          --ink: #0a0a0a;
          --cream: #f7f5f0;
          --muted: rgba(255, 255, 255, 0.72);
          --r: 24px;
          --max: 1120px;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: var(--font-sans), "Inter", system-ui, sans-serif;
          background: var(--black);
          color: #fff;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }

        img {
          display: block;
          max-width: 100%;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        .page {
          width: 100%;
          overflow-x: hidden;
        }

        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.8s ease,
            transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal.in {
          opacity: 1;
          transform: none;
        }

        /* Restrained section-entry motion */
        :where(
          .impacto-compose.reveal .team-card,
          .impacto-compose.reveal .stat-card,
          .service-line.reveal li,
          .process-stage.reveal .p-card,
          .process-grid.reveal .p-card,
          .portrait-row.reveal .project-tab-shell,
          .pills.reveal .pills-row span,
          .dev-grid.reveal figure,
          .values.reveal article,
          .q-row.reveal > p,
          .detras-top.reveal > *,
          .footer-top.reveal > *
        ) {
          opacity: 0;
          translate: 0 -16px;
          transition:
            opacity 560ms ease var(--entry-delay, 0ms),
            translate 680ms cubic-bezier(0.22, 1, 0.36, 1)
              var(--entry-delay, 0ms);
          will-change: opacity, translate;
        }
        :where(
          .impacto-compose.reveal.in .team-card,
          .impacto-compose.reveal.in .stat-card,
          .service-line.reveal.in li,
          .process-stage.reveal.in .p-card,
          .process-grid.reveal.in .p-card,
          .portrait-row.reveal.in .project-tab-shell,
          .pills.reveal.in .pills-row span,
          .dev-grid.reveal.in figure,
          .values.reveal.in article,
          .q-row.reveal.in > p,
          .detras-top.reveal.in > *,
          .footer-top.reveal.in > *
        ) {
          opacity: 1;
          translate: 0 0;
        }
        :where(
          .team-card,
          .stat-card,
          .service-line li,
          .p-card,
          .project-tab-shell,
          .pills-row span,
          .dev-grid figure,
          .values article
        ):nth-child(1) {
          --entry-delay: 40ms;
        }
        :where(
          .team-card,
          .stat-card,
          .service-line li,
          .p-card,
          .project-tab-shell,
          .pills-row span,
          .dev-grid figure,
          .values article
        ):nth-child(2) {
          --entry-delay: 95ms;
        }
        :where(
          .team-card,
          .stat-card,
          .service-line li,
          .p-card,
          .project-tab-shell,
          .pills-row span,
          .dev-grid figure,
          .values article
        ):nth-child(3) {
          --entry-delay: 150ms;
        }
        :where(
          .stat-card,
          .service-line li,
          .p-card,
          .pills-row span,
          .dev-grid figure
        ):nth-child(4) {
          --entry-delay: 205ms;
        }
        :where(
          .stat-card,
          .service-line li,
          .p-card,
          .pills-row span,
          .dev-grid figure
        ):nth-child(5) {
          --entry-delay: 260ms;
        }
        :where(
          .service-line li,
          .p-card,
          .pills-row span,
          .dev-grid figure
        ):nth-child(6) {
          --entry-delay: 315ms;
        }
        .dev-grid figure:nth-child(7) {
          --entry-delay: 370ms;
        }
        .dev-grid figure:nth-child(8) {
          --entry-delay: 425ms;
        }

        :where(
          .willow-feature.reveal .willow-screen,
          .exodus-feature.reveal .exodus-screen,
          .alz-feature.reveal .alz-screen
        ) {
          opacity: 0;
          translate: 0 18px;
          transition:
            opacity 600ms ease var(--entry-delay, 80ms),
            translate 760ms cubic-bezier(0.22, 1, 0.36, 1)
              var(--entry-delay, 80ms);
        }
        :where(
          .willow-feature.reveal.in .willow-screen,
          .exodus-feature.reveal.in .exodus-screen,
          .alz-feature.reveal.in .alz-screen
        ) {
          opacity: 1;
          translate: 0 0;
        }
        :where(.willow-screen-front, .exodus-screen-front, .alz-screen-front) {
          --entry-delay: 170ms;
        }

        .launch-project.reveal .launch-shot,
        .launch-project.reveal .launch-copy {
          opacity: 0;
          transition:
            opacity 580ms ease,
            translate 720ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .launch-project.reveal .launch-shot {
          translate: -18px 0;
        }
        .launch-project.reveal .launch-copy {
          translate: 18px 0;
          transition-delay: 80ms;
        }
        .launch-project.reveal.in .launch-shot,
        .launch-project.reveal.in .launch-copy {
          opacity: 1;
          translate: 0 0;
        }
        .launch-project.reverse.reveal .launch-shot {
          translate: 18px 0;
        }
        .launch-project.reverse.reveal .launch-copy {
          translate: -18px 0;
        }

        .web-rails.reveal .web-rail {
          opacity: 0;
          transition:
            opacity 650ms ease,
            translate 780ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .web-rails.reveal .web-rail:first-child {
          translate: -18px 0;
        }
        .web-rails.reveal .web-rail:last-child {
          translate: 18px 0;
          transition-delay: 90ms;
        }
        .web-rails.reveal.in .web-rail {
          opacity: 1;
          translate: 0 0;
        }

        /* HERO */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          text-align: center;
          padding: 56px 24px 280px;
          overflow: hidden;
          background: #000;
        }
        .hero-glow {
          position: absolute;
          left: 50%;
          bottom: -5%;
          width: 140%;
          height: 70%;
          transform: translateX(-50%);
          background: radial-gradient(
            ellipse 65% 50% at 50% 85%,
            rgba(255, 196, 0, 0.55) 0%,
            rgba(212, 140, 0, 0.32) 25%,
            rgba(120, 70, 0, 0.14) 48%,
            transparent 70%
          );
          pointer-events: none;
          animation: pulseGlow 5s ease-in-out infinite;
          z-index: 0;
        }
        .hero-glow-core {
          width: 90%;
          height: 45%;
          bottom: 8%;
          background: radial-gradient(
            ellipse at 50% 70%,
            rgba(255, 220, 80, 0.5) 0%,
            rgba(255, 180, 0, 0.22) 35%,
            transparent 68%
          );
          filter: blur(8px);
          animation-delay: -1.5s;
        }
        @keyframes pulseGlow {
          0%,
          100% {
            opacity: 0.9;
          }
          50% {
            opacity: 1;
          }
        }

        /* Solar system — center below hero so arcs arch UP */
        .orbit-system {
          position: absolute;
          left: 50%;
          bottom: 8%;
          width: 0;
          height: 0;
          z-index: 1;
          pointer-events: none;
        }
        .orbit {
          position: absolute;
          left: 50%;
          top: 50%;
          border: 1px solid rgba(255, 204, 0, 0.28);
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }
        .orbit.o1 {
          width: 56vw;
          height: 56vw;
          min-width: 360px;
          min-height: 360px;
        }
        .orbit.o2 {
          width: 78vw;
          height: 78vw;
          min-width: 520px;
          min-height: 520px;
          border-color: rgba(255, 204, 0, 0.22);
        }
        .orbit.o3 {
          width: 102vw;
          height: 102vw;
          min-width: 700px;
          min-height: 700px;
          border-color: rgba(255, 204, 0, 0.16);
        }
        .orbit.o4 {
          width: 128vw;
          height: 128vw;
          min-width: 900px;
          min-height: 900px;
          border-color: rgba(255, 204, 0, 0.12);
        }
        .orbit.o5 {
          width: 156vw;
          height: 156vw;
          min-width: 1100px;
          min-height: 1100px;
          border-color: rgba(255, 204, 0, 0.08);
        }
        .orbit-play {
          position: absolute;
          left: 0;
          top: 0;
          border-radius: 50%;
          background: var(--yellow);
          box-shadow: 0 0 18px rgba(255, 204, 0, 0.45);
          transform: rotate(var(--a)) translate(var(--r))
            rotate(calc(-1 * var(--a)));
          margin: 0;
          animation: orbitFloat 3.6s ease-in-out infinite;
        }
        .orbit-play::after {
          content: "";
          position: absolute;
          inset: 28% 26% 28% 34%;
          background: #111;
          clip-path: polygon(0 0, 100% 50%, 0 100%);
        }
        @keyframes orbitFloat {
          0%,
          100% {
            filter: brightness(1);
          }
          50% {
            filter: brightness(1.15);
          }
        }
        @keyframes floatPlay {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .hero-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 720px;
          margin-top: 8px;
        }

        .image-diseno {
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .brand-lockup {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 72px;
        }
        .brand-logo {
          display: block;
          object-fit: contain;
          max-width: min(320px, 80vw);
        }

        .hero h1 {
          font-size: clamp(2.4rem, 6vw, 4.4rem);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.03em;
          max-width: 16ch;
        }
        .hero-lead {
          margin-top: 22px;
          max-width: 42ch;
          color: rgba(255, 255, 255, 0.88);
          font-size: 1.05rem;
          line-height: 1.55;
        }
        .hero-dates {
          margin-top: 18px;
          color: var(--yellow);
          font-weight: 700;
          letter-spacing: 0.04em;
        }
        .btn-gold {
          margin-top: 36px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 36px;
          border-radius: 999px;
          background: linear-gradient(
            180deg,
            #ffe566 0%,
            #ffcc00 45%,
            #c49200 100%
          );
          color: #111;
          font-weight: 700;
          box-shadow: 0 10px 30px rgba(255, 204, 0, 0.28);
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }
        .btn-gold:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 36px rgba(255, 204, 0, 0.4);
        }

        /* CREANDO + IMPACTO — proportions measured from supplied landing */
        .creando {
          position: relative;
          z-index: 3;
          margin-top: -220px;
          padding: 0;
          background: transparent;
          isolation: isolate;
        }
        .creando-glow {
          position: absolute;
          left: 50%;
          top: -35%;
          width: min(1100px, 120%);
          height: 70%;
          transform: translateX(-50%);
          background: radial-gradient(
            ellipse 70% 55% at 50% 55%,
            rgba(255, 210, 40, 0.55) 0%,
            rgba(255, 170, 0, 0.28) 32%,
            rgba(140, 80, 0, 0.1) 55%,
            transparent 72%
          );
          filter: blur(2px);
          pointer-events: none;
          z-index: 0;
        }
        .creando-panel {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: none;
          margin: 0;
          background: transparent;
          padding: clamp(58px, 7vw, 78px) 0 clamp(88px, 7vw, 104px);
          text-align: center;
          border: none;
          box-shadow: none;
        }

        .creando-panel::before {
          content: "";
          position: absolute;
          inset: -32px -38px 0;
          z-index: -1;
          background: black;
          border: 2px solid rgba(255, 204, 0, 0.1);
          border-bottom: 0;
          border-radius: 205px 205px 0 0;

          pointer-events: none;
        }

        .creando-panel > * {
          position: relative;
          z-index: 1;
        }
        .creando-title {
          position: relative;
          display: block;
          width: min(80vw, 890px);
          line-height: 0;
          margin: 0;
          margin-inline: auto;
        }
        .creando-title img {
          display: block;
          width: 100%;
          height: auto;
        }
        .creando-copy {
          margin: clamp(7px, 1vw, 12px) auto 0;
          width: min(62%, 690px);
          max-width: none;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
          font-size: clamp(0.68rem, 1.06vw, 0.82rem);
        }
        .creando-copy.muted {
          margin-top: clamp(14px, 2vw, 22px);
          font-size: clamp(0.68rem, 1.06vw, 0.82rem);
          color: rgba(255, 255, 255, 0.75);
        }

        .impacto {
          position: relative;
          z-index: 4;
          margin-top: max(-82px, -7.4vw);
          padding: 0;
          background: #000;
          isolation: isolate;
          overflow: hidden;
        }
        .impacto-compose {
          position: relative;
          width: 100%;
          max-width: 1440px;
          aspect-ratio: 900 / 758;
          margin: 0 auto;
        }
        .impacto-pillar {
          position: absolute;
          left: 15.67%;
          top: 12.66%;
          width: 18.22%;
          height: 64.25%;
          z-index: 0;
        }
        .yellow-pillar {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            #ffd006 0%,
            #f3c400 38%,
            #4b3b00 100%
          );
          border-radius: clamp(12px, 1.7vw, 20px);
          z-index: 0;
        }
        .peak-bg {
          position: absolute;
          display: block;
          width: min(100%, 1440px);
          height: 60%;
          left: 50%;
          bottom: 0;
          object-fit: contain;
          transform: translateX(-80.2%);
          z-index: 5;
          pointer-events: none;
        }

        .impacto-main {
          position: absolute;
          inset: 0;
          z-index: 3;
        }
        .team-row {
          position: absolute;
          left: 35.78%;
          top: 11%;
          width: 46.45%;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.35vw;
          align-items: start;
          margin: 0;
        }
        .team-card {
          margin: 0;
          background: var(--yellow);
          border-radius: clamp(10px, 1.45vw, 17px);
          overflow: hidden;
          aspect-ratio: 162 / 182;
        }
        .team-card.team-1 {
          margin-top: 0;
        }
        .team-card.team-2 {
          margin-top: min(2vw, 22px);
        }
        .team-card.team-3 {
          margin-top: 0;
        }
        .team-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }
        .stats {
          position: absolute;
          left: 41%;
          top: 45.4%;
          width: 46.1%;
          z-index: 2;
          margin: 0;
          padding: 0;
        }
        .stats h2 {
          font-size: clamp(1.55rem, 3.25vw, 2.52rem);
          font-weight: 800;
          line-height: 0.93;
          margin: 0 0 5.3vw;
          letter-spacing: -0.055em;
        }
        .stats h2 span {
          color: var(--yellow);
        }
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.9vw 1.2vw;
          width: 100%;
          margin-left: 40px;
        }
        .stat-card {
          display: flex;
          gap: 0.65vw;
          align-items: center;
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: clamp(8px, 1.15vw, 13px);
          padding: 0.55vw;
          background: #000;
          min-height: 0;
          aspect-ratio: 204 / 63;
        }
        .stat-card:last-child {
          grid-column: 2;
        }
        .stat-ico {
          width: 25%;
          height: auto;
          border-radius: 0;
          flex-shrink: 0;
          object-fit: cover;
          display: block;
        }
        .stat-card strong {
          display: block;
          color: #ffe302;
          font-size: clamp(1.25rem, 3.4vw, 2.6rem);
          font-weight: 500;
          line-height: 1;
          letter-spacing: -0.02em;
        }
        .stat-card span {
          display: block;
          margin-top: 3px;
          font-size: clamp(0.48rem, 1.05vw, 0.78rem);
          color: rgba(255, 255, 255, 0.88);
          line-height: 1.2;
        }

        /* DG INTRO */
        .dg-intro {
          text-align: center;
          padding: 80px 24px 0;
          position: relative;
        }
        .badge-03 {
          display: inline-grid;
          place-items: center;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: var(--yellow);
          color: #111;
          font-weight: 800;
          margin-bottom: 18px;
        }
        .dg-intro h2 {
          font-size: clamp(3rem, 8vw, 5.5rem);
          font-weight: 900;
          line-height: 0.95;
          letter-spacing: -0.04em;
        }
        .dg-intro h2 .gold {
          color: var(--yellow);
        }
        .dg-intro > p {
          margin: 18px auto 40px;
          max-width: 48ch;
          color: var(--muted);
          line-height: 1.6;
        }
        .device-collage {
          position: relative;
          width: min(100%, 920px);
          max-width: 920px;
          margin: 0 auto;
        }
        .collage-glow {
          position: absolute;
          inset: 20% 15%;
          background: radial-gradient(
            circle,
            rgba(255, 204, 0, 0.28),
            transparent 70%
          );
          filter: blur(10px);
        }
        .device {
          position: absolute;
          border-radius: 18px;
          overflow: hidden;
          border: 3px solid #222;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
          background: #111;
        }
        .device img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .d-0 {
          width: 160px;
          height: 220px;
          left: 8%;
          top: 40px;
          transform: rotate(-8deg);
        }
        .d-1 {
          width: 200px;
          height: 140px;
          left: 28%;
          top: 20px;
          transform: rotate(4deg);
        }
        .d-2 {
          width: 120px;
          height: 210px;
          left: 48%;
          top: 10px;
        }
        .d-3 {
          width: 210px;
          height: 150px;
          right: 16%;
          top: 50px;
          transform: rotate(-3deg);
        }
        .d-4 {
          width: 140px;
          height: 190px;
          right: 4%;
          top: 90px;
          transform: rotate(7deg);
        }

        /* PROPÓSITO */
        .proposito {
          position: relative;
          background: var(--yellow);
          color: #111;
          padding: clamp(76px, 8vw, 100px) clamp(16px, 3vw, 24px)
            clamp(58px, 7vw, 80px);
          text-align: center;
          overflow: hidden;
        }

        .dg-intro::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -70px;
          height: 140px;
          background: #000;
          border-radius: 0 0 90px 90px;
          z-index: 2;
          pointer-events: none;
        }

        .pill-label {
          display: inline-block;
          background: #111;
          color: var(--yellow);
          padding: 10px 22px;
          border-radius: 999px;
          font-weight: 700;
          font-size: 0.92rem;
          position: relative;
          z-index: 1;
        }
        .service-line {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          width: min(100%, 1240px);
          gap: 0;
          margin: clamp(36px, 5vw, 50px) auto;
          font-weight: 700;
          font-size: clamp(0.92rem, 1.55vw, 1.45rem);
        }
        .service-line li {
          min-width: 0;
          padding: 4px clamp(8px, 1.5vw, 20px);
          border-right: 1px solid #111;
          display: flex;
          justify-content: center;
          align-items: center;
          line-height: 1.05;
        }
        .service-line li:last-child {
          border-right: 0;
        }
        .proposito > h2.purpose-lockup {
          position: relative;
          display: block;
          width: min(100%, 520px);
          aspect-ratio: 459 / 155;
          margin: 0 auto 56px;
          container-type: inline-size;
        }
        .proposito .white {
          position: absolute;
          left: 5%;
          top: 10%;
          z-index: 1;
          color: #fff;
          font-size: 12cqw;
          font-weight: 900;
          letter-spacing: -0.065em;
          line-height: 0.88;
          white-space: nowrap;
        }
        .proposito .script {
          position: absolute;
          left: 37%;
          top: 36%;
          z-index: 4;
          color: #fff;
          font-family: var(--font-sans), "Inter", system-ui, sans-serif;
          font-size: 11cqw;
          font-weight: 900;
          letter-spacing: -0.07em;
          line-height: 0.85;
        }
        .proposito .serif {
          position: absolute;
          left: 33%;
          top: 58%;
          z-index: 5;
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 12cqw;
          font-weight: 600;
          letter-spacing: -0.055em;
          line-height: 0.9;
          white-space: nowrap;
        }
        .pen {
          position: absolute;
          left: 56%;
          top: -15%;
          z-index: 3;
          width: 25cqw;
          height: auto;
          object-fit: contain;
          pointer-events: none;
          transform: rotate(-155deg);
        }
        .q-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          max-width: 820px;
          margin: 0 auto 30px;
          font-weight: 800;
          text-align: left;
          font-size: clamp(1.25rem, 3vw, 1.875rem);
          line-height: 1.08;
        }
        .proposito-body {
          max-width: 800px;
          margin: 0 auto 48px;
          line-height: 1.6;
        }
        .claro-wrap {
          position: relative;
          width: min(100%, 1000px);
          margin: clamp(28px, 4vw, 48px) auto clamp(64px, 8vw, 96px);
          padding-inline: clamp(12px, 2vw, 24px);
        }
        .claro {
          display: flex;
          justify-content: center;
          align-items: baseline;
          font-size: clamp(2.4rem, 9.35vw, 6.5rem);
          font-weight: 900;
          line-height: 0.9;
          letter-spacing: -0.075em;
          text-align: center;
          white-space: nowrap;
        }
        .claro span {
          background: linear-gradient(
            90deg,
            #111 0%,
            #111 22%,
            rgba(17, 17, 17, 0.72) 45%,
            rgba(17, 17, 17, 0.24) 72%,
            rgba(17, 17, 17, 0) 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .process-stage {
          position: relative;
          isolation: isolate;
          width: min(100%, 1110px);
          margin: 0 auto clamp(88px, 10vw, 140px);
          padding: clamp(78px, 8vw, 96px) clamp(62px, 7.2vw, 104px)
            clamp(54px, 6vw, 72px);
        }
        .glass {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 902px;
          margin: 0 auto;
          padding: clamp(34px, 4vw, 40px) clamp(54px, 6vw, 68px)
            clamp(36px, 4.5vw, 40px);
          border-radius: 22px;
          background: rgba(216, 216, 216, 0.78);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.78);
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.07);
        }
        .glass h3 {
          max-width: 12ch;
          margin: 0 auto clamp(30px, 4vw, 38px);
          font-size: clamp(2rem, 3.5vw, 2.65rem);
          font-weight: 900;
          line-height: 1.03;
          letter-spacing: -0.055em;
          text-align: center;
        }
        .process-grid {
          display: grid;
          gap: 4px;
        }
        .process-grid.five {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        .process-grid.six {
          grid-template-columns: repeat(3, 1fr);
        }
        .p-card {
          position: relative;
          text-align: left;
          border-radius: 13px;
          padding: 56px 18px 18px;
          min-height: 180px;
          overflow: hidden;
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.035);
          transition:
            transform 220ms ease,
            box-shadow 220ms ease,
            filter 220ms ease;
        }
        .p-card:hover {
          z-index: 2;
          transform: translateY(-7px) scale(1.015);
          box-shadow: 0 18px 34px rgba(0, 0, 0, 0.16);
          filter: saturate(1.06);
        }
        .process-grid:has(.p-card:hover) .p-card:not(:hover) {
          filter: saturate(0.8);
        }
        .p-card .num {
          position: absolute;
          top: 8px;
          right: 13px;
          font-size: clamp(2rem, 3.1vw, 2.65rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.06em;
        }
        .p-card h4 {
          font-size: clamp(1.12rem, 1.9vw, 1.45rem);
          margin-bottom: 5px;
          line-height: 1;
          letter-spacing: -0.045em;
        }
        .p-card p {
          font-size: clamp(0.62rem, 0.95vw, 0.72rem);
          line-height: 1.38;
          opacity: 0.9;
          letter-spacing: normal !important;
        }
        .p-card.white {
          background: #fff;
          color: #111;
        }
        .p-card.white .num {
          color: var(--yellow);
        }
        .p-card.yellow {
          background: var(--yellow);
          color: #111;
        }
        .p-card.yellow .num {
          color: #111;
        }
        .p-card.black {
          background: #111;
          color: #fff;
        }
        .p-card.black .num {
          color: var(--yellow);
        }
        .process-float {
          position: absolute;
          z-index: 3;
          display: block;
          height: auto;
          pointer-events: none;
          user-select: none;
          will-change: transform;
          transform: translate3d(0, var(--parallax-y, 0px), 0)
            rotate(var(--float-rotation, 0deg));
        }
        .process-cube-tl {
          --float-rotation: -12deg;
          top: clamp(38px, 4.2vw, 48px);
          left: clamp(2px, 2.4vw, 28px);
          width: clamp(88px, 10vw, 112px);
        }
        .process-ball-tr {
          top: clamp(-100px, -4vw, -42px);
          right: clamp(-46px, -2.6vw, -28px);
          width: clamp(210px, 25vw, 282px);
        }
        .process-ball-bl {
          bottom: clamp(14px, 2vw, 24px);
          left: clamp(18px, 4vw, 45px);
          width: clamp(68px, 7.5vw, 84px);
        }
        .process-cube-br {
          --float-rotation: 8deg;
          right: clamp(-14px, -0.8vw, -6px);
          bottom: clamp(60px, 7vw, 78px);
          width: clamp(112px, 13vw, 146px);
          z-index: -1;
        }

        /* DG PROJECTS */
        .dg-projects {
          position: relative;
          background: var(--cream);
          color: #111;
          padding: 0 24px 48px;
          text-align: center;
        }
        .kicker {
          letter-spacing: 0.22em;
          font-size: 0.75rem;
          font-weight: 700;
          margin-bottom: 10px;
        }
        .kicker.dark {
          color: #111;
        }
        .dg-projects h2 {
          font-family: var(--font-sans), "Inter", system-ui, sans-serif;
          font-size: clamp(2.4rem, 5vw, 3.6rem);
          font-weight: 900;
          letter-spacing: -0.06em;
          margin-bottom: 36px;
        }
        .dg-projects h2 em {
          font-family: var(--font-serif), Georgia, serif;
          font-style: italic;
          font-weight: 400;
          letter-spacing: -0.04em;
        }
        .portrait-row {
          position: relative;
          max-width: var(--max);
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          align-items: start;
        }
        .project-tab-shell {
          position: relative;
          z-index: 1;
          display: block;
          width: 100%;
          aspect-ratio: 3/4;
          isolation: isolate;
        }
        .project-tab-shell:nth-child(odd) {
          margin-top: 36px;
        }
        .project-tab {
          appearance: none;
          position: relative;
          z-index: 1;
          display: block;
          width: 100%;
          height: 100%;
          padding: 0;
          overflow: hidden;
          border: 0;
          border-radius: 22px;
          background: #111;
          color: inherit;
          cursor: pointer;
          font: inherit;
          isolation: isolate;
          transition:
            transform 220ms ease,
            box-shadow 220ms ease;
        }
        .project-tab-shell:hover .project-tab {
          transform: translateY(-8px);
          box-shadow: 0 20px 38px rgba(0, 0, 0, 0.2);
        }
        .project-tab:focus-visible {
          outline: 4px solid var(--yellow);
          outline-offset: -4px;
        }
        .project-tab-shell.active .project-tab {
          box-shadow:
            0 0 0 4px var(--yellow),
            0 20px 38px rgba(0, 0, 0, 0.18);
        }
        .project-pointer {
          position: absolute;
          z-index: 2;
          left: var(--project-pointer-x, 50%);
          bottom: -49px;
          width: 58px;
          height: 30px;
          background: var(--yellow);
          clip-path: polygon(50% 0, 100% 100%, 0 100%);
          transform: translateX(-50%);
          pointer-events: none;
          transition: left 260ms ease;
        }
        .portrait-row img {
          position: absolute;
          z-index: 1;
          display: block;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
        }
        .project-caption {
          position: absolute;
          z-index: 2;
          inset: auto 0 0;
          height: 42%;
          display: grid;
          place-items: end center;
          padding: 12px 10px 16px;
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(0, 0, 0, 0.12) 28%,
            #000 100%
          );
          color: #fff;
          font-size: 0.78rem;
          font-weight: 600;
          text-align: center;
          white-space: pre-line;
        }

        /* ACTIVE DESIGN PROJECT */
        .case-showcase {
          background: var(--yellow);
          color: #111;
          position: relative;
          overflow: hidden;
          scroll-margin-top: 24px;
        }
        .case-backdrop {
          position: absolute;
          z-index: 0;
          inset: 0 0 0 40%;
          background-position: center;
          background-size: contain;
          background-repeat: no-repeat;
          animation: caseFade 420ms ease both;
          left: 45%;
        }
        .case-backdrop::after {
          content: "";
          position: absolute;
          inset: 0;
        }
        .case-main {
          position: relative;
          z-index: 1;
          width: min(100% - 48px, 1160px);
          min-height: clamp(390px, 42vw, 540px);
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(260px, 0.72fr) minmax(0, 1.28fr);
          align-items: center;
        }
        .case-copy {
          align-self: center;
          padding: clamp(28px, 4vw, 54px) clamp(24px, 4vw, 52px)
            clamp(28px, 4vw, 54px) 0;
          text-align: left;
        }
        .case-copy h2 {
          font-size: clamp(1.6rem, 3vw, 2.4rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.045em;
          margin-bottom: 8px;
        }
        .case-copy .meta {
          font-size: clamp(1.15rem, 2vw, 1.5rem);
          font-weight: 600;
          margin-bottom: 24px;
        }
        .case-copy p:last-child {
          max-width: 42ch;
          font-size: clamp(0.88rem, 1.15vw, 1rem);
          line-height: 1.6;
        }
        .case-visual {
          position: relative;
          align-self: stretch;
        }
        .big-mark {
          position: absolute;
          right: -3%;
          top: 8%;
          font-size: clamp(9rem, 25vw, 20rem);
          font-weight: 900;
          line-height: 0.82;
          color: #111;
          opacity: 0.82;
          letter-spacing: -0.12em;
          user-select: none;
          mix-blend-mode: multiply;
          animation: caseFade 420ms ease both;
        }
        .case-gallery {
          position: relative;
          z-index: 3;
          margin-top: clamp(-110px, -8vw, -72px);
        }
        .case-gallery h3 {
          width: min(100% - 48px, 1160px);
          margin: 0 auto 18px;
          font-size: clamp(1.45rem, 2.7vw, 2rem);
          font-weight: 900;
          line-height: 1;
          text-align: left;
        }
        .case-slider {
          width: 100%;
          overflow: hidden;
          padding: 8px 0 18px;
          cursor: default;
          scrollbar-width: none;
          overscroll-behavior-x: contain;
        }
        .case-slider::-webkit-scrollbar {
          display: none;
        }
        .case-slider:focus-visible {
          outline: 3px solid #111;
          outline-offset: -3px;
        }
        .case-slider .swiper-wrapper {
          transition-timing-function: linear !important;
          user-select: none;
        }
        .case-slide {
          flex: 0 0 clamp(170px, 17vw, 236px);
          width: clamp(170px, 17vw, 236px);
          height: clamp(210px, 21vw, 292px);
          overflow: hidden;
          border-radius: 14px;
          background: #fff;
          box-shadow: 0 16px 34px rgba(0, 0, 0, 0.22);
        }
        .case-slide img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        @keyframes caseFade {
          from {
            opacity: 0;
            transform: scale(1.025);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* WEB INTRO */
        .web-intro {
          --web-yellow: #ffdc67;
          background: var(--web-yellow);
          color: #111;
          text-align: center;
          padding: clamp(58px, 7vw, 88px) 0 26px;
          overflow: hidden;
        }
        .web-head {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .web-intro h2 {
          position: relative;
          z-index: 2;
          font-size: clamp(2.7rem, 6vw, 4.6rem);
          font-weight: 900;
          line-height: 0.95;
          letter-spacing: -0.065em;
        }
        .astronaut {
          position: absolute;
          z-index: 1;
          left: calc(100% - 12px);
          top: 50%;
          width: clamp(180px, 24vw, 330px);
          max-width: none;
          height: auto;
          pointer-events: none;
          transform-origin: center;
          animation: astronautCruise 4.2s ease-in-out infinite;
        }
        .web-intro > p {
          max-width: 52ch;
          margin: 18px auto clamp(38px, 5vw, 58px);
          padding-inline: 20px;
          font-size: clamp(0.94rem, 1.35vw, 1.08rem);
          line-height: 1.45;
        }
        .web-intro h3 {
          margin-bottom: 22px;
          font-size: clamp(1rem, 1.7vw, 1.2rem);
        }
        .pills {
          display: grid;
          gap: 8px;
          width: min(calc(100% - 80px), 1440px);
          margin: 0 auto;
          overflow: visible;
        }
        .pills-row {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 6px;
          width: 100%;
        }
        .pills-row:last-child {
          width: calc(100% + 72px);
          margin-left: 28px;
        }
        .pills-row span {
          min-width: 0;
          background: #fff;
          border-radius: 13px;
          padding: 8px 20px;
          font-weight: 500;
          font-size: 17px;
          line-height: 1.2;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
          white-space: wrap;
        }
        .web-rails {
          display: grid;
          gap: 9px;
          width: 100%;
          margin-top: clamp(52px, 7vw, 82px);
          overflow: hidden;
        }
        .web-rail {
          width: 100%;
          overflow: hidden;
        }
        .web-rail .swiper-wrapper {
          transition-timing-function: linear !important;
          user-select: none;
        }
        .web-shot {
          flex: 0 0 clamp(250px, 31vw, 410px);
          width: clamp(250px, 31vw, 410px);
          aspect-ratio: 16 / 9;
          overflow: hidden;
          border-radius: 14px;
        }
        .web-shot img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
        }
        @keyframes astronautCruise {
          0%,
          100% {
            transform: translate3d(0, -50%, 0) rotate(-3deg);
          }
          50% {
            transform: translate3d(14px, calc(-50% - 12px), 0) rotate(2deg);
          }
        }

        /* PROCESO WEB */
        .proceso-web {
          background: var(--cream);
          color: #111;
          padding: 40px 24px 90px;
          text-align: center;
        }
        .proceso-web h2 {
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          margin-bottom: 28px;
        }
        .proceso-web .process-grid {
          max-width: 1040px;
          margin: 0 auto;
          gap: 8px;
        }
        .proceso-web .p-card {
          min-height: 205px;
          padding: 66px 24px 24px;
        }
        .proceso-web .p-card .num {
          top: 12px;
          right: 17px;
          font-size: clamp(2.25rem, 3.4vw, 3rem);
        }
        .proceso-web .p-card h4 {
          position: relative;
          z-index: 1;
          margin-bottom: 9px;
          font-size: clamp(1.25rem, 2vw, 1.55rem);
          font-weight: 800;
          line-height: 1.05;
        }
        .proceso-web .p-card p {
          position: relative;
          z-index: 1;
          max-width: 36ch;
          font-size: clamp(0.76rem, 1.1vw, 0.88rem);
          line-height: 1.5;
          opacity: 0.94;
        }

        /* FEATURED WEB */
        .featured-web {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            90deg,
            var(--yellow) 0%,
            var(--yellow) 60%,
            #050505 60%,
            #050505 100%
          );
          color: #111;
        }
        .featured-web::after {
          content: "";
          position: absolute;
          z-index: 0;
          top: 0;
          right: 0;
          width: 40%;
          height: 640px;
          background: radial-gradient(
            circle at 45% 68%,
            rgba(255, 204, 0, 0.28),
            rgba(255, 204, 0, 0) 62%
          );
          pointer-events: none;
        }
        .featured-head {
          position: relative;
          z-index: 2;
          max-width: 1120px;
          margin: 0 auto;
          padding: clamp(68px, 8vw, 92px) 48px 24px;
          display: flex;
          justify-content: space-between;
          align-items: start;
        }
        .featured-head > div:first-child {
          width: 60%;
          text-align: center;
        }
        .featured-head .kicker {
          margin-bottom: 8px;
          font-size: clamp(0.68rem, 1.2vw, 0.82rem);
          letter-spacing: 0.28em;
        }
        .featured-head h2 {
          font-size: clamp(3rem, 6vw, 4.4rem);
          font-weight: 900;
          line-height: 0.95;
          letter-spacing: -0.065em;
        }
        .featured-head em {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 500;
          letter-spacing: -0.04em;
        }
        .online {
          color: #fff;
          font-weight: 700;
          letter-spacing: 0.12em;
          display: flex;
          align-items: center;
          gap: 12px;
          padding-top: 4px;
          font-size: 0.82rem;
        }
        .online i {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #39ff14;
          box-shadow: 0 0 12px #39ff14;
        }
        .willow-feature {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: minmax(280px, 0.72fr) minmax(0, 1.28fr);
          align-items: center;
          width: min(100%, 1120px);
          min-height: 430px;
          margin: 0 auto;
          padding: 42px 48px 0;
        }
        .willow-copy {
          align-self: center;
          padding: 0 28px 54px 0;
          text-align: left;
        }
        .willow-copy h3 {
          max-width: 9ch;
          margin-bottom: 26px;
          font-size: clamp(2.3rem, 4.5vw, 3.25rem);
          font-weight: 900;
          line-height: 0.98;
          letter-spacing: -0.06em;
        }
        .willow-copy .meta {
          margin-bottom: 28px;
          font-size: 0.98rem;
        }
        .willow-copy p:last-child {
          max-width: 31ch;
          font-size: 0.94rem;
          line-height: 1.45;
        }
        .willow-visual {
          position: relative;
          align-self: stretch;
          min-height: 430px;
        }
        .willow-screen {
          position: absolute;
          display: block;
          height: auto;
          border-radius: 20px 20px 0 0;
          box-shadow: 0 24px 56px rgba(0, 0, 0, 0.38);
        }
        .willow-screen-back {
          z-index: 1;
          left: 2%;
          bottom: -96px;
          width: 68%;
          opacity: 0.72;
          filter: brightness(0.76);
        }
        .willow-screen-front {
          z-index: 2;
          right: -3%;
          bottom: -122px;
          width: 78%;
        }
        .exodus-feature {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(280px, 0.95fr);
          width: 100%;
          min-height: 625px;
          padding-inline: max(24px, calc((100% - 1120px) / 2));
          overflow: hidden;
          background: linear-gradient(
            180deg,
            #020202 0%,
            #080602 36%,
            #3a2b00 68%,
            #c29a00 100%
          );
          color: #fff;
        }
        .exodus-visual {
          position: relative;
          z-index: 1;
          min-height: 625px;
        }
        .exodus-mockups {
          position: relative;
          width: 100%;
          max-width: 680px;
          min-height: inherit;
          margin: 0 auto;
        }
        .exodus-screen {
          position: absolute;
          display: block;
          height: auto;
          border-radius: 22px 22px 0 0;
        }
        .exodus-screen-front {
          z-index: 2;
          left: 0;
          bottom: -32px;
          width: min(76%, 520px);
        }
        .exodus-screen-back {
          z-index: 1;
          left: min(55%, 370px);
          right: auto;
          bottom: 76px;
          width: min(44%, 300px);
        }
        .exodus-copy {
          position: relative;
          z-index: 2;
          align-self: center;
          padding: 0 22px 60px 54px;
          text-align: left;
        }
        .exodus-copy h3 {
          margin-bottom: 12px;
          font-size: clamp(2.3rem, 4.5vw, 3.2rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.06em;
        }
        .exodus-copy .meta {
          margin-bottom: 58px;
          font-size: 1rem;
        }
        .exodus-copy p:last-child {
          max-width: 27ch;
          font-size: 1rem;
          line-height: 1.65;
        }
        .alz-feature {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: minmax(280px, 0.95fr) minmax(0, 1.55fr);
          width: 100%;
          min-height: 625px;
          padding-inline: max(24px, calc((100% - 1120px) / 2));
          overflow: hidden;
          background: linear-gradient(
            180deg,
            #020202 0%,
            #080602 36%,
            #3a2b00 68%,
            #c29a00 100%
          );
          color: #fff;
        }
        .alz-copy {
          position: relative;
          z-index: 2;
          align-self: center;
          padding: 0 54px 60px 22px;
          text-align: left;
        }
        .alz-copy h3 {
          max-width: 12ch;
          margin-bottom: 12px;
          font-size: clamp(2.3rem, 4.5vw, 3.2rem);
          font-weight: 900;
          line-height: 1.06;
          letter-spacing: -0.06em;
        }
        .alz-copy .meta {
          margin-bottom: 58px;
          font-size: 1rem;
        }
        .alz-copy p:last-child {
          max-width: 30ch;
          font-size: 1rem;
          line-height: 1.65;
        }
        .alz-visual {
          position: relative;
          z-index: 1;
          min-height: 625px;
        }
        .alz-mockups {
          position: relative;
          width: 100%;
          max-width: 680px;
          min-height: inherit;
          margin: 0 auto;
        }
        .alz-screen {
          position: absolute;
          display: block;
          height: auto;
          border-radius: 22px 22px 0 0;
        }
        .alz-screen-front {
          z-index: 2;
          right: 0;
          bottom: -32px;
          width: min(72%, 490px);
        }
        .alz-screen-back {
          z-index: 1;
          left: 0;
          bottom: 54px;
          width: min(46%, 315px);
          filter: brightness(0.82);
        }
        .site-row {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 24px;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 36px;
          align-items: center;
        }
        .site-row.invert {
          background: #0a0a0a;
          color: #fff;
          max-width: none;
          width: 100%;
          padding-left: max(24px, calc((100% - 1200px) / 2 + 24px));
          padding-right: max(24px, calc((100% - 1200px) / 2 + 24px));
          grid-template-columns: 1.1fr 1fr;
        }
        .site-row.invert .site-copy {
          order: 2;
        }
        .site-row.invert .site-mock {
          order: 1;
        }
        .site-row h3 {
          font-size: clamp(1.5rem, 3vw, 2.2rem);
          margin-bottom: 6px;
        }
        .site-row .meta {
          color: inherit;
          opacity: 0.75;
          margin-bottom: 12px;
        }
        .site-row.invert .meta {
          color: var(--yellow);
          opacity: 1;
          font-weight: 700;
        }
        .site-row p:last-child {
          line-height: 1.55;
          max-width: 42ch;
        }
        .site-mock {
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.35);
          background: #fff;
          aspect-ratio: 16/10;
        }
        .site-mock img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* READY / IN DEV */
        .ready {
          background: #000;
          text-align: center;
          padding: 70px 24px 110px;
        }
        .ready h2 {
          margin-bottom: 74px;
          color: #fff;
          font-size: clamp(2.1rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: -0.06em;
        }
        .ready span {
          color: var(--yellow);
        }
        .launch-list {
          width: 100%;
          max-width: 940px;
          margin: 0 auto;
        }
        .launch-project {
          display: grid;
          grid-template-columns: minmax(260px, 0.85fr) minmax(300px, 1.15fr);
          gap: clamp(54px, 8vw, 104px);
          align-items: center;
          min-height: 520px;
          margin-bottom: 40px;
          color: #fff;
          text-align: left;
        }
        .launch-project:last-child {
          margin-bottom: 0;
        }
        .launch-project.reverse {
          grid-template-columns: minmax(300px, 1.15fr) minmax(260px, 0.85fr);
        }
        .launch-project.reverse .launch-shot {
          order: 2;
        }
        .launch-project.reverse .launch-copy {
          order: 1;
        }
        .launch-shot {
          align-self: stretch;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
        }
        .launch-shot img {
          display: block;
          width: 100%;
          max-height: 520px;
          height: 100%;
          object-fit: cover;
          border-radius: 22px;
        }
        .launch-copy h3 {
          margin-bottom: 8px;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.06em;
        }
        .launch-copy .meta,
        .launch-copy .highlight {
          color: var(--yellow);
          font-size: 1.05rem;
        }
        .launch-copy .meta {
          margin-bottom: 44px;
        }
        .launch-copy .highlight {
          margin-bottom: 8px;
        }
        .launch-copy .highlight + .description {
          margin-top: 0;
        }
        .launch-copy .description {
          max-width: 40ch;
          margin: 0;
          color: rgba(255, 255, 255, 0.92);
          font-size: 1rem;
          line-height: 1.75;
        }
        @media (max-width: 700px) {
          .ready {
            padding: 58px 20px 80px;
          }
          .ready h2 {
            margin-bottom: 54px;
          }
          .launch-project,
          .launch-project.reverse {
            grid-template-columns: 1fr;
            gap: 32px;
            min-height: 0;
            margin-bottom: 88px;
          }
          .launch-project .launch-copy,
          .launch-project.reverse .launch-copy {
            order: 1;
          }
          .launch-project .launch-shot,
          .launch-project.reverse .launch-shot {
            order: 2;
          }
          .launch-copy {
            text-align: center;
          }
          .launch-copy .meta {
            margin-bottom: 24px;
          }
          .launch-copy .description {
            margin-inline: auto;
          }
          .launch-shot img {
            width: min(100%, 380px);
            max-height: 500px;
          }
        }
        .in-dev {
          background: #000;
          padding: 72px 24px 110px;
        }
        .in-dev h2 {
          max-width: 940px;
          margin: 0 auto 40px;
          color: #fff;
          font-size: clamp(1.8rem, 3vw, 2.5rem);
          font-weight: 900;
          letter-spacing: -0.06em;
        }
        .dev-grid {
          max-width: 940px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          column-gap: 12px;
          row-gap: 16px;
          align-items: start;
        }
        .dev-grid figure {
          min-width: 0;
          margin: 0;
        }
        .dev-grid img,
        .dev-grid .soon {
          display: block;
          width: 100%;
          aspect-ratio: 1.06 / 1;
          object-fit: cover;
          border-radius: 18px;
          overflow: hidden;
          background: #111;
        }
        .dev-grid .soon {
          display: grid;
          place-items: center;
          background:
            radial-gradient(
              ellipse at 100% 15%,
              transparent 0 25%,
              rgba(53, 255, 215, 0.5) 27%,
              rgba(1, 61, 49, 0.78) 34%,
              transparent 45%
            ),
            radial-gradient(
              ellipse at 4% 80%,
              transparent 0 18%,
              rgba(38, 225, 191, 0.35) 22%,
              rgba(0, 55, 44, 0.7) 32%,
              transparent 45%
            ),
            #030706;
          color: #fff;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-align: center;
          line-height: 0.9;
        }
        .dev-grid .soon span {
          font-size: clamp(0.95rem, 1.7vw, 1.3rem);
        }
        .dev-grid figcaption {
          margin-top: 10px;
          color: rgba(255, 255, 255, 0.88);
          font-size: clamp(0.78rem, 1.35vw, 1rem);
          line-height: 1.25;
          text-align: center;
        }

        /* DETRAS */
        .detras {
          position: relative;
          background: #000;
          padding: 120px 24px 90px;
          overflow: hidden;
        }
        .detras-top {
          position: relative;
          max-width: 980px;
          margin: 0 auto 96px;
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(320px, 0.9fr);
          gap: 54px;
          align-items: center;
        }
        .gold-line {
          color: var(--yellow);
          font-weight: 800;
          font-size: clamp(2rem, 4vw, 3rem);
          line-height: 0.95;
          letter-spacing: -0.06em;
        }
        .detras-top h2 {
          font-size: clamp(4.7rem, 10vw, 7.5rem);
          font-weight: 900;
          line-height: 0.82;
          letter-spacing: -0.075em;
        }
        .detras-top .sub {
          margin-top: 42px;
          margin-left: 72px;
          max-width: 38ch;
          color: rgba(255, 255, 255, 0.9);
          font-size: 1rem;
          line-height: 1.6;
        }
        .avatars {
          display: flex;
          justify-content: flex-end;
          align-items: center;
        }
        .avatars img {
          width: clamp(94px, 10vw, 118px);
          height: clamp(94px, 10vw, 118px);
          border-radius: 50%;
          object-fit: cover;
          object-position: center 35%;
          border: 3px solid #080808;
          margin-left: -16px;
          background: #111;
        }
        .avatars img:first-child {
          margin-left: 0;
        }
        .values {
          position: relative;
          max-width: 820px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 52px;
          align-items: start;
        }
        .values article {
          transform: translateY(calc(var(--d) * 68px));
        }
        .values h3 {
          min-height: 2.2em;
          margin-bottom: 18px;
          font-size: clamp(1.8rem, 3vw, 2.5rem);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.06em;
        }
        .values h3.gold {
          color: var(--yellow);
        }
        .values img {
          width: 100%;
          aspect-ratio: 5/8;
          object-fit: cover;
          border-radius: 20px;
        }
        .values article:nth-child(1) img {
          object-position: 43% center;
        }
        .values article:nth-child(2) img {
          object-position: center;
        }
        .values article:nth-child(3) img {
          object-position: 48% center;
        }
        .meses {
          position: relative;
          max-width: var(--max);
          margin: 230px auto 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: clamp(24px, 4vw, 44px);
        }
        .six {
          position: relative;
          font-size: clamp(8rem, 18vw, 12.5rem);
          font-weight: 900;
          color: var(--yellow);
          line-height: 0.78;
          letter-spacing: -0.08em;
        }
        .six .play {
          position: absolute;
          width: clamp(34px, 4.5vw, 54px);
          height: clamp(34px, 4.5vw, 54px);
          left: 47%;
          top: 61%;
          transform: translate(-50%, -50%);
        }
        .meses-text {
          display: flex;
          flex-direction: column;
          font-size: clamp(2.5rem, 6vw, 4.3rem);
          font-weight: 900;
          line-height: 0.92;
          letter-spacing: -0.065em;
        }
        .progress {
          position: relative;
          width: min(calc(100% - 48px), 940px);
          margin: 0 auto;
          height: 30px;
          border-radius: 999px;
          background: #fff;
          border: 4px solid #fff;
          overflow: hidden;
        }
        .progress i {
          display: block;
          width: 52%;
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #ffb800, #8f6500);
        }

        /* FOOTER */
        .footer {
          position: relative;
          background: #000;
          padding: 62px 24px 0;
          text-align: center;
          overflow: hidden;
        }
        .footer::before {
          content: "";
          position: absolute;
          z-index: 0;
          left: 50%;
          bottom: -18%;
          width: min(1300px, 130vw);
          height: 62%;
          transform: translateX(-50%);
          background: radial-gradient(
            ellipse at center bottom,
            rgba(151, 101, 0, 0.72) 0%,
            rgba(87, 57, 0, 0.5) 42%,
            transparent 72%
          );
          pointer-events: none;
        }
        .footer-top {
          position: relative;
          z-index: 1;
          max-width: 780px;
          margin: 0 auto 180px;
          display: flex;
          justify-content: space-between;
          align-items: start;
          text-align: left;
          gap: 54px;
        }
        .footer-top h2 {
          color: var(--yellow);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: -0.06em;
        }
        .footer-top p {
          color: #fff;
          font-size: clamp(1rem, 2vw, 1.35rem);
          font-weight: 700;
          line-height: 1.7;
          text-align: left;
        }
        .footer-brand {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          margin-bottom: 22px;
        }
        .footer-logo {
          display: block;
          width: min(480px, 82vw);
          height: auto;
        }
        .services {
          position: relative;
          z-index: 1;
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 42px;
          font-size: 0.86rem;
        }
        .tagline {
          position: relative;
          z-index: 1;
          margin-bottom: 50px;
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1.35;
        }
        .footer-team {
          position: relative;
          z-index: 1;
          width: min(100%, 972px);
          margin: 0 auto;
        }
        .footer-team-image {
          display: block;
          width: 100%;
          height: auto;
        }

        /* RESPONSIVE */
        @media (max-width: 1439.98px) {
          .impacto {
            padding: clamp(52px, 7vw, 88px) clamp(22px, 5vw, 64px)
              clamp(72px, 9vw, 112px);
          }
          .impacto-compose {
            display: grid;
            width: 100%;
            max-width: 1120px;
            aspect-ratio: auto;
            margin-inline: auto;
          }
          .impacto-pillar,
          .peak-bg {
            display: none;
          }
          .impacto-main {
            position: static;
            display: grid;
            width: min(100%, 880px);
            margin-inline: auto;
            gap: clamp(48px, 7vw, 82px);
          }
          .team-row {
            position: static;
            width: min(100%, 720px);
            margin-inline: auto;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: clamp(12px, 2vw, 24px);
          }
          .stats {
            position: static;
            width: min(100%, 760px);
            margin-inline: auto;
          }
          .stats h2 {
            margin-bottom: clamp(26px, 4vw, 44px);
          }
          .stats-grid {
            grid-template-columns: repeat(
              auto-fit,
              minmax(min(100%, 300px), 1fr)
            );
            gap: clamp(10px, 1.5vw, 16px);
            margin-left: 0;
          }
          .stat-card {
            gap: clamp(8px, 1.2vw, 14px);
            min-height: clamp(72px, 7vw, 92px);
            aspect-ratio: auto;
            padding: clamp(7px, 1vw, 11px);
          }
          .stat-card:last-child {
            grid-column: -2 / -1;
          }
          .stat-ico {
            width: clamp(52px, 7vw, 64px);
          }
          .stat-card strong {
            font-size: clamp(1.7rem, 3.4vw, 2.6rem);
          }
          .stat-card span {
            font-size: clamp(0.68rem, 1.05vw, 0.78rem);
          }
        }

        @media (max-width: 960px) {
          .hero {
            padding-inline: 20px;
          }
          .creando-title {
            width: min(94vw, 800px);
          }
          .dg-intro {
            padding-inline: 20px;
          }
          .device-collage {
            height: auto;
          }
          .service-line {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            width: min(100%, 760px);
            row-gap: 22px;
          }
          .service-line li:nth-child(3n) {
            border-right: 0;
          }
          .proposito > h2.purpose-lockup {
            margin-bottom: 44px;
          }
          .proposito-body {
            max-width: 62ch;
          }
          .claro-wrap {
            margin-bottom: 58px;
          }
          .pills {
            width: min(calc(100% - 40px), 640px);
          }
          .pills-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .pills-row:last-child {
            width: 100%;
            margin-left: 0;
          }
          .process-stage {
            width: min(100%, 760px);
            padding: 76px 32px 62px;
          }
          .glass {
            padding-inline: clamp(24px, 6vw, 48px);
          }
          .process-ball-tr {
            right: -68px;
          }
          .process-cube-br {
            right: -34px;
            z-index: -1;
          }
          .site-row,
          .site-row.invert,
          .detras-top,
          .footer-top {
            grid-template-columns: 1fr;
            display: grid;
          }
          .site-row.invert .site-copy,
          .site-row.invert .site-mock {
            order: initial;
          }
          .featured-web {
            background: var(--yellow);
          }
          .featured-web::after {
            top: 260px;
            width: 100%;
            height: 540px;
          }
          .featured-head {
            padding-inline: 32px;
            color: #111;
          }
          .featured-head > div:first-child {
            width: auto;
            text-align: left;
          }
          .featured-head .kicker.dark {
            color: #111;
          }
          .online {
            color: #111;
          }
          .willow-feature {
            width: 100%;
            min-height: 0;
            padding: 0;
            grid-template-columns: 1fr;
          }
          .willow-copy {
            padding: 42px 32px 56px;
          }
          .willow-copy h3 {
            max-width: 12ch;
          }
          .willow-visual {
            min-height: 460px;
            background: #050505;
          }
          .willow-screen-back {
            left: 5%;
            bottom: -72px;
            width: 62%;
          }
          .willow-screen-front {
            right: 3%;
            bottom: -90px;
            width: 70%;
          }
          .exodus-feature {
            grid-template-columns: 1fr;
            min-height: 0;
            padding: 0;
          }
          .exodus-copy {
            order: 1;
            padding: 64px 32px 48px;
          }
          .exodus-copy .meta {
            margin-bottom: 28px;
          }
          .exodus-visual {
            order: 2;
            min-height: 500px;
          }
          .exodus-screen-front {
            left: -7%;
            bottom: -72px;
            width: 68%;
          }
          .exodus-screen-back {
            left: 47%;
            right: auto;
            bottom: 58px;
            width: 42%;
          }
          .alz-feature {
            grid-template-columns: 1fr;
            min-height: 0;
            padding: 0;
          }
          .alz-copy {
            padding: 64px 32px 48px;
          }
          .alz-copy .meta {
            margin-bottom: 28px;
          }
          .alz-visual {
            min-height: 500px;
          }
          .alz-screen-front {
            right: 3%;
            bottom: -72px;
            width: 68%;
          }
          .alz-screen-back {
            left: 4%;
            bottom: 58px;
            width: 42%;
          }
          .site-row.first,
          .site-row:not(.invert) {
            background: var(--yellow);
            color: #111;
          }
          .portrait-row,
          .portfolio-grid,
          .dev-grid,
          .values {
            grid-template-columns: repeat(2, 1fr);
          }
          .project-tab-shell:nth-child(odd) {
            margin-top: 0;
          }
          .case-showcase {
            padding-top: 0;
          }
          .case-backdrop {
            inset: 38% 0 0;
          }
          .case-main {
            width: 100%;
            min-height: 620px;
            grid-template-columns: 1fr;
            grid-template-rows: auto 1fr;
          }
          .case-copy {
            width: 100%;
            padding: 54px 32px 42px;
            background: var(--yellow);
          }
          .case-copy p:last-child {
            max-width: 56ch;
          }
          .case-visual {
            min-height: 330px;
          }
          .big-mark {
            right: 3%;
            top: 6%;
          }
          .case-gallery {
            margin-top: -76px;
          }
          .detras-top {
            max-width: 760px;
            gap: 48px;
          }
          .detras-top .sub {
            margin-left: 0;
          }
          .avatars {
            justify-content: flex-start;
          }
          .values {
            max-width: 760px;
            gap: 42px;
          }
          .values article {
            transform: none;
          }
          .meses {
            margin-top: 110px;
          }
          .process-grid.five,
          .process-grid.six {
            grid-template-columns: 1fr 1fr;
          }
          .process-grid.five .p-card {
            grid-column: auto !important;
          }
          .q-row {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .footer-top {
            flex-direction: column;
            text-align: center;
          }
          .footer-top p {
            text-align: center;
          }
        }

        @media (max-width: 640px) {
          .hero {
            min-height: max(720px, 100svh);
            padding: 34px 18px 220px;
          }
          .brand-lockup {
            margin-bottom: 48px;
          }
          .brand-logo {
            max-width: min(270px, 78vw);
          }
          .hero h1 {
            font-size: clamp(2.1rem, 10vw, 3rem);
          }
          .hero-lead {
            margin-top: 18px;
            font-size: 0.96rem;
          }
          .btn-gold {
            margin-top: 28px;
            padding: 12px 28px;
          }
          .creando-panel::before {
            inset: -18px -16px 0;
            border-radius: 110px 110px 0 0;
          }
          .dg-intro {
            padding: 62px 18px 0;
          }
          .dg-intro h2 {
            font-size: clamp(2.8rem, 16vw, 4.4rem);
          }
          .dg-intro > p {
            margin-bottom: 30px;
            font-size: 0.94rem;
          }
          .device-collage {
            width: 100%;
            height: auto;
          }
          .dg-intro::after {
            bottom: -42px;
            height: 84px;
            border-radius: 0 0 44px 44px;
          }
          .proposito {
            padding: 70px 16px 52px;
          }
          .pill-label {
            padding: 9px 18px;
            font-size: 0.8rem;
          }
          .service-line {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            width: 100%;
            margin: 32px auto 38px;
            row-gap: 20px;
            font-size: clamp(0.82rem, 4vw, 1rem);
          }
          .service-line li,
          .service-line li:nth-child(3n) {
            width: auto;
            padding-inline: 10px;
            border-right: 0;
          }
          .service-line li:nth-child(odd) {
            border-right: 1px solid rgba(17, 17, 17, 0.65);
          }
          .proposito > h2.purpose-lockup {
            margin-bottom: 34px;
          }
          .q-row {
            gap: 14px;
            margin-bottom: 22px;
            font-size: clamp(1.08rem, 5.8vw, 1.4rem);
          }
          .proposito-body {
            margin-bottom: 34px;
            font-size: 0.93rem;
          }
          .claro-wrap {
            margin: 28px auto 42px;
            padding-inline: 0;
          }
          .claro {
            font-size: clamp(1.82rem, 9.5vw, 2.65rem);
          }
          .detras {
            padding: 82px 20px 72px;
          }
          .detras-top {
            margin-bottom: 72px;
          }
          .gold-line {
            font-size: clamp(1.8rem, 9vw, 2.5rem);
          }
          .detras-top h2 {
            font-size: clamp(4rem, 20vw, 5.7rem);
          }
          .detras-top .sub {
            margin-top: 30px;
          }
          .avatars img {
            width: 78px;
            height: 78px;
            margin-left: -12px;
          }
          .values {
            width: min(100%, 360px);
            gap: 56px;
          }
          .values h3 {
            min-height: 0;
          }
          .meses {
            margin-top: 90px;
            gap: 14px;
          }
          .six {
            font-size: 7rem;
          }
          .six .play {
            width: 32px;
            height: 32px;
          }
          .meses-text {
            font-size: clamp(1.7rem, 8.5vw, 2.3rem);
          }
          .progress {
            width: 100%;
            height: 24px;
          }
          .footer {
            padding-top: 52px;
          }
          .footer-top {
            margin-bottom: 110px;
            gap: 20px;
          }
          .footer-top p {
            font-size: 0.94rem;
            line-height: 1.55;
          }
          .services {
            font-size: 0.7rem;
            line-height: 1.6;
          }
          .tagline {
            font-size: 1rem;
          }
          .featured-head {
            padding: 52px 20px 22px;
            gap: 12px;
          }
          .featured-head h2 {
            font-size: clamp(2.5rem, 13vw, 3.3rem);
          }
          .featured-head .kicker {
            font-size: 0.58rem;
          }
          .online {
            gap: 7px;
            font-size: 0.62rem;
          }
          .online i {
            width: 8px;
            height: 8px;
          }
          .willow-copy {
            padding: 36px 20px 48px;
          }
          .willow-visual {
            min-height: 310px;
          }
          .willow-screen-back {
            left: -4%;
            bottom: -30px;
            width: 68%;
          }
          .willow-screen-front {
            right: -5%;
            bottom: -48px;
            width: 79%;
          }
          .exodus-copy {
            padding: 52px 20px 38px;
          }
          .exodus-copy h3 {
            font-size: 2.5rem;
          }
          .exodus-visual {
            min-height: 330px;
          }
          .exodus-screen-front {
            left: -11%;
            bottom: -42px;
            width: 76%;
          }
          .exodus-screen-back {
            left: 52%;
            right: auto;
            bottom: 38px;
            width: 48%;
          }
          .alz-copy {
            padding: 52px 20px 38px;
          }
          .alz-copy h3 {
            font-size: 2.5rem;
          }
          .alz-visual {
            min-height: 330px;
          }
          .alz-screen-front {
            right: -4%;
            bottom: -42px;
            width: 76%;
          }
          .alz-screen-back {
            left: -3%;
            bottom: 38px;
            width: 48%;
          }
          .web-intro {
            padding-top: 54px;
          }
          .web-head {
            width: 100%;
          }
          .astronaut {
            left: auto;
            right: -54px;
            width: 175px;
          }
          .web-intro > p {
            max-width: 38ch;
            padding-inline: 24px;
          }
          .pills {
            width: calc(100% - 32px);
            gap: 8px;
          }
          .pills-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .web-rails {
            margin-top: 46px;
          }
          .process-stage {
            width: 100%;
            margin-bottom: 72px;
            padding: 70px 0 52px;
          }
          .glass {
            padding: 34px 16px 20px;
            border-radius: 18px;
          }
          .glass h3 {
            margin-bottom: 26px;
            font-size: clamp(1.8rem, 9vw, 2.3rem);
          }
          .process-grid {
            gap: 6px;
          }
          .proceso-web .process-grid {
            gap: 8px;
          }
          .proceso-web .p-card {
            min-height: 178px;
            padding: 62px 20px 22px;
          }
          .proceso-web .p-card p {
            max-width: none;
            font-size: 0.82rem;
          }
          .p-card {
            min-height: 126px;
            padding: 52px 16px 18px;
          }
          .p-card p {
            font-size: 0.72rem;
          }
          .process-cube-tl {
            top: 22px;
            left: -22px;
            width: 82px;
          }
          .process-ball-tr {
            top: -38px;
            right: -78px;
            width: 180px;
          }
          .process-ball-bl {
            left: -16px;
            bottom: 16px;
            width: 66px;
          }
          .process-cube-br {
            right: -44px;
            bottom: 14px;
            width: 96px;
            z-index: -1;
          }
          .team-row,
          .portfolio-grid,
          .dev-grid,
          .stats-grid,
          .process-grid.five,
          .process-grid.six,
          .values {
            grid-template-columns: 1fr;
          }
          .dg-projects {
            padding-inline: 16px;
          }
          .portrait-row {
            gap: 12px;
          }
          .project-tab {
            border-radius: 16px;
          }
          .project-caption {
            font-size: 0.68rem;
          }
          .project-pointer {
            bottom: -49px;
            width: 42px;
          }
          .case-backdrop {
            top: 42%;
          }
          .case-main {
            min-height: 560px;
          }
          .case-copy {
            padding: 44px 20px 36px;
          }
          .case-visual {
            min-height: 280px;
          }
          .case-gallery {
            margin-top: -58px;
          }
          .case-gallery h3 {
            width: calc(100% - 32px);
            margin-bottom: 12px;
          }
          .case-slide {
            flex-basis: 150px;
            width: 150px;
            height: 196px;
            border-radius: 11px;
          }
          .stat-card:last-child {
            grid-column: auto;
          }
          .creando {
            margin-top: -140px;
            padding: 0;
          }
          .creando-panel {
            border-top-left-radius: 50% 110px;
            border-top-right-radius: 50% 110px;
            padding: 70px 0 54px;
          }
          .creando-title {
            width: 96vw;
          }
          .creando-copy {
            width: 84%;
            font-size: 0.72rem;
          }
          .impacto {
            margin-top: -1px;
            padding: 46px 18px 72px;
          }
          .impacto-compose {
            display: flex;
            flex-direction: column;
            aspect-ratio: auto;
            gap: 30px;
          }
          .impacto-main {
            position: static;
            display: contents;
          }
          .team-row {
            position: static;
            width: 100%;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            order: 1;
          }
          .team-card.team-1,
          .team-card.team-2,
          .team-card.team-3 {
            margin-top: 0;
          }
          .stats {
            position: static;
            width: 100%;
            order: 2;
          }
          .stats h2 {
            margin-bottom: 22px;
            font-size: 2rem;
          }
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .stat-card,
          .stat-card:last-child {
            grid-column: auto;
            aspect-ratio: auto;
            min-height: 72px;
            padding: 7px;
          }
          .stat-ico {
            width: 58px;
          }
          .stat-card strong {
            font-size: 1.8rem;
          }
          .stat-card span {
            font-size: 0.72rem;
          }
          .impacto-pillar {
            position: relative;
            inset: auto;
            width: 52%;
            height: 330px;
            margin: 0 auto;
            order: 3;
          }
          .peak-bg {
            left: -46%;
            top: 18%;
            width: 190%;
            height: 100%;
            object-fit: fill;
          }
          .orbit.o5 {
            display: none;
          }
          .orbit-play:nth-child(n + 10) {
            display: none;
          }
        }

        @media (max-width: 420px) {
          .creando-title {
            width: 100vw;
          }
          .creando-copy {
            width: 88%;
          }
          .team-row {
            gap: 7px;
          }
          .stats h2 {
            font-size: 1.75rem;
          }
          .purpose-lockup {
            width: 100%;
          }
          .pills-row {
            grid-template-columns: 1fr;
          }
          .featured-head {
            align-items: flex-start;
          }
          .featured-head h2 {
            font-size: clamp(2.25rem, 12vw, 2.8rem);
          }
          .launch-copy h3,
          .exodus-copy h3,
          .alz-copy h3 {
            font-size: 2.15rem;
          }
          .in-dev {
            padding-inline: 16px;
          }
          .avatars img {
            width: 70px;
            height: 70px;
          }
          .six {
            font-size: 5.5rem;
          }
          .six .play {
            width: 27px;
            height: 27px;
          }
          .meses {
            gap: 10px;
          }
          .meses-text {
            font-size: clamp(1.35rem, 7vw, 1.75rem);
          }
          .footer-logo {
            width: 92vw;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .reveal {
            transition: none !important;
            animation: none !important;
          }
          .reveal {
            opacity: 1;
            transform: none;
          }
          :where(
            .impacto-compose.reveal .team-card,
            .impacto-compose.reveal .stat-card,
            .service-line.reveal li,
            .process-stage.reveal .p-card,
            .process-grid.reveal .p-card,
            .portrait-row.reveal .project-tab-shell,
            .pills.reveal .pills-row span,
            .dev-grid.reveal figure,
            .values.reveal article,
            .q-row.reveal > p,
            .detras-top.reveal > *,
            .footer-top.reveal > *,
            .willow-feature.reveal .willow-screen,
            .exodus-feature.reveal .exodus-screen,
            .alz-feature.reveal .alz-screen,
            .launch-project.reveal .launch-shot,
            .launch-project.reveal .launch-copy,
            .web-rails.reveal .web-rail
          ) {
            opacity: 1;
            translate: none;
            transition: none !important;
            animation: none !important;
          }
          .case-backdrop,
          .big-mark {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
