import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { LayoutGrid, List } from "lucide-react";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { styles } from "../style";

const categories = [
  {
    title: "Frontend & Mobile",
    subtitle: "Interfaces, cross-platform apps & interactive experiences",
    match: [
      "React.js",
      "TypeScript",
      "Next.js",
      "Angular",
      "Flutter",
      "React Native",
      "Kotlin",
    ],
  },
  {
    title: "Backend & Data",
    subtitle: "APIs, databases, real-time sync & scalable services",
    match: [
      "Node.js",
      "Nest.js",
      "Firebase",
      "Supabase",
      "Strapi",
      "C#",
      "PostgreSQL",
    ],
  },
  {
    title: "Design & Platforms",
    subtitle: "Product design systems, prototyping & content platforms",
    match: ["Figma", "WordPress"],
  },
];

const Tech = () => {
  const [layout, setLayout] = useState("matrix");

  const groups = categories.map((cat) => ({
    ...cat,
    items: technologies.filter((t) => cat.match.includes(t.name)),
  }));

  return (
    <>
      <Helmet>
        <title>Daniel Alvarez — Tech Stack</title>
        <meta
          name="description"
          content="Technologies Daniel Alvarez uses across web, mobile, and backend engineering."
        />
      </Helmet>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h2 className={styles.sectionHeadText}>Tech Stack</h2>
          <p className={`${styles.sectionSubText} mt-2`}>
            Tools I use daily in production.
          </p>
        </div>

        <div
          role="group"
          aria-label="Tech stack layout"
          className="flex items-center gap-1 bg-surface p-1 rounded-full border border-white/[0.08] w-fit"
        >
          <button
            type="button"
            onClick={() => setLayout("matrix")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
              layout === "matrix"
                ? "bg-gengar text-white shadow-sm"
                : "text-secondary hover:text-white-100"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Matrix
          </button>
          <button
            type="button"
            onClick={() => setLayout("list")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
              layout === "list"
                ? "bg-gengar text-white shadow-sm"
                : "text-secondary hover:text-white-100"
            }`}
          >
            <List className="w-3.5 h-3.5" />
            List
          </button>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5">
        {groups.map((group) => (
          <div
            key={group.title}
            className="bg-surface rounded-2xl p-6 border border-white/[0.07] flex flex-col"
          >
            <div className="pb-4 border-b border-white/[0.07]">
              <h3 className="text-white-100 font-semibold text-[17px] tracking-tight">
                {group.title}
              </h3>
              <p className="text-secondary text-[13px] mt-1">
                {group.subtitle}
              </p>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {layout === "matrix" ? (
                <motion.div
                  key="matrix"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14, ease: "easeOut" }}
                  className="mt-5 flex flex-wrap gap-2.5"
                >
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-primary/80 border border-white/[0.07] hover:border-gengar-soft/40 transition-colors"
                    >
                      <div className="w-6 h-6 rounded-md bg-white/[0.04] p-1 flex items-center justify-center shrink-0">
                        <img
                          src={tech.icon}
                          alt={tech.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-white-100 text-[13.5px] font-medium">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.ul
                  key="list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14, ease: "easeOut" }}
                  className="mt-5 flex flex-col gap-3"
                >
                  {group.items.map((tech) => (
                    <li
                      key={tech.name}
                      className="flex items-center gap-2.5 py-0.5"
                    >
                      <div className="w-6 h-6 rounded-md bg-white/[0.04] p-1 flex items-center justify-center shrink-0">
                        <img
                          src={tech.icon}
                          alt={tech.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-white-100 text-[13.5px] font-medium">
                        {tech.name}
                      </span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech", "bg-primary");
