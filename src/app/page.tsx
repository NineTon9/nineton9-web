import { Suspense } from "react";
import {
  ArrowDown,
  ArrowRight,
  Braces,
  Compass,
  Cpu,
  GitBranch,
  Globe2,
  Layers3,
  MapPin,
  Network,
  PenTool,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Orbital } from "@/components/orbital";
import { Reveal } from "@/components/reveal";
import { Brand, ExternalLink, SectionHeading } from "@/components/ui";
import { DataSkeleton, Projects, Team } from "@/components/github-sections";
import { organizationUrl } from "@/lib/github";

const divisions = [
  {
    name: "Leadership",
    icon: Compass,
    label: "DIRECTION & STRATEGY",
    description:
      "Connecting our purpose to a clear direction. Creating space for people and ideas to thrive.",
  },
  {
    name: "Engineering",
    icon: Cpu,
    label: "SYSTEMS & SOLUTIONS",
    description:
      "Turning complex challenges into thoughtful, dependable software. Built with the bigger picture in mind.",
  },
  {
    name: "Frontend",
    icon: Braces,
    label: "INTERFACES & EXPERIENCES",
    description:
      "Bringing ideas to the screen through fast, accessible interfaces that feel as good as they work.",
  },
  {
    name: "Backend",
    icon: Server,
    label: "LOGIC & ARCHITECTURE",
    description:
      "Engineering the foundations behind every experience. Clear APIs, resilient services, considered architecture.",
  },
  {
    name: "Design",
    icon: PenTool,
    label: "FORM & FUNCTION",
    description:
      "Finding clarity in complexity. Shaping useful experiences with intention, empathy, and an eye for detail.",
  },
  {
    name: "DevOps",
    icon: Workflow,
    label: "DELIVERY & RELIABILITY",
    description:
      "Connecting development to delivery. Making the path from an idea to production more reliable.",
  },
];
const values = [
  {
    icon: Sparkles,
    name: "Purpose in every build",
    text: "Start with the why. Make things that solve meaningful problems.",
  },
  {
    icon: ShieldCheck,
    name: "Precision in the details",
    text: "Care about the craft. Choose thoughtful solutions over shortcuts.",
  },
  {
    icon: Users,
    name: "Progress, together",
    text: "Share what you learn. Make room for different perspectives.",
  },
  {
    icon: Globe2,
    name: "Open by mindset",
    text: "Build in the open. Let curiosity and collaboration move us forward.",
  },
];
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <section tabIndex={-1} id="home" className="hero container">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" /> INDEPENDENT MINDS. SHARED
              AMBITION.
            </p>
            <h1>
              Engineer the
              <br />
              <span>Extraordinary.</span>
            </h1>
            <p className="hero-description">
              A community of builders, thinkers, and problem-solvers.
              <br className="desktop-break" /> Rooted in Sri Lanka. Driven by
              what comes next.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore our work <ArrowRight size={17} />
              </a>
              <ExternalLink
                className="button button-secondary"
                href={organizationUrl}
              >
                <GitBranch size={18} /> Connect on GitHub
              </ExternalLink>
            </div>
            <div className="hero-footnote">
              <span>
                <span className="tiny-cross">+</span> EST. 2026
              </span>
              <span>
                <MapPin size={13} /> SRI LANKA
              </span>
              <span>BUILT ON CURIOSITY</span>
            </div>
          </div>
          <Orbital />
          <a className="scroll-cue" href="#about">
            <ArrowDown size={14} /> SCROLL TO EXPLORE
          </a>
        </section>
        <div className="manifesto-strip">
          <div className="container">
            <span>
              BUILD WITH <strong>PURPOSE.</strong>
            </span>
            <span className="strip-star">✳</span>
            <span>
              ENGINEER WITH <strong>PRECISION.</strong>
            </span>
            <span className="strip-star">✳</span>
            <span>
              GROW <strong>TOGETHER.</strong>
            </span>
            <span className="strip-star">✳</span>
          </div>
        </div>
        <section tabIndex={-1} id="about" className="section container">
          <Reveal>
            <SectionHeading
              number="01"
              label="THE COMMUNITY"
              title="Different minds. One ambition."
            >
              <p>
                Extraordinary things begin when curious people come together.
              </p>
            </SectionHeading>
            <div className="about-grid">
              <div className="about-statement">
                <span className="small-label">WE ARE NINETAN9</span>
                <p>
                  More than a name.{" "}
                  <br />A shared commitment{" "}
                  <br />
                  to <span>building better.</span>
                </p>
                <div className="about-location">
                  <MapPin size={16} /> Born in Sri Lanka. Building beyond
                  boundaries.
                </div>
              </div>
              <div className="about-copy">
                <p>
                  NineTan9 is an engineering community established in 2026,
                  bringing people together around a simple belief: great work
                  grows from shared knowledge, thoughtful engineering, and a
                  sense of purpose.
                </p>
                <p>
                  We connect disciplines, explore ideas, and build in the open.
                  From the first sketch to the final deployment, we approach our
                  work with curiosity and care.
                </p>
                <div className="vision-mission">
                  <div>
                    <Compass size={22} />
                    <h3>Our vision</h3>
                    <p>
                      A future where passionate people turn bold ideas into
                      meaningful technology.
                    </p>
                  </div>
                  <div>
                    <Network size={22} />
                    <h3>Our mission</h3>
                    <p>
                      Build with purpose. Engineer with precision. Grow
                      together.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
        <section
          tabIndex={-1}
          id="divisions"
          className="section section-tinted"
        >
          <div className="container">
            <Reveal>
              <SectionHeading
                number="02"
                label="OUR DISCIPLINES"
                title="Many strengths. One collective."
              >
                <p>
                  Six connected divisions.
                  <br />A complete perspective on what we build.
                </p>
              </SectionHeading>
              <div className="division-grid">
                {divisions.map(
                  ({ name, icon: Icon, label, description }, index) => (
                    <article className="division-card" key={name}>
                      <div className="division-top">
                        <Icon size={27} strokeWidth={1.4} />
                        <span>0{index + 1}</span>
                      </div>
                      <h3>{name}</h3>
                      <p>{description}</p>
                      <span className="small-label">{label}</span>
                    </article>
                  ),
                )}
              </div>
            </Reveal>
          </div>
        </section>
        <section tabIndex={-1} id="projects" className="section container">
          <Reveal>
            <SectionHeading
              number="03"
              label="BUILT IN THE OPEN"
              title="Ideas, in the making."
            >
              <ExternalLink href={`${organizationUrl}?tab=repositories`}>
                All repositories <GitBranch size={16} />
              </ExternalLink>
            </SectionHeading>
            <Suspense fallback={<DataSkeleton kind="projects" />}>
              <Projects />
            </Suspense>
            <p className="data-note">
              <span className="status-dot" /> Public GitHub data · cached for up
              to one hour
            </p>
          </Reveal>
        </section>
        <section tabIndex={-1} id="team" className="section section-tinted">
          <div className="container">
            <Reveal>
              <SectionHeading
                number="04"
                label="THE PEOPLE BEHIND THE PURPOSE"
                title="Built by people. Powered by curiosity."
              >
                <p>
                  Meet the minds behind NineTan9.
                  <br />
                  Individual perspectives. Shared possibilities.
                </p>
              </SectionHeading>
              <Suspense fallback={<DataSkeleton kind="team" />}>
                <Team />
              </Suspense>
            </Reveal>
          </div>
        </section>
        <section tabIndex={-1} id="values" className="section container">
          <Reveal>
            <SectionHeading
              number="05"
              label="OUR OPERATING PRINCIPLES"
              title="What holds us together."
            />
            <div className="values-grid">
              {values.map(({ icon: Icon, name, text }) => (
                <article key={name}>
                  <Icon size={24} strokeWidth={1.4} />
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>
        <section className="container cta-wrap">
          <Reveal className="community-cta">
            <div className="cta-orbit" aria-hidden="true">
              <Layers3 size={150} strokeWidth={0.5} />
            </div>
            <p className="eyebrow">THE NEXT CHAPTER IS OPEN</p>
            <h2>
              Great things aren’t
              <br />
              built alone<span>.</span>
            </h2>
            <p>
              Explore our work. Share an idea. Build something that matters.
            </p>
            <ExternalLink
              href={organizationUrl}
              className="button button-primary"
            >
              Let’s build together <GitBranch size={18} />
            </ExternalLink>
            <span className="cta-coordinate">
              NINETAN9 / SRI LANKA / EST. 2026
            </span>
          </Reveal>
        </section>
      </main>
      <footer className="container footer">
        <div className="footer-top">
          <div>
            <Brand />
            <p>Engineer the Extraordinary.</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#divisions">Divisions</a>
            <a href="#projects">Projects</a>
            <a href="#team">Our people</a>
            <ExternalLink href={organizationUrl}>GitHub</ExternalLink>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© 2026 NineTan9 Community.</p>
          <p>
            From Sri Lanka, with purpose. <span className="status-dot" />
          </p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
