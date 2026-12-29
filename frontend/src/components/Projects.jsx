import React from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { personalInfo, projectsData } from "../mock";
import { useLanguage } from "../context/LanguageContext";

const ProjectCard = ({ project, t }) => {
  const { featured } = project;

  return (
    <article
      className={`group relative rounded-3xl border border-white/8 bg-gradient-to-br from-neutral-900/70 via-neutral-900/40 to-neutral-900/10 hover:border-[#d4af37]/40 transition-all overflow-hidden flex flex-col ${
        featured ? "md:col-span-2 lg:flex-row" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden aspect-[5/3] bg-neutral-950 ${
          featured ? "lg:w-[58%] lg:shrink-0" : ""
        }`}
      >
        <img
          src={project.image}
          alt={t(project.imageAlt)}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
            project.imagePosition || "object-top"
          }`}
        />
      </div>

      <div className="relative flex flex-col flex-1 p-7 md:p-8">
        <h3 className="display-serif text-2xl md:text-3xl text-white mb-3">
          {project.name}
        </h3>
        <p className="text-neutral-300 text-[15px] leading-relaxed">
          {t(project.description)}
        </p>
        {project.highlight && (
          <p className="mt-4 pl-4 border-l-2 border-[#d4af37]/60 text-sm leading-relaxed text-[#f5d063]">
            {t(project.highlight)}
          </p>
        )}

        <ul className="flex flex-wrap gap-2 mt-6 mb-7">
          {project.tech.map((name) => (
            <li
              key={name}
              className="px-3 py-1 rounded-full text-xs text-neutral-300 border border-white/10 bg-white/[0.04]"
            >
              {name}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-6 text-sm font-semibold">
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name}: ${t(projectsData.codeLabel)}`}
            className="inline-flex items-center gap-2 text-neutral-200 hover:text-[#f5d063] transition-colors"
          >
            <Github className="w-4 h-4" />
            {t(projectsData.codeLabel)}
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name}: ${t(projectsData.demoLabel)}`}
              className="inline-flex items-center gap-1.5 text-gold hover:text-[#f5d063] transition-colors"
            >
              {t(projectsData.demoLabel)}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="relative section-padding">
      <div
        className="blob"
        style={{
          width: 520,
          height: 520,
          top: "20%",
          left: "-180px",
          background:
            "radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(212,175,55,0) 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14">
          <div className="text-[11px] tracking-[0.5em] uppercase text-gold mb-4">
            02 / {t(projectsData.heading)}
          </div>
          <h2 className="display-serif text-5xl md:text-7xl leading-[1.05] mb-6">
            <span className="gold-gradient-text">{t(projectsData.heading)}</span>
          </h2>
          <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto">
            {t(projectsData.description)}
          </p>
          <div className="mt-6 mx-auto h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {projectsData.items.map((project) => (
            <ProjectCard key={project.id} project={project} t={t} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={`${personalInfo.links.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost-gold"
          >
            <Github className="w-4 h-4" />
            {t(projectsData.allLabel)}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
