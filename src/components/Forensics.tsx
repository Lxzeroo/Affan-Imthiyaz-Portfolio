"use client";

import AnimatedSection from "./AnimatedSection";
import Stamp from "./Stamp";

const skills = [
  { category: "Languages", tools: "Python, Java, TypeScript, JavaScript, SQL, C, C++" },
  { category: "Frontend", tools: "React, Next.js, HTML, CSS, Tailwind CSS, Vite, Framer Motion, Three.js" },
  { category: "Backend", tools: "FastAPI, Spring Boot, Django, REST APIs" },
  { category: "Security & identity", tools: "JWT, MFA/TOTP, Web Crypto API, Clerk, Keycloak, Open Policy Agent" },
  { category: "Databases & ORMs", tools: "PostgreSQL, pgvector, MySQL, Supabase, SQLAlchemy, Prisma" },
  { category: "AI & data", tools: "LangChain, Ollama, scikit-learn, Streamlit" },
  { category: "Tooling & testing", tools: "Docker, Git, GitHub Actions, Linux, Playwright, Prometheus, Grafana" },
];

const certifications = [
  "IBM — Agentic AI: From Learner to Builder",
  "Salesforce — Agentblazer Champion Certification",
  "Cisco — Introduction to Cybersecurity",
  "Google — Intro to AI and CS",
  "Spoken Tutorial Training — Python, C, Git",
];

export default function Forensics() {
  return (
    <section id="forensics" className="bg-[#EDE9DF]">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <hr className="hairline-thick" />

        <AnimatedSection className="mt-10">
          <Stamp text="Forensics: Tools & Tech" />
        </AnimatedSection>

        {/* Skills table */}
        <AnimatedSection delay={0.1} className="mt-10 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[#1A1A1A]">
                <th scope="col" className="pb-3 pr-4 stamp-text text-[11px] text-[#8C8679] font-medium">
                  Category
                </th>
                <th scope="col" className="pb-3 stamp-text text-[11px] text-[#8C8679] font-medium">
                  Technologies
                </th>
              </tr>
            </thead>
            <tbody>
              {skills.map(({ category, tools }) => (
                <tr
                  key={category}
                  className="border-b border-dashed border-[#D4CFC4] transition-colors hover:bg-[#F4F1EA]"
                >
                  <th scope="row" className="py-3 pr-4 font-serif font-normal text-[#1A1A1A]">
                    {category}
                  </th>
                  <td className="py-3 text-[#4A4A4A]">{tools}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </AnimatedSection>

        {/* Certifications */}
        <AnimatedSection delay={0.2} className="mt-12">
          <hr className="hairline mb-8" />
          <p className="stamp-text mb-4 text-[10px] tracking-[0.15em] text-[#8C8679]">
            Certifications on Record
          </p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <p
                key={cert}
                className="stamp-text text-[11px] text-[#4A4A4A] leading-relaxed"
              >
                {cert}
              </p>
            ))}
          </div>
        </AnimatedSection>

        <hr className="hairline mt-14" />
      </div>
    </section>
  );
}
