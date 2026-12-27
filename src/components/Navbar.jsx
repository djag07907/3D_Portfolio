import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { styles } from "../style";
import { me } from "../assets";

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

    // Re-check once lazy sections mount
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
    <header
      className={`${styles.paddingX} fixed top-0 inset-x-0 z-30 transition-all duration-200 ${
        scrolled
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
          onClick={() => setToggle(!toggle)}
          aria-label="Toggle menu"
          className="sm:hidden p-1.5 text-white-100"
        >
          {toggle ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {toggle && (
        <div className="sm:hidden pb-5 pt-2 border-t border-white/[0.08] bg-primary/95 backdrop-blur-xl">
          <ul className="list-none flex flex-col gap-3">
            {links.map((nav) => (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  onClick={() => {
                    setToggle(false);
                    setActive(nav.title);
                  }}
                  className={`block py-1 text-[15px] ${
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
        </div>
      )}
    </header>
  );
};

export default Navbar;
