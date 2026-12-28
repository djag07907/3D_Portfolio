import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Check, Send, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { styles } from "@/style";
import { SectionWrapper } from "@/hoc";
import { useLanguage } from "@/context/LanguageContext";

const GITHUB_URL = "https://github.com/djag07907";
const LINKEDIN_URL = "https://www.linkedin.com/in/djag-dev";

const Contact = () => {
  const { t } = useLanguage();
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);

  const anyModalOpen = showSuccessModal || showErrorModal;

  useEffect(() => {
    if (!anyModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowSuccessModal(false);
        setShowErrorModal(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [anyModalOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setValidationErrors({ ...validationErrors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!form.name.trim()) errors.name = "contact.errors.nameRequired";
    if (!form.email.trim()) {
      errors.email = "contact.errors.emailRequired";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      errors.email = "contact.errors.emailInvalid";
    }
    if (!form.message.trim()) errors.message = "contact.errors.messageRequired";

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }
    setLoading(true);

    emailjs
      .send(
        "service_t2jt0hb",
        "template_oulsx7x",
        {
          from_name: form.name,
          to_name: "Daniel",
          from_email: form.email,
          to_email: "josamogax@gmail.com",
          message: form.message,
        },
        "RDHig-TwdMFXcUQev",
      )
      .then(
        () => {
          setLoading(false);
          setShowSuccessModal(true);
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          setShowErrorModal(true);
        },
      );
  };

  return (
    <>
      {showSuccessModal &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-success-title"
            onClick={() => setShowSuccessModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-surface border border-white/10 rounded-3xl p-7 max-w-sm w-full text-center text-white-100"
            >
              <div className="w-11 h-11 mx-auto mb-4 rounded-full bg-gengar/20 text-gengar-soft flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h3 id="contact-success-title" className="text-lg font-semibold">
                {t("contact.success.title")}
              </h3>
              <p className="text-secondary text-sm mt-2 mb-6">
                {t("contact.success.body")}
              </p>
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-2.5 px-5 rounded-full bg-gengar hover:bg-gengar-bright text-white text-sm font-medium"
              >
                {t("contact.success.close")}
              </button>
            </div>
          </div>,
          document.body,
        )}

      {showErrorModal &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-error-title"
            onClick={() => setShowErrorModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-surface border border-white/10 rounded-3xl p-7 max-w-sm w-full text-center text-white-100"
            >
              <div className="w-11 h-11 mx-auto mb-4 rounded-full bg-gengar-eye/20 text-gengar-eye flex items-center justify-center">
                <X className="w-5 h-5" />
              </div>
              <h3 id="contact-error-title" className="text-lg font-semibold">
                {t("contact.error.title")}
              </h3>
              <p className="text-secondary text-sm mt-2 mb-6">
                {t("contact.error.body")}
              </p>
              <button
                type="button"
                onClick={() => setShowErrorModal(false)}
                className="w-full py-2.5 px-5 rounded-full border border-white/15 text-white-100 text-sm font-medium"
              >
                {t("contact.error.close")}
              </button>
            </div>
          </div>,
          document.body,
        )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 text-white-100">
        <div className="lg:col-span-5">
          <h2 className={styles.sectionHeadText}>{t("contact.title")}</h2>
          <p className="mt-3 text-secondary text-[15px] leading-relaxed">
            {t("contact.subtitle")}
          </p>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface hover:bg-surface-elevated border border-white/10 hover:border-gengar-soft/40 text-white-100 text-[13.5px] font-medium transition-colors"
            >
              <GithubIcon className="w-4 h-4 text-gengar-soft" />
              GitHub
              <ArrowUpRight className="w-3.5 h-3.5 text-secondary" />
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface hover:bg-surface-elevated border border-white/10 hover:border-gengar-soft/40 text-white-100 text-[13.5px] font-medium transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 text-gengar-soft" />
              LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5 text-secondary" />
            </a>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="lg:col-span-7 space-y-5 bg-surface p-6 sm:p-8 rounded-3xl border border-white/[0.08]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col">
              <span className="text-white-100 text-[13px] font-medium mb-2">
                {t("contact.name")}
              </span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder={t("contact.namePlaceholder")}
                className="bg-primary border border-white/10 focus:border-gengar-soft py-3 px-4 placeholder:text-secondary/50 text-white-100 rounded-xl outline-none text-sm transition-colors"
              />
              {validationErrors.name && (
                <span className="text-gengar-eye text-xs mt-1.5">
                  {t(validationErrors.name)}
                </span>
              )}
            </label>

            <label className="flex flex-col">
              <span className="text-white-100 text-[13px] font-medium mb-2">
                {t("contact.email")}
              </span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder={t("contact.emailPlaceholder")}
                className="bg-primary border border-white/10 focus:border-gengar-soft py-3 px-4 placeholder:text-secondary/50 text-white-100 rounded-xl outline-none text-sm transition-colors"
              />
              {validationErrors.email && (
                <span className="text-gengar-eye text-xs mt-1.5">
                  {t(validationErrors.email)}
                </span>
              )}
            </label>
          </div>

          <label className="flex flex-col">
            <span className="text-white-100 text-[13px] font-medium mb-2">
              {t("contact.message")}
            </span>
            <textarea
              rows="5"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder={t("contact.messagePlaceholder")}
              className="bg-primary border border-white/10 focus:border-gengar-soft py-3 px-4 placeholder:text-secondary/50 text-white-100 rounded-xl outline-none text-sm transition-colors resize-none"
            />
            {validationErrors.message && (
              <span className="text-gengar-eye text-xs mt-1.5">
                {t(validationErrors.message)}
              </span>
            )}
          </label>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gengar hover:bg-gengar-bright disabled:opacity-60 text-white text-sm font-medium transition-colors shadow-lg shadow-gengar/25"
          >
            <Send className="w-3.5 h-3.5" />
            {loading ? t("contact.sending") : t("contact.send")}
          </button>
        </form>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact", "bg-surface-alt");
