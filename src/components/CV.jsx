import { Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

function DownloadCVButton() {
  const { t } = useLanguage();

  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "./cv/CV_DANIEL_ALVAREZ_2026.pdf";
    link.download = "CV_DANIEL_ALVAREZ_2026.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      type="button"
      onClick={downloadCV}
      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 hover:border-white/30 text-secondary hover:text-white-100 text-[14px] font-medium transition-colors"
    >
      <Download className="w-4 h-4" />
      {t("hero.cv")}
    </button>
  );
}

export default DownloadCVButton;
