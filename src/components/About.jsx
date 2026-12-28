import { Helmet } from "react-helmet-async";
import { styles } from "@/style";
import { SectionWrapper } from "@/hoc";
import { useLanguage } from "@/context/LanguageContext";

const About = () => {
  const { t, dict } = useLanguage();
  const disciplines = dict.about.disciplines;

  return (
    <>
      <Helmet>
        <title>Daniel Alvarez — {t("about.title")}</title>
        <meta name="description" content={t("meta.description")} />
      </Helmet>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h2 className={styles.sectionHeadText}>{t("about.title")}</h2>
        </div>

        <div className="lg:col-span-8">
          <div className="space-y-4 text-secondary text-[16px] sm:text-[17px] leading-[1.7]">
            <p>
              {t("about.p1Prefix")}
              <span className="text-white-100 font-medium">
                {t("about.p1Highlight")}
              </span>
              {t("about.p1Suffix")}
            </p>
            <p>{t("about.p2")}</p>
          </div>

          <div className="mt-10 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {disciplines.map((item) => (
              <div
                key={item.name}
                className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <span className="text-white-100 font-medium text-[15px] shrink-0">
                  {item.name}
                </span>
                <span className="text-secondary text-[14px] sm:text-right">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about", "bg-primary");
