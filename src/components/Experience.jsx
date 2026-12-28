import { Helmet } from "react-helmet-async";
import { styles } from "@/style";
import { experiences } from "@/constants";
import { SectionWrapper } from "@/hoc";
import { useLanguage } from "@/context/LanguageContext";

const Experience = () => {
  const { t, dict } = useLanguage();
  const translatedItems = dict.experience.items || [];

  return (
    <>
      <Helmet>
        <title>Daniel Alvarez — {t("experience.title")}</title>
        <meta name="description" content={t("experience.subtitle")} />
      </Helmet>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h2 className={styles.sectionHeadText}>{t("experience.title")}</h2>
          <p className={`${styles.sectionSubText} mt-2`}>
            {t("experience.subtitle")}
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-white/[0.08] border-t border-white/[0.08]">
          {experiences.map((exp, index) => {
            const tr = translatedItems[index] || exp;
            return (
              <article key={`${exp.company_name}-${index}`} className="py-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 overflow-hidden p-1.5 border border-white/10"
                      style={{ backgroundColor: exp.iconBg || "#181426" }}
                    >
                      <img
                        src={exp.icon}
                        alt={tr.company_name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-white-100 text-[16px] font-semibold">
                        {tr.title}
                      </h3>
                      <p className="text-gengar-soft text-[14px] font-medium">
                        {tr.company_name}
                      </p>
                    </div>
                  </div>

                  <span className="text-[13px] text-secondary font-mono shrink-0">
                    {tr.date}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 pl-14">
                  {tr.points.map((point, idx) => (
                    <li
                      key={`exp-${index}-pt-${idx}`}
                      className="text-[14.5px] text-secondary leading-relaxed list-disc"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work", "bg-surface-alt");
