import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};
const stagger = {
  visible: { transition: { staggerChildren: 0.12 } }
};
function useScrollInView() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return [ref, inView];
}
function Section({ children, className = "" }) {
  const [ref, inView] = useScrollInView();
  return (
    <motion.section
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.section>
  );
}
function Tag({ children, accent }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "3px 10px",
      borderRadius: "4px",
      fontSize: "11px",
      fontWeight: 600,
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      background: accent ? "rgba(45,212,191,0.12)" : "rgba(255,255,255,0.06)",
      color: accent ? "#2dd4bf" : "#94a3b8",
      border: `1px solid ${accent ? "rgba(45,212,191,0.3)" : "rgba(255,255,255,0.08)"}`,
      marginRight: "6px",
      marginBottom: "6px"
    }}>
      {children}
    </span>
  );
}
function ProjectCard({ title, description, tags, stats, link, featured, live, trailblazer }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        background: hovered ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
        border: `1px solid ${featured ? "rgba(45,212,191,0.4)" : "rgba(255,255,255,0.08)"}`,
        borderRadius: "12px",
        padding: "28px",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      {featured && (
        <div style={{ marginBottom: "12px" }}>
          <Tag accent>Featured Project</Tag>
        </div>
      )}
      <h3 style={{
        fontSize: "18px",
        fontFamily: "'DM Serif Display', serif",
        color: "#f1f5f9",
        marginBottom: "10px",
        fontWeight: 400
      }}>
        {title}
      </h3>
      <p style={{
        fontSize: "14px",
        color: "#94a3b8",
        lineHeight: 1.7,
        marginBottom: "16px"
      }}>
        {description}
      </p>
      {stats && (
        <div style={{
          display: "flex",
          gap: "20px",
          marginBottom: "16px",
          paddingBottom: "16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)"
        }}>
          {stats.map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#2dd4bf" }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}
      <div style={{ marginBottom: "16px" }}>
        {tags.map(t => <Tag key={t}>{t}</Tag>)}
      </div>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" style={{
            padding: "7px 16px",
            background: "transparent",
            color: "#94a3b8",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "12px",
            fontWeight: 500,
            border: "1px solid rgba(255,255,255,0.1)",
            transition: "all 0.2s"
          }}
            onMouseEnter={e => { e.target.style.borderColor = "#2dd4bf"; e.target.style.color = "#2dd4bf"; }}
            onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.color = "#94a3b8"; }}
          >
            GitHub →
          </a>
        )}
        {live && (
          <a href={live} target="_blank" rel="noopener noreferrer" style={{
            padding: "7px 16px",
            background: "rgba(45,212,191,0.1)",
            color: "#2dd4bf",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "12px",
            fontWeight: 600,
            border: "1px solid rgba(45,212,191,0.3)",
            transition: "all 0.2s"
          }}
            onMouseEnter={e => { e.target.style.background = "rgba(45,212,191,0.2)"; }}
            onMouseLeave={e => { e.target.style.background = "rgba(45,212,191,0.1)"; }}
          >
            Live Demo →
          </a>
        )}
        {trailblazer && (
          <a href={trailblazer} target="_blank" rel="noopener noreferrer" style={{
            padding: "7px 16px",
            background: "rgba(0,161,224,0.1)",
            color: "#00a1e0",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "12px",
            fontWeight: 600,
            border: "1px solid rgba(0,161,224,0.3)",
            transition: "all 0.2s"
          }}
            onMouseEnter={e => { e.target.style.background = "rgba(0,161,224,0.2)"; }}
            onMouseLeave={e => { e.target.style.background = "rgba(0,161,224,0.1)"; }}
          >
            Trailblazer →
          </a>
        )}
      </div>
    </motion.div>
  );
}
function SkillPill({ children }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "6px 14px",
      borderRadius: "6px",
      fontSize: "13px",
      color: "#cbd5e1",
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
      marginRight: "8px",
      marginBottom: "8px"
    }}>
      {children}
    </span>
  );
}
function CertCard({ title, issuer, id, color }) {
  return (
    <motion.div
      variants={fadeUp}
      style={{
        background: "rgba(255,255,255,0.02)",
        border: `1px solid ${color}33`,
        borderLeft: `3px solid ${color}`,
        borderRadius: "8px",
        padding: "16px 20px",
      }}
    >
      <div style={{ fontSize: "13px", fontWeight: 600, color: "#f1f5f9", marginBottom: "4px" }}>{title}</div>
      <div style={{ fontSize: "12px", color: "#64748b" }}>{issuer}</div>
      {id && <div style={{ fontSize: "11px", color: "#475569", marginTop: "4px" }}>ID: {id}</div>}
    </motion.div>
  );
}
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div style={{
      background: "#0a0f1e",
      minHeight: "100vh",
      fontFamily: "'DM Sans', sans-serif",
      color: "#f1f5f9"
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      {/* NAV */}
      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "16px 48px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: scrolled ? "rgba(10,15,30,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.3s ease"
      }}>
        <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "18px", color: "#f1f5f9" }}>
          Abhinav Gopal
        </span>
        <div style={{ display: "flex", gap: "32px" }}>
          {["Projects", "Skills", "Certifications", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{
              fontSize: "13px",
              color: "#94a3b8",
              textDecoration: "none",
              fontWeight: 500,
              letterSpacing: "0.02em",
              transition: "color 0.2s"
            }}
              onMouseEnter={e => e.target.style.color = "#2dd4bf"}
              onMouseLeave={e => e.target.style.color = "#94a3b8"}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>
      {/* HERO */}
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 48px",
        maxWidth: "1100px",
        margin: "0 auto",
        position: "relative"
      }}>
        <div style={{
          position: "absolute",
          top: "20%",
          right: "0",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(45,212,191,0.08) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          style={{ maxWidth: "680px" }}
        >
          <motion.div variants={fadeUp}>
            <Tag accent>Available for internships & full-time</Tag>
          </motion.div>
          <motion.h1 variants={fadeUp} style={{
            fontSize: "clamp(42px, 6vw, 72px)",
            fontFamily: "'DM Serif Display', serif",
            fontWeight: 400,
            lineHeight: 1.1,
            margin: "20px 0 16px",
            color: "#f1f5f9"
          }}>
            Building AI systems<br />
            <span style={{ color: "#2dd4bf" }}>that reason.</span>
          </motion.h1>
          <motion.p variants={fadeUp} style={{
            fontSize: "17px",
            color: "#94a3b8",
            lineHeight: 1.7,
            maxWidth: "520px",
            marginBottom: "36px"
          }}>
            AI engineer building multi-agent LLM systems, RAG pipelines, and autonomous agents.
            Salesforce Certified Agentforce Specialist. Final year CS undergrad at REVA University, Bengaluru.
          </motion.p>
          <motion.div variants={fadeUp} style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <a href="https://github.com/Tylerdurden2003" target="_blank" rel="noopener noreferrer" style={{
              padding: "11px 24px",
              background: "#2dd4bf",
              color: "#0a0f1e",
              borderRadius: "8px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 600,
              transition: "opacity 0.2s"
            }}
              onMouseEnter={e => e.target.style.opacity = "0.85"}
              onMouseLeave={e => e.target.style.opacity = "1"}
            >
              View GitHub
            </a>
            <a href="mailto:gopalabhinav35@gmail.com" style={{
              padding: "11px 24px",
              background: "transparent",
              color: "#f1f5f9",
              borderRadius: "8px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
              border: "1px solid rgba(255,255,255,0.15)",
              transition: "border-color 0.2s"
            }}
              onMouseEnter={e => e.target.style.borderColor = "#2dd4bf"}
              onMouseLeave={e => e.target.style.borderColor = "rgba(255,255,255,0.15)"}
            >
              Get in touch
            </a>
          </motion.div>
        </motion.div>
      </div>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 48px" }}>
        {/* PROJECTS */}
        <Section id="projects" style={{ paddingBottom: "100px" }}>
          <motion.div variants={fadeUp} style={{ marginBottom: "48px" }}>
            <div style={{ fontSize: "12px", color: "#2dd4bf", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, marginBottom: "12px" }}>
              What I've built
            </div>
            <h2 style={{ fontSize: "36px", fontFamily: "'DM Serif Display', serif", fontWeight: 400, color: "#f1f5f9", margin: 0 }}>
              Projects
            </h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div style={{ gridColumn: "1 / -1" }}>
              <ProjectCard
                featured
                title="Drelviq — Autonomous BI Agent"
                description="Upload any CSV and Drelviq autonomously decides what to analyze, runs a 10-node LangGraph pipeline, detects anomalies, forecasts 3 months ahead, compares datasets, and generates a grounded AI report. Every claim is backed by real pandas computation — zero hallucination by architecture."
                tags={["LangGraph", "Groq API", "Pandas", "scikit-learn", "Plotly", "Streamlit", "Resend API"]}
                stats={[
                  { value: "10", label: "Pipeline nodes" },
                  { value: "0°", label: "Temperature" },
                  { value: "3mo", label: "Forecast horizon" },
                  { value: "Live", label: "Deployed on HF" }
                ]}
                link="https://github.com/Tylerdurden2003/drelviq-bi-agent"
                live="https://huggingface.co/spaces/TylerDurd/drelviq-bi"
              />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <ProjectCard
                featured
                title="AI Code Review Agent"
                description="Multi-agent LLM system where 3 specialist agents independently analyze GitHub repositories for security, performance, and architecture issues. A critic debate loop filters false positives through 2 rounds of adversarial LLM review."
                tags={["LangGraph", "LangChain", "Groq API", "Python", "Streamlit"]}
                stats={[
                  { value: "832", label: "Findings generated" },
                  { value: "48%", label: "False positives removed" },
                  { value: "85%", label: "Token reduction" },
                  { value: "3", label: "Specialist agents" }
                ]}
                link="https://github.com/Tylerdurden2003/ai-code-review-agent"
              />
            </div>
            <ProjectCard
              title="RAG PDF Chatbot"
              description="End-to-end retrieval-augmented generation pipeline with PDF ingestion, FAISS vector storage, and LLM-based answer generation with page-level source citations."
              tags={["LangChain", "FastAPI", "FAISS", "OpenAI", "Streamlit"]}
              link="https://github.com/Tylerdurden2003"
            />
            <ProjectCard
              title="Salesforce Agentforce AI Agent"
              description="Production autonomous support agent using Salesforce Agentforce with custom topics, Flow-powered actions, and prompt templates with data grounding for enterprise customer service workflows."
              tags={["Agentforce", "Prompt Builder", "Flow", "Service Cloud"]}
              trailblazer="https://salesforce.com/trailblazer/tke8ysg6t6py1b9eiw"
            />
          </div>
        </Section>
        {/* SKILLS */}
        <Section id="skills" style={{ paddingBottom: "100px" }}>
          <motion.div variants={fadeUp} style={{ marginBottom: "48px" }}>
            <div style={{ fontSize: "12px", color: "#2dd4bf", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, marginBottom: "12px" }}>
              Technical expertise
            </div>
            <h2 style={{ fontSize: "36px", fontFamily: "'DM Serif Display', serif", fontWeight: 400, color: "#f1f5f9", margin: 0 }}>
              Skills
            </h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
            {[
              {
                category: "AI & LLM",
                skills: ["LangGraph", "LangChain", "RAG Pipelines", "Multi-Agent Systems", "Prompt Engineering", "FAISS", "OpenAI API", "Groq API", "Vector Embeddings", "NLP"]
              },
              {
                category: "Salesforce AI",
                skills: ["Agentforce", "Prompt Builder", "Agent Builder", "Advanced Flow", "Data Cloud", "Einstein Trust Layer", "Service Cloud"]
              },
              {
                category: "Languages",
                skills: ["Python", "JavaScript", "Node.js", "Go", "C"]
              },
              {
                category: "Backend & Tools",
                skills: ["FastAPI", "Express.js", "REST APIs", "MongoDB", "MySQL", "Git", "Streamlit", "Docker", "Plotly", "scikit-learn"]
              }
            ].map(({ category, skills }) => (
              <motion.div key={category} variants={fadeUp}>
                <div style={{ fontSize: "12px", color: "#64748b", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600, marginBottom: "14px" }}>
                  {category}
                </div>
                <div>
                  {skills.map(s => <SkillPill key={s}>{s}</SkillPill>)}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
        {/* CERTIFICATIONS */}
        <Section id="certifications" style={{ paddingBottom: "100px" }}>
          <motion.div variants={fadeUp} style={{ marginBottom: "48px" }}>
            <div style={{ fontSize: "12px", color: "#2dd4bf", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, marginBottom: "12px" }}>
              Credentials
            </div>
            <h2 style={{ fontSize: "36px", fontFamily: "'DM Serif Display', serif", fontWeight: 400, color: "#f1f5f9", margin: 0 }}>
              Certifications
            </h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <CertCard
              title="Salesforce Certified Agentforce Specialist"
              issuer="Salesforce — Dec 2025"
              id="7213578"
              color="#2dd4bf"
            />
            <CertCard
              title="Agentblazer Legend 2025"
              issuer="Salesforce — 71 badges, 31,325 points"
              color="#f59e0b"
            />
            <CertCard
              title="NLP Fundamentals"
              issuer="Infosys Springboard"
              color="#6366f1"
            />
            <CertCard
              title="Kubernetes for Beginners"
              issuer="Udemy — KodeKloud"
              color="#94a3b8"
            />
          </div>
          <motion.div variants={fadeUp} style={{
            marginTop: "20px",
            background: "rgba(45,212,191,0.04)",
            border: "1px solid rgba(45,212,191,0.2)",
            borderRadius: "8px",
            padding: "16px 20px",
            display: "flex",
            gap: "32px"
          }}>
            {[
              { value: "4", label: "Superbadges" },
              { value: "71", label: "Badges" },
              { value: "31K+", label: "Points" },
              { value: "2nd", label: "Hackathon place" }
            ].map(({ value, label }) => (
              <div key={label}>
                <div style={{ fontSize: "20px", fontWeight: 700, color: "#2dd4bf" }}>{value}</div>
                <div style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </Section>
        {/* CONTACT */}
        <Section id="contact" style={{ paddingBottom: "120px" }}>
          <motion.div variants={fadeUp} style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            padding: "56px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "12px", color: "#2dd4bf", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, marginBottom: "16px" }}>
              Let's work together
            </div>
            <h2 style={{ fontSize: "40px", fontFamily: "'DM Serif Display', serif", fontWeight: 400, color: "#f1f5f9", margin: "0 0 16px" }}>
              Open to opportunities
            </h2>
            <p style={{ fontSize: "15px", color: "#94a3b8", lineHeight: 1.7, maxWidth: "440px", margin: "0 auto 36px" }}>
              Looking for AI engineer intern or full-time roles. If you're building something interesting with LLMs or agents, let's talk.
            </p>
            <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="mailto:gopalabhinav35@gmail.com" style={{
                padding: "12px 28px",
                background: "#2dd4bf",
                color: "#0a0f1e",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 600
              }}>
                gopalabhinav35@gmail.com
              </a>
              <a href="https://github.com/Tylerdurden2003" target="_blank" rel="noopener noreferrer" style={{
                padding: "12px 28px",
                background: "transparent",
                color: "#f1f5f9",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 500,
                border: "1px solid rgba(255,255,255,0.15)"
              }}>
                GitHub
              </a>
              <a href="https://linkedin.com/in/abhinav-gopal-1aa9792b4" target="_blank" rel="noopener noreferrer" style={{
                padding: "12px 28px",
                background: "transparent",
                color: "#f1f5f9",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 500,
                border: "1px solid rgba(255,255,255,0.15)"
              }}>
                LinkedIn
              </a>
            </div>
          </motion.div>
        </Section>
      </div>
      {/* FOOTER */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "24px 48px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: "1100px",
        margin: "0 auto"
      }}>
        <span style={{ fontSize: "13px", color: "#475569" }}>
          Abhinav Gopal P — Bengaluru, India
        </span>
        <span style={{ fontSize: "13px", color: "#475569" }}>
          Built with React
        </span>
      </div>
    </div>
  );
}