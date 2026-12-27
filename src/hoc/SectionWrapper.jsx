import { motion } from "framer-motion";
import { styles } from "../style";

const SectionWrapper = (Component, idName, bgClass = "bg-primary") =>
  function HOC() {
    return (
      <section
        className={`${bgClass} border-t border-white/[0.06] relative z-0`}
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.06 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className={`${styles.padding} max-w-6xl mx-auto`}
        >
          <span className="hash-span" id={idName}>
            &nbsp;
          </span>
          <Component />
        </motion.div>
      </section>
    );
  };

export default SectionWrapper;
