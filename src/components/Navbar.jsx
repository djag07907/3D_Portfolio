import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";
import { styles } from "@/style";
import { me } from "@/assets";

const links = [
  { id: "projects", title: "Work" },
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "tech", title: "Stack" },
  { id: "contact", title: "Contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 120) {
        setActive("");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!toggle) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setToggle(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  useEffect(() => {
    const ratios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        });

        if (window.scrollY < 120) return;

        let bestId = "";
        let bestRatio = 0;
        for (const [id, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          const matched = links.find((l) => l.id === bestId);
          if (matched) setActive(matched.title);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    const observed = [];
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observed.push(el);
      }
    });

    const retryTimer = setTimeout(() => {
      links.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && !observed.includes(el)) {
          observer.observe(el);
          observed.push(el);
        }
      });
    }, 800);

    return () => {
      clearTimeout(retryTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header
        className={`${styles.paddingX} fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled || toggle
            ? "bg-primary/85 backdrop-blur-xl border-b border-white/[0.08]"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3"
            onClick={() => {
              setActive("");
              setToggle(false);
              window.scrollTo(0, 0);
            }}
          >
            <img
              src={me}
              alt="Daniel Alvarez"
              className="w-7 h-7 object-cover rounded-full ring-1 ring-white/20"
            />
            <span className="text-white-100 text-[15px] font-medium tracking-tight">
              Daniel Alvarez
            </span>
          </Link>

          <ul className="hidden sm:flex items-center gap-7 list-none">
            {links.map((nav) => (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  onClick={() => setActive(nav.title)}
                  className={`text-[14px] transition-colors ${
                    active === nav.title
                      ? "text-white-100 font-medium"
                      : "text-secondary hover:text-white-100"
                  }`}
                >
                  {nav.title}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setToggle((prev) => !prev)}
            aria-label={toggle ? "Close menu" : "Open menu"}
            aria-expanded={toggle}
            className="sm:hidden w-9 h-9 rounded-full bg-surface/90 border border-white/10 flex items-center justify-center text-white-100 hover:border-gengar-soft/40 transition-colors"
          >
            {toggle ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {toggle && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              onClick={() => setToggle(false)}
              className="sm:hidden fixed inset-0 z-30 bg-black/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="sm:hidden fixed top-[72px] inset-x-4 z-40 rounded-2xl bg-surface/95 backdrop-blur-2xl border border-white/[0.1] shadow-2xl p-2"
            >
              <ul className="list-none flex flex-col divide-y divide-white/[0.06]">
                {links.map((nav) => {
                  const isActive = active === nav.title;
                  return (
                    <li key={nav.id}>
                      <a
                        href={`#${nav.id}`}
                        onClick={() => {
                          setToggle(false);
                          setActive(nav.title);
                        }}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-[15px] transition-colors ${
                          isActive
                            ? "bg-gengar/15 text-white-100 font-medium"
                            : "text-secondary hover:text-white-100 hover:bg-white/[0.04]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-gengar-soft" />
                          )}
                          {nav.title}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 ${
                            isActive ? "text-gengar-soft" : "text-secondary/50"
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
