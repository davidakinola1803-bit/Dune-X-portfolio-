import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

// ─── Google Fonts ─────────────────────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const style = document.createElement("style");
style.textContent = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root { background: #0C0C0C; font-family: 'Kanit', sans-serif; }
  .hero-heading {
    background: linear-gradient(180deg, #646973 0%, #BBCCD7 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #0C0C0C; }
  ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
`;
document.head.appendChild(style);

// ─── IMAGES ───────────────────────────────────────────────────────────────────
const MARQUEE_IMAGES = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

const PROJECTS = [
  {
    num: "01",
    name: "Nextlevel Studio",
    category: "Client",
    col1: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    ],
    col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
  },
  {
    num: "02",
    name: "Aura Brand Identity",
    category: "Personal",
    col1: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    ],
    col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
  },
  {
    num: "03",
    name: "Solaris Digital",
    category: "Client",
    col1: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    ],
    col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
  },
];

const SERVICES = [
  { num: "01", name: "3D Modeling", desc: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations." },
  { num: "02", name: "Rendering", desc: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life." },
  { num: "03", name: "Motion Design", desc: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences." },
  { num: "04", name: "Branding", desc: "Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence." },
  { num: "05", name: "Web Design", desc: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience." },
];

// ─── REUSABLE COMPONENTS ──────────────────────────────────────────────────────

function ContactButton() {
  return (
    <button
      style={{
        fontFamily: "'Kanit', sans-serif",
        background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
        boxShadow: "0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1",
        outline: "2px solid white",
        outlineOffset: "-3px",
        borderRadius: "9999px",
        border: "none",
        color: "white",
        fontWeight: 500,
        textTransform: "uppercase",
        letterSpacing: "0.15em",
        cursor: "pointer",
        padding: "12px 32px",
        fontSize: "clamp(0.7rem, 1.2vw, 0.9rem)",
        transition: "opacity 0.2s",
      }}
      onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
      onMouseLeave={e => e.currentTarget.style.opacity = "1"}
    >
      Contact Me
    </button>
  );
}

function LiveProjectButton() {
  return (
    <button
      style={{
        fontFamily: "'Kanit', sans-serif",
        background: "transparent",
        border: "2px solid #D7E2EA",
        borderRadius: "9999px",
        color: "#D7E2EA",
        fontWeight: 500,
        textTransform: "uppercase",
        letterSpacing: "0.15em",
        cursor: "pointer",
        padding: "10px 28px",
        fontSize: "clamp(0.75rem, 1.2vw, 0.95rem)",
        transition: "background 0.2s",
        whiteSpace: "nowrap",
      }}
      onMouseEnter={e => e.currentTarget.style.background = "rgba(215,226,234,0.1)"}
      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
    >
      Live Project
    </button>
  );
}

function FadeIn({ children, delay = 0, duration = 0.7, x = 0, y = 30, style: extraStyle = {}, className = "" }) {
  return (
    <motion.div
      className={className}
      style={extraStyle}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Magnet({ children, padding = 150, strength = 3 }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const threshold = Math.max(rect.width, rect.height) / 2 + padding;
    if (dist < threshold) {
      setActive(true);
      setPos({ x: dx / strength, y: dy / strength });
    } else {
      setActive(false);
      setPos({ x: 0, y: 0 });
    }
  }, [padding, strength]);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <div
      ref={ref}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: active ? "transform 0.3s ease-out" : "transform 0.6s ease-in-out",
        willChange: "transform",
        display: "inline-block",
      }}
    >
      {children}
    </div>
  );
}

function AnimatedText({ text, color = "#D7E2EA", fontSize = "clamp(1rem, 2vw, 1.35rem)", maxWidth = "560px", fontWeight = 500 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const chars = text.split("");

  return (
    <p
      ref={ref}
      style={{
        color,
        fontWeight,
        textAlign: "center",
        lineHeight: 1.6,
        maxWidth,
        fontSize,
        fontFamily: "'Kanit', sans-serif",
        position: "relative",
      }}
    >
      {chars.map((char, i) => {
        const start = i / chars.length;
        const end = (i + 1) / chars.length;
        return (
          <span key={i} style={{ position: "relative", display: "inline" }}>
            <span style={{ opacity: 0 }}>{char === " " ? "\u00A0" : char}</span>
            <motion.span
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                opacity: useTransform(scrollYProgress, [start * 0.8, end], [0.2, 1]),
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#0C0C0C",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20}>
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "24px 40px 0",
          }}
        >
          {["About", "Price", "Projects", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                color: "#D7E2EA",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontSize: "clamp(0.8rem, 1.4vw, 1.4rem)",
                textDecoration: "none",
                transition: "opacity 0.2s",
                fontFamily: "'Kanit', sans-serif",
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              {link}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Hero Heading */}
      <FadeIn delay={0.15} y={40} style={{ overflow: "hidden" }}>
        <h1
          className="hero-heading"
          style={{
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            whiteSpace: "nowrap",
            width: "100%",
            fontSize: "clamp(10vw, 17.5vw, 17.5vw)",
            marginTop: "clamp(-20px, -2vw, 0px)",
            textAlign: "center",
          }}
        >
          Hi, i&apos;m jack
        </h1>
      </FadeIn>

      {/* Portrait */}
      <FadeIn
        delay={0.6}
        y={30}
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: 0,
          zIndex: 10,
          width: "clamp(280px, 36vw, 520px)",
        }}
      >
        <Magnet padding={150} strength={3}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
            alt="Jack portrait"
            style={{ width: "100%", display: "block" }}
          />
        </Magnet>
      </FadeIn>

      {/* Bottom bar */}
      <div
        style={{
          marginTop: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          padding: "0 40px 36px",
          position: "relative",
          zIndex: 20,
        }}
      >
        <FadeIn delay={0.35} y={20}>
          <p
            style={{
              color: "#D7E2EA",
              fontWeight: 300,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              lineHeight: 1.35,
              fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)",
              maxWidth: "clamp(160px, 22vw, 260px)",
              fontFamily: "'Kanit', sans-serif",
            }}
          >
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

// ─── MARQUEE SECTION ──────────────────────────────────────────────────────────
function MarqueeSection() {
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const row1 = [...MARQUEE_IMAGES.slice(0, 11), ...MARQUEE_IMAGES.slice(0, 11), ...MARQUEE_IMAGES.slice(0, 11)];
  const row2 = [...MARQUEE_IMAGES.slice(11), ...MARQUEE_IMAGES.slice(11), ...MARQUEE_IMAGES.slice(11)];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const o = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(o);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#0C0C0C",
        padding: "clamp(96px, 10vw, 160px) 0 40px",
        overflow: "hidden",
      }}
    >
      {[row1, row2].map((row, ri) => (
        <div
          key={ri}
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: ri === 0 ? "12px" : 0,
            transform: ri === 0
              ? `translateX(${offset - 200}px)`
              : `translateX(${-(offset - 200)}px)`,
            willChange: "transform",
          }}
        >
          {row.map((src, i) => (
            <img
              key={i}
              src={src}
              loading="lazy"
              alt=""
              style={{
                width: "420px",
                height: "270px",
                borderRadius: "16px",
                objectFit: "cover",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      ))}
    </section>
  );
}

// ─── ABOUT SECTION ────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        background: "#0C0C0C",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 20px",
        overflow: "hidden",
      }}
    >
      {/* Decorative images */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} style={{ position: "absolute", top: "4%", left: "4%" }}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" alt="" style={{ width: "clamp(120px, 14vw, 210px)" }} />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} style={{ position: "absolute", bottom: "8%", left: "10%" }}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" alt="" style={{ width: "clamp(100px, 12vw, 180px)" }} />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} style={{ position: "absolute", top: "4%", right: "4%" }}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" alt="" style={{ width: "clamp(120px, 14vw, 210px)" }} />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} style={{ position: "absolute", bottom: "8%", right: "10%" }}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" alt="" style={{ width: "clamp(130px, 15vw, 220px)" }} />
      </FadeIn>

      {/* Content */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(40px, 5vw, 64px)", position: "relative", zIndex: 1 }}>
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading"
            style={{
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "-0.03em",
              lineHeight: 1,
              fontSize: "clamp(3rem, 12vw, 160px)",
              textAlign: "center",
            }}
          >
            About me
          </h2>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(64px, 6vw, 96px)" }}>
          <AnimatedText
            text="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"
          />
          <FadeIn delay={0.2} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── SERVICES SECTION ─────────────────────────────────────────────────────────
function ServicesSection() {
  return (
    <section
      id="price"
      style={{
        background: "#FFFFFF",
        borderRadius: "60px 60px 0 0",
        padding: "clamp(80px, 8vw, 128px) clamp(20px, 5vw, 40px)",
      }}
    >
      <h2
        style={{
          fontWeight: 900,
          textTransform: "uppercase",
          textAlign: "center",
          fontSize: "clamp(3rem, 12vw, 160px)",
          letterSpacing: "-0.03em",
          lineHeight: 1,
          color: "#0C0C0C",
          marginBottom: "clamp(64px, 7vw, 112px)",
          fontFamily: "'Kanit', sans-serif",
        }}
      >
        Services
      </h2>

      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {SERVICES.map((svc, i) => (
          <FadeIn key={svc.num} delay={i * 0.1} y={30}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "clamp(16px, 3vw, 40px)",
                borderTop: i === 0 ? "1px solid rgba(12,12,12,0.15)" : "none",
                borderBottom: "1px solid rgba(12,12,12,0.15)",
                padding: "clamp(32px, 4vw, 48px) 0",
              }}
            >
              <span
                style={{
                  fontWeight: 900,
                  fontSize: "clamp(3rem, 10vw, 140px)",
                  color: "#0C0C0C",
                  lineHeight: 1,
                  flexShrink: 0,
                  fontFamily: "'Kanit', sans-serif",
                  opacity: 0.12,
                  minWidth: "clamp(60px, 10vw, 150px)",
                }}
              >
                {svc.num}
              </span>
              <div style={{ paddingTop: "clamp(8px, 1vw, 16px)" }}>
                <p
                  style={{
                    fontWeight: 500,
                    textTransform: "uppercase",
                    fontSize: "clamp(1rem, 2.2vw, 2.1rem)",
                    color: "#0C0C0C",
                    fontFamily: "'Kanit', sans-serif",
                    marginBottom: "8px",
                  }}
                >
                  {svc.name}
                </p>
                <p
                  style={{
                    fontWeight: 300,
                    lineHeight: 1.6,
                    maxWidth: "600px",
                    fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)",
                    color: "#0C0C0C",
                    opacity: 0.6,
                    fontFamily: "'Kanit', sans-serif",
                  }}
                >
                  {svc.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── PROJECT CARD ─────────────────────────────────────────────────────────────
function ProjectCard({ project, index, total, scrollYProgress }) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [index / total, 1], [1, targetScale]);

  return (
    <div
      style={{
        position: "sticky",
        top: `${96 + index * 28}px`,
        height: "85vh",
        display: "flex",
        alignItems: "flex-start",
        paddingBottom: "20px",
      }}
    >
      <motion.div
        style={{
          scale,
          transformOrigin: "top center",
          width: "100%",
          borderRadius: "clamp(40px, 5vw, 60px)",
          border: "2px solid #D7E2EA",
          background: "#0C0C0C",
          padding: "clamp(16px, 3vw, 32px)",
          height: "100%",
          overflow: "hidden",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            marginBottom: "clamp(12px, 2vw, 24px)",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 2vw, 24px)" }}>
            <span
              className="hero-heading"
              style={{
                fontWeight: 900,
                fontSize: "clamp(3rem, 8vw, 120px)",
                lineHeight: 1,
                fontFamily: "'Kanit', sans-serif",
              }}
            >
              {project.num}
            </span>
            <div>
              <p
                style={{
                  color: "#D7E2EA",
                  opacity: 0.5,
                  fontSize: "clamp(0.7rem, 1.2vw, 1rem)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  fontFamily: "'Kanit', sans-serif",
                }}
              >
                {project.category}
              </p>
              <p
                style={{
                  color: "#D7E2EA",
                  fontWeight: 700,
                  fontSize: "clamp(1rem, 2.5vw, 2rem)",
                  textTransform: "uppercase",
                  letterSpacing: "-0.02em",
                  fontFamily: "'Kanit', sans-serif",
                }}
              >
                {project.name}
              </p>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        {/* Image grid */}
        <div style={{ display: "flex", gap: "clamp(8px, 1.5vw, 16px)", height: "calc(100% - clamp(80px, 12vw, 140px))" }}>
          {/* Col 1 - 40% */}
          <div style={{ width: "40%", display: "flex", flexDirection: "column", gap: "clamp(8px, 1.5vw, 16px)" }}>
            <img
              src={project.col1[0]}
              alt=""
              style={{
                width: "100%",
                height: "clamp(130px, 16vw, 230px)",
                objectFit: "cover",
                borderRadius: "clamp(24px, 4vw, 60px)",
                flexShrink: 0,
              }}
            />
            <img
              src={project.col1[1]}
              alt=""
              style={{
                width: "100%",
                flex: 1,
                minHeight: "clamp(160px, 22vw, 340px)",
                objectFit: "cover",
                borderRadius: "clamp(24px, 4vw, 60px)",
              }}
            />
          </div>
          {/* Col 2 - 60% */}
          <div style={{ width: "60%" }}>
            <img
              src={project.col2}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "clamp(24px, 4vw, 60px)",
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProjectsSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  return (
    <section
      id="projects"
      ref={containerRef}
      style={{
        background: "#0C0C0C",
        borderRadius: "60px 60px 0 0",
        marginTop: "-56px",
        zIndex: 10,
        position: "relative",
        padding: "clamp(60px, 6vw, 96px) clamp(16px, 3vw, 32px) clamp(80px, 8vw, 120px)",
      }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading"
          style={{
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            fontSize: "clamp(3rem, 12vw, 160px)",
            textAlign: "center",
            marginBottom: "clamp(40px, 5vw, 80px)",
          }}
        >
          Projects
        </h2>
      </FadeIn>

      <div>
        {PROJECTS.map((project, i) => (
          <div key={project.num} style={{ height: "85vh" }}>
            <ProjectCard
              project={project}
              index={i}
              total={PROJECTS.length}
              scrollYProgress={scrollYProgress}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div
      style={{
        background: "#0C0C0C",
        fontFamily: "'Kanit', sans-serif",
        overflowX: "clip",
      }}
    >
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </div>
  );
}
