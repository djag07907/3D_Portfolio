import { ArrowDownRight, ArrowRight } from "lucide-react";
import { styles } from "@/style";
import DownloadCVButton from "@/components/CV";
import { useLanguage } from "@/context/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative w-full bg-primary text-white-100 pt-36 pb-24 sm:pt-44 sm:pb-32 overflow-hidden">
      {/* Subtle Gengar plum-violet atmospheric depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[680px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.18)_0%,rgba(14,12,22,0)_68%)]"
      />

      <div className={`${styles.paddingX} max-w-6xl mx-auto relative z-10`}>
        <div className="max-w-3xl">
          <h1 className={styles.heroHeadText}>Daniel Alvarez</h1>
          <p className="mt-3 text-[20px] sm:text-[24px] font-medium text-gengar-soft tracking-tight">
            {t("hero.role")}
          </p>

          <p className={`${styles.heroSubText} mt-6 max-w-2xl`}>
            {t("hero.subtitle")}
          </p>

          <p className="mt-6 text-[14px] text-secondary/85 italic border-l-2 border-gengar-bright/70 pl-3.5">
            &ldquo;{t("hero.quote")}&rdquo;
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gengar hover:bg-gengar-bright text-white text-[14px] font-medium transition-colors shadow-lg shadow-gengar/25"
            >
              {t("hero.getInTouch")}
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-surface hover:bg-surface-elevated border border-white/[0.08] text-white-100 text-[14px] font-medium transition-colors"
            >
              {t("hero.selectedWork")}
              <ArrowDownRight className="w-4 h-4 text-gengar-soft" />
            </a>

            <DownloadCVButton />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
