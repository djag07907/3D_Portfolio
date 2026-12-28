import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, X } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { Helmet } from "react-helmet-async";
import { styles } from "@/style";
import { SectionWrapper } from "@/hoc";
import { curatedProjectNames, projects } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";

const CURATED_LIMIT = 6;
const PREFERRED_CATEGORY_ORDER = [
  "Full-Stack",
  "Web",
  "Mobile",
  "Backend",
  "Design",
];

const isRealGithubRepoUrl = (url) => {
  if (typeof url !== "string") return false;
  try {
    const parsed = new URL(url.trim());
    const segments = parsed.pathname.split("/").filter(Boolean);
    return (
      (parsed.hostname === "github.com" ||
        parsed.hostname === "www.github.com") &&
      segments.length >= 2
    );
  } catch {
    return false;
  }
};

const getRealGithubUrl = (project) => {
  if (isRealGithubRepoUrl(project.github_link)) return project.github_link;
  if (isRealGithubRepoUrl(project.repo_link)) return project.repo_link;
  if (isRealGithubRepoUrl(project.source_code_link)) {
    return project.source_code_link;
  }
  return null;
};

const getProjectCategories = (project) => {
  if (Array.isArray(project.categories) && project.categories.length > 0) {
    return project.categories;
  }
  if (typeof project.category === "string" && project.category.trim()) {
    return [project.category.trim()];
  }

  const tagNames = project.tags.map((t) => t.name.toLowerCase());
  const text = `${project.name} ${project.description}`.toLowerCase();

  if (
    tagNames.some((t) =>
      ["flutter", "reactnative", "react-native", "kotlin", "mobile"].includes(
        t,
      ),
    )
  ) {
    return ["Mobile"];
  }
  if (
    tagNames.some((t) =>
      ["figma", "ux/ui", "ui/ux", "design", "wordpress"].includes(t),
    ) ||
    text.includes("landing") ||
    text.includes("design")
  ) {
    return ["Design"];
  }
  if (
    tagNames.some((t) =>
      ["nestjs", "nest.js", "express", "graphql", "microservices"].includes(t),
    )
  ) {
    return ["Backend"];
  }
  return ["Web"];
};

const getOrderedProjects = (allProjects) => {
  const byName = new Map(allProjects.map((p) => [p.name, p]));
  const ordered = [];
  const seen = new Set();

  for (const name of curatedProjectNames) {
    const match = byName.get(name);
    if (match && !seen.has(match.name)) {
      ordered.push(match);
      seen.add(match.name);
    }
  }

  for (const project of allProjects) {
    if (project.featured && !seen.has(project.name)) {
      ordered.push(project);
      seen.add(project.name);
    }
  }

  for (const project of allProjects) {
    if (!seen.has(project.name)) {
      ordered.push(project);
      seen.add(project.name);
    }
  }

  return ordered;
};

const ProjectCard = ({ project, onSelect, t, dict }) => {
  const visibleTags = project.tags.slice(0, 4);
  const remainingTagsCount = Math.max(0, project.tags.length - 4);
  const primaryCategory = getProjectCategories(project)[0];
  const categoryLabel =
    dict.works.categories?.[primaryCategory] || primaryCategory;
  const description =
    dict.works.projects?.[project.name] || project.description;
  const githubUrl = getRealGithubUrl(project);
  const liveUrl =
    project.source_code_link && !isRealGithubRepoUrl(project.source_code_link)
      ? project.source_code_link
      : null;

  return (
    <article
      onClick={() => onSelect(project)}
      className="group cursor-pointer bg-surface rounded-3xl p-4 sm:p-5 border border-white/[0.07] hover:border-gengar-soft/35 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
    >
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-primary">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
        />
        {(githubUrl || liveUrl) && (
          <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.name} GitHub`}
                className="w-9 h-9 rounded-full bg-primary/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-white-100 hover:bg-gengar hover:border-gengar transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={project.name}
                className="w-9 h-9 rounded-full bg-primary/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-white-100 hover:bg-gengar hover:border-gengar transition-colors"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="pt-5 px-1 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-white-100 font-semibold text-[19px] tracking-tight group-hover:text-gengar-soft transition-colors">
              {project.name}
            </h3>
            <span className="text-[12px] font-medium text-gengar-soft bg-gengar/15 px-2.5 py-0.5 rounded-full shrink-0">
              {categoryLabel}
            </span>
          </div>

          <p className="mt-2 text-secondary text-[14.5px] leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span
              key={tag.name}
              className="px-2.5 py-0.5 rounded-md bg-primary/80 border border-white/[0.06] text-[12px] text-secondary"
            >
              {tag.name}
            </span>
          ))}
          {remainingTagsCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-md bg-gengar/10 border border-gengar/25 text-[12px] text-gengar-soft font-medium">
              {t("works.moreTags", { count: remainingTagsCount })}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

const Works = () => {
  const { t, dict } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = useMemo(() => {
    const present = new Set();
    projects.forEach((p) => {
      getProjectCategories(p).forEach((cat) => present.add(cat));
    });

    const ordered = [
      ...PREFERRED_CATEGORY_ORDER.filter((cat) => present.has(cat)),
      ...[...present].filter((cat) => !PREFERRED_CATEGORY_ORDER.includes(cat)),
    ];

    return ["All", ...ordered];
  }, []);

  const orderedProjects = useMemo(() => getOrderedProjects(projects), []);

  const matchingProjects = useMemo(() => {
    if (activeFilter === "All") {
      return showAll
        ? orderedProjects
        : orderedProjects.slice(0, CURATED_LIMIT);
    }
    return orderedProjects.filter((p) =>
      getProjectCategories(p).includes(activeFilter),
    );
  }, [activeFilter, orderedProjects, showAll]);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All" || showAll) return matchingProjects;
    return matchingProjects.slice(0, CURATED_LIMIT);
  }, [activeFilter, matchingProjects, showAll]);

  const totalForFilter =
    activeFilter === "All" ? projects.length : matchingProjects.length;
  const canToggleMore = totalForFilter > CURATED_LIMIT;

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setShowAll(false);
  };

  const selectedGithubUrl = selectedProject
    ? getRealGithubUrl(selectedProject)
    : null;
  const selectedLiveUrl =
    selectedProject?.source_code_link &&
    !isRealGithubRepoUrl(selectedProject.source_code_link)
      ? selectedProject.source_code_link
      : null;

  const selectedPrimaryCategory = selectedProject
    ? getProjectCategories(selectedProject)[0]
    : "";
  const selectedCategoryLabel =
    dict.works.categories?.[selectedPrimaryCategory] || selectedPrimaryCategory;
  const selectedDescription = selectedProject
    ? dict.works.projects?.[selectedProject.name] || selectedProject.description
    : "";

  return (
    <>
      <Helmet>
        <title>Daniel Alvarez — {t("works.title")}</title>
        <meta name="description" content={t("works.subtitle")} />
      </Helmet>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h2 className={styles.sectionHeadText}>{t("works.title")}</h2>
          <p className={`${styles.sectionSubText} mt-2 max-w-xl`}>
            {t("works.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap gap-1 bg-surface p-1 rounded-full border border-white/[0.08] w-fit">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => handleFilterChange(filter)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                activeFilter === filter
                  ? "bg-gengar text-white shadow-sm"
                  : "text-secondary hover:text-white-100"
              }`}
            >
              {dict.works.categories?.[filter] || filter}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${activeFilter}-${showAll}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14, ease: "easeOut" }}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7"
        >
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.name}
              project={project}
              onSelect={setSelectedProject}
              t={t}
              dict={dict}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {canToggleMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-surface hover:bg-surface-elevated border border-white/10 text-white-100 text-[14px] font-medium transition-colors"
          >
            {showAll ? (
              <>
                {t("works.showCurated", { count: CURATED_LIMIT })}
                <ChevronUp className="w-4 h-4 text-secondary" />
              </>
            ) : (
              <>
                {t("works.showAll", { count: totalForFilter })}
                <ChevronDown className="w-4 h-4 text-gengar-soft" />
              </>
            )}
          </button>
        </div>
      )}

      {createPortal(
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-surface rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/10"
              >
                <div className="relative aspect-[16/9] bg-primary">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label={t("works.close")}
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-primary/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-white-100 hover:bg-surface-elevated"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      id="project-modal-title"
                      className="text-white-100 text-2xl font-semibold tracking-tight"
                    >
                      {selectedProject.name}
                    </h3>
                    <span className="text-xs font-medium text-gengar-soft bg-gengar/15 px-2.5 py-1 rounded-full">
                      {selectedCategoryLabel}
                    </span>
                  </div>

                  <p className="mt-4 text-secondary text-[15px] leading-relaxed">
                    {selectedDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag.name}
                        className="px-3 py-1 rounded-lg bg-primary border border-white/[0.08] text-[12px] text-secondary"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="px-5 py-2.5 rounded-full border border-white/10 text-secondary hover:text-white-100 text-sm font-medium"
                    >
                      {t("works.close")}
                    </button>
                    {selectedGithubUrl && (
                      <a
                        href={selectedGithubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/15 hover:border-gengar-soft/50 text-white-100 text-sm font-medium transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        {t("works.github")}
                      </a>
                    )}
                    {selectedLiveUrl && (
                      <a
                        href={selectedLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-gengar hover:bg-gengar-bright text-white text-sm font-medium transition-colors"
                      >
                        {t("works.visitProject")}
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default SectionWrapper(Works, "projects", "bg-surface-alt");
