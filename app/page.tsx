"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";

type Language = "en" | "pt";

const profile = {
  en: {
    languageName: "English",
    skip: "Skip to content",
    nav: [
      ["about", "About"],
      ["skills", "Skills"],
      ["experience", "Experience"],
      ["education", "Education"],
    ],
    availability: "Senior software engineer",
    role: "Building reliable systems for businesses that cannot slow down.",
    intro:
      "I design and evolve high-availability, cloud-native platforms across fintech and insurance, turning complex business rules into resilient software.",
    stackLabel: "Core stack",
    stack: ["Java", "Kotlin", "Golang", "Spring Boot", "AWS", "Kubernetes"],
    linkedIn: "LinkedIn",
    github: "GitHub",
    portraitAlt: "Portrait of Alexandre Pontes de Queiroz",
    facts: [
      ["06", "Years in software engineering"],
      ["30%", "Faster nightly batch processing"],
      ["25%", "Faster incident response"],
      ["20%", "Lower card logistics costs"],
    ],
    aboutEyebrow: "Profile / 01",
    aboutTitle: "Engineering clarity into complex systems.",
    about:
      "Senior Software Engineer with 6 years of experience specializing in high-availability, scalable distributed systems within the Fintech and Insurance sectors. Expert in microservices architecture and cloud-native development on AWS and Azure, with a proven track record delivering robust solutions for major players such as PagBank and PicPay.",
    aboutSecondary:
      "A strong advocate for engineering excellence, I use TDD, CI/CD and observability to connect technical quality with business value and system reliability.",
    skillsEyebrow: "Toolkit / 02",
    skillsTitle: "Technology with purpose.",
    skills: [
      ["Languages", ["Java", "Kotlin", "Golang", "Python"]],
      ["Frameworks", ["Spring Boot", "Hibernate (JPA)", "Spring Batch", "Spring MVC", "REST APIs"]],
      ["Cloud & DevOps", ["AWS", "Azure", "Docker", "Kubernetes", "ArgoCD", "Terraform", "GitHub Actions"]],
      ["Databases", ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB"]],
      ["Observability", ["Grafana", "Prometheus", "New Relic", "Splunk", "Dynatrace"]],
      ["Practices", ["Agile (Scrum/Kanban)", "TDD", "Automated Testing", "DDD"]],
    ],
    experienceEyebrow: "Selected experience / 03",
    experienceTitle: "Systems, teams and measurable outcomes.",
    remote: "Remote",
    present: "Present",
    experience: [
      {
        years: "2025 — Present",
        role: "Senior Consultant",
        company: "Prudential / Capco",
        bullets: [
          "Steers strategic technical decisions for life insurance policy management, aligning complex business rules with scalable API design.",
          "Modernizes and maintains a suite of mission-critical REST APIs, improving response times and maintainability.",
          "Influences the product roadmap with stakeholders, reprioritizing deliverables based on ROI and technical feasibility.",
        ],
      },
      {
        years: "2024 — 2025",
        role: "Software Engineer",
        company: "PicPay / Onebrain",
        bullets: [
          "Engineered BaaS solutions with Java and Spring Boot for seamless integration with external banking partners.",
          "Led the migration of legacy financial platforms to microservices, enhancing elasticity and reducing technical debt.",
          "Optimized Spring Batch applications, reducing nightly processing time by 30% and improving data consistency.",
          "Implemented proactive Dynatrace monitoring that reduced incident response time by 25%.",
        ],
      },
      {
        years: "2023 — 2024",
        role: "Software Engineer",
        company: "Compass.UOL",
        bullets: [
          "Architected cloud-native solutions for Telefónica, re-platforming legacy systems into Azure with Java and Spring Batch.",
          "Developed secure authentication and authorization structures for PagBank user permissions.",
          "Improved CI/CD pipelines for more frequent, reliable zero-downtime production deployments.",
        ],
      },
      {
        years: "2021 — 2023",
        role: "Software Engineer",
        company: "Invillia",
        bullets: [
          "Served as technical reference for PagBank's logistics squad, guiding critical architecture for the card issuance ecosystem.",
          "Launched two microservices that reduced card issuance and transportation costs by 20%.",
          "Refactored PagBank card issuance features, improving the journey for millions of customers.",
        ],
      },
      {
        years: "2023",
        role: "Software Engineer",
        company: "Docket Brasil",
        bullets: [
          "Enhanced automated document acquisition features using Spring MVC and PostgreSQL.",
          "Resolved critical workflow bottlenecks, accelerating document acquisition from public entities.",
        ],
      },
    ],
    educationEyebrow: "Background / 04",
    educationTitle: "Continuous learning, applied daily.",
    education: [
      ["2024", "MBA in Information Security", "Faculdade Descomplica"],
      ["2023", "MIT in Software Engineering with Java", "INFNET"],
      ["2022", "Associate Degree in Systems Analysis and Development", "PUC Goiás"],
    ],
    languagesTitle: "Languages",
    languages: [
      ["Portuguese", "Native"],
      ["English", "Advanced · CEFR B2"],
    ],
    footerEyebrow: "Let's connect",
    footerTitle: "Good software starts with a clear conversation.",
    footerCopy: "I'm always open to thoughtful conversations about engineering, products and reliable systems.",
    footerCta: "Connect on LinkedIn",
    copyright: "Designed around clarity, built for the web.",
    metaTitle: "Alexandre Pontes de Queiroz — Senior Software Engineer",
    metaDescription: "Senior Software Engineer specializing in distributed systems, cloud-native platforms, fintech and insurance.",
  },
  pt: {
    languageName: "Português",
    skip: "Ir para o conteúdo",
    nav: [
      ["about", "Sobre"],
      ["skills", "Competências"],
      ["experience", "Experiência"],
      ["education", "Formação"],
    ],
    availability: "Engenheiro de software sênior",
    role: "Construindo sistemas confiáveis para negócios que não podem parar.",
    intro:
      "Projeto e evoluo plataformas de alta disponibilidade e nativas da nuvem em fintech e seguros, transformando regras de negócio complexas em software resiliente.",
    stackLabel: "Stack principal",
    stack: ["Java", "Kotlin", "Golang", "Spring Boot", "AWS", "Kubernetes"],
    linkedIn: "LinkedIn",
    github: "GitHub",
    portraitAlt: "Retrato de Alexandre Pontes de Queiroz",
    facts: [
      ["06", "Anos em engenharia de software"],
      ["30%", "Menos tempo no processamento noturno"],
      ["25%", "Resposta a incidentes mais rápida"],
      ["20%", "Menos custos na logística de cartões"],
    ],
    aboutEyebrow: "Perfil / 01",
    aboutTitle: "Clareza de engenharia para sistemas complexos.",
    about:
      "Engenheiro de Software Sênior com 6 anos de experiência, especializado em sistemas distribuídos escaláveis e de alta disponibilidade nos setores de fintech e seguros. Especialista em arquitetura de microsserviços e desenvolvimento cloud-native na AWS e Azure, com histórico comprovado de entrega de soluções robustas para grandes empresas como PagBank e PicPay.",
    aboutSecondary:
      "Defensor da excelência em engenharia, utilizo TDD, CI/CD e observabilidade para conectar qualidade técnica, valor de negócio e confiabilidade dos sistemas.",
    skillsEyebrow: "Ferramentas / 02",
    skillsTitle: "Tecnologia com propósito.",
    skills: [
      ["Linguagens", ["Java", "Kotlin", "Golang", "Python"]],
      ["Frameworks", ["Spring Boot", "Hibernate (JPA)", "Spring Batch", "Spring MVC", "REST APIs"]],
      ["Cloud e DevOps", ["AWS", "Azure", "Docker", "Kubernetes", "ArgoCD", "Terraform", "GitHub Actions"]],
      ["Bancos de dados", ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB"]],
      ["Observabilidade", ["Grafana", "Prometheus", "New Relic", "Splunk", "Dynatrace"]],
      ["Práticas", ["Agile (Scrum/Kanban)", "TDD", "Testes automatizados", "DDD"]],
    ],
    experienceEyebrow: "Experiência selecionada / 03",
    experienceTitle: "Sistemas, equipes e resultados mensuráveis.",
    remote: "Remoto",
    present: "Presente",
    experience: [
      {
        years: "2025 — Presente",
        role: "Consultor Sênior",
        company: "Prudential / Capco",
        bullets: [
          "Conduz decisões técnicas estratégicas para gestão de apólices de seguro de vida, alinhando regras de negócio complexas ao design de APIs escaláveis.",
          "Moderniza e mantém um conjunto de APIs REST críticas, melhorando tempos de resposta e manutenibilidade.",
          "Influencia o roadmap do produto com stakeholders, repriorizando entregas com base em ROI e viabilidade técnica.",
        ],
      },
      {
        years: "2024 — 2025",
        role: "Engenheiro de Software",
        company: "PicPay / Onebrain",
        bullets: [
          "Desenvolveu soluções BaaS com Java e Spring Boot para integração fluida com parceiros bancários externos.",
          "Liderou a migração de plataformas financeiras legadas para microsserviços, aumentando a elasticidade e reduzindo a dívida técnica.",
          "Otimizou aplicações Spring Batch, reduzindo em 30% o processamento noturno e melhorando a consistência dos dados.",
          "Implementou monitoramento proativo com Dynatrace, reduzindo em 25% o tempo de resposta a incidentes.",
        ],
      },
      {
        years: "2023 — 2024",
        role: "Engenheiro de Software",
        company: "Compass.UOL",
        bullets: [
          "Arquitetou soluções cloud-native para a Telefónica, migrando sistemas legados para Azure com Java e Spring Batch.",
          "Desenvolveu estruturas seguras de autenticação e autorização para permissões de usuários do PagBank.",
          "Aprimorou pipelines de CI/CD para implantações mais frequentes, confiáveis e sem indisponibilidade.",
        ],
      },
      {
        years: "2021 — 2023",
        role: "Engenheiro de Software",
        company: "Invillia",
        bullets: [
          "Atuou como referência técnica do squad de logística do PagBank, orientando decisões de arquitetura para o ecossistema de emissão de cartões.",
          "Lançou dois microsserviços que reduziram em 20% os custos de emissão e transporte de cartões.",
          "Refatorou funcionalidades de emissão de cartões no PagBank, melhorando a jornada de milhões de clientes.",
        ],
      },
      {
        years: "2023",
        role: "Engenheiro de Software",
        company: "Docket Brasil",
        bullets: [
          "Aprimorou funcionalidades de aquisição automatizada de documentos com Spring MVC e PostgreSQL.",
          "Resolveu gargalos críticos no fluxo, acelerando a aquisição de documentos em entidades públicas.",
        ],
      },
    ],
    educationEyebrow: "Formação / 04",
    educationTitle: "Aprendizado contínuo, aplicado diariamente.",
    education: [
      ["2024", "MBA em Segurança da Informação", "Faculdade Descomplica"],
      ["2023", "MIT em Engenharia de Software com Java", "INFNET"],
      ["2022", "Tecnólogo em Análise e Desenvolvimento de Sistemas", "PUC Goiás"],
    ],
    languagesTitle: "Idiomas",
    languages: [
      ["Português", "Nativo"],
      ["Inglês", "Avançado · CEFR B2"],
    ],
    footerEyebrow: "Vamos conversar",
    footerTitle: "Bom software começa com uma conversa clara.",
    footerCopy: "Estou sempre aberto a boas conversas sobre engenharia, produtos e sistemas confiáveis.",
    footerCta: "Conectar no LinkedIn",
    copyright: "Projetado com clareza, construído para a web.",
    metaTitle: "Alexandre Pontes de Queiroz — Engenheiro de Software Sênior",
    metaDescription: "Engenheiro de Software Sênior especializado em sistemas distribuídos, plataformas cloud-native, fintech e seguros.",
  },
} as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const content = profile[language];

  useEffect(() => {
    const saved = window.localStorage.getItem("apq-language");
    if (saved === "pt" || saved === "en") {
      const restoreLanguage = window.setTimeout(() => setLanguage(saved), 0);
      return () => window.clearTimeout(restoreLanguage);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("apq-language", language);
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title = content.metaTitle;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute("content", content.metaDescription);
  }, [language, content.metaDescription, content.metaTitle]);

  const changeLanguage = (next: Language) => setLanguage(next);

  return (
    <>
      <a className="skip-link" href="#main">{content.skip}</a>
      <header className="site-header">
        <a className="monogram" href="#top" aria-label="Alexandre Pontes de Queiroz — Home">APQ<span>.</span></a>
        <nav aria-label={language === "en" ? "Primary navigation" : "Navegação principal"}>
          {content.nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="language-switch" aria-label={language === "en" ? "Choose language" : "Escolher idioma"}>
          <button type="button" onClick={() => changeLanguage("en")} aria-pressed={language === "en"}>EN</button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={() => changeLanguage("pt")} aria-pressed={language === "pt"}>PT</button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <p className="status"><span aria-hidden="true" />{content.availability}</p>
              <h1>Alexandre<br /><em>Pontes</em> de Queiroz</h1>
              <p className="hero-role">{content.role}</p>
              <p className="hero-intro">{content.intro}</p>
              <div className="hero-links">
                <a className="button button-primary" href="https://www.linkedin.com/in/ap-queiroz" target="_blank" rel="noreferrer">{content.linkedIn}<span aria-hidden="true">↗</span></a>
                <a className="button button-ghost" href="https://github.com/apontes77" target="_blank" rel="noreferrer">{content.github}<span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className="portrait-wrap reveal delay-one">
              <div className="portrait-frame">
                <img src={`${import.meta.env.BASE_URL}alexandre-portrait.jpeg`} alt={content.portraitAlt} width="576" height="576" />
              </div>
              <p className="portrait-caption"><span>{content.stackLabel}</span>{content.stack.join(" · ")}</p>
            </div>
          </div>
          <div className="facts" aria-label={language === "en" ? "Career highlights" : "Destaques da carreira"}>
            {content.facts.map(([value, label]) => <div className="fact" key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-heading">
            <p className="eyebrow">{content.aboutEyebrow}</p>
            <h2>{content.aboutTitle}</h2>
          </div>
          <div className="about-copy">
            <p>{content.about}</p>
            <p>{content.aboutSecondary}</p>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading light">
            <p className="eyebrow">{content.skillsEyebrow}</p>
            <h2>{content.skillsTitle}</h2>
          </div>
          <div className="skills-grid">
            {content.skills.map(([category, items], index) => (
              <article className="skill-card" key={category}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{category}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="section-heading">
            <p className="eyebrow">{content.experienceEyebrow}</p>
            <h2>{content.experienceTitle}</h2>
          </div>
          <div className="timeline">
            {content.experience.map((job) => (
              <article className="job" key={`${job.company}-${job.years}`}>
                <div className="job-date"><time>{job.years}</time><span>{content.remote}</span></div>
                <div className="job-content">
                  <h3>{job.role}</h3>
                  <p className="company">{job.company}</p>
                  <ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section education" id="education">
          <div className="section-heading light">
            <p className="eyebrow">{content.educationEyebrow}</p>
            <h2>{content.educationTitle}</h2>
          </div>
          <div className="education-layout">
            <div className="degrees">
              {content.education.map(([year, degree, school]) => (
                <article className="degree" key={degree}><time>{year}</time><div><h3>{degree}</h3><p>{school}</p></div></article>
              ))}
            </div>
            <aside className="languages-card">
              <p className="eyebrow">{content.languagesTitle}</p>
              {content.languages.map(([name, level]) => <div key={name}><strong>{name}</strong><span>{level}</span></div>)}
            </aside>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-copy">
          <p className="eyebrow">{content.footerEyebrow}</p>
          <h2>{content.footerTitle}</h2>
          <p>{content.footerCopy}</p>
          <a className="button button-primary" href="https://www.linkedin.com/in/ap-queiroz" target="_blank" rel="noreferrer">{content.footerCta}<span aria-hidden="true">↗</span></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Alexandre Pontes de Queiroz</span><span>{content.copyright}</span></div>
      </footer>
    </>
  );
}
