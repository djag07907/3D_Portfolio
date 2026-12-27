import { Helmet } from "react-helmet-async";
import { styles } from "../style";
import { SectionWrapper } from "../hoc";

const disciplines = [
  {
    name: "Web Applications",
    detail:
      "React, Next.js, Angular, Node.js, and Nest.js built for speed and scale.",
  },
  {
    name: "Mobile Apps",
    detail:
      "Cross-platform iOS and Android products with Flutter and React Native.",
  },
  {
    name: "UX/UI & Product Design",
    detail:
      "Clean interfaces, Figma design systems, and thoughtful user flows.",
  },
  {
    name: "Software Consultancy",
    detail:
      "Pre-code discovery, architecture reviews, and pragmatic product scoping.",
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>Daniel Alvarez — About</title>
        <meta
          name="description"
          content="Daniel Alvarez is a Digital Partner & Full Stack Software Engineer helping businesses build & scale digital products."
        />
      </Helmet>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h2 className={styles.sectionHeadText}>About</h2>
        </div>

        <div className="lg:col-span-8">
          <div className="space-y-4 text-secondary text-[16px] sm:text-[17px] leading-[1.7]">
            <p>
              Most businesses don&apos;t need more software—they need the{" "}
              <span className="text-white-100 font-medium">right software</span>
              . That&apos;s the perspective I bring as a Digital Partner and
              Full-Stack Software Engineer. I bridge technical execution and
              business goals, helping teams design, build, and scale products
              that support real growth.
            </p>
            <p>
              With over six years of professional experience, I work with
              startups and established teams alike. The best conversations
              happen before coding starts—aligning priorities and making sure
              we&apos;re solving the right problem.
            </p>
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
