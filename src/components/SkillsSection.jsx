import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RxFigmaLogo } from "react-icons/rx";

// Import icons
import htmlIcon from "@/assets/icons/html.png";
import cssIcon from "@/assets/icons/css.png";
import sassIcon from "@/assets/icons/saas.png";
import jsIcon from "@/assets/icons/javascript.png";
import tsIcon from "@/assets/icons/typescript.png";
import reactIcon from "@/assets/icons/react.png";
import nextjsIcon from "@/assets/icons/nextjs.png";
import gitIcon from "@/assets/icons/git.png";
import githubIcon from "@/assets/icons/github.png";
import vscodeIcon from "@/assets/icons/vscode.png";

const skills = [
  // Frontend
  { name: "HTML5",      level: 95, category: "frontend", icon: "html" },
  { name: "CSS3",       level: 90, category: "frontend", icon: "css" },
  { name: "SASS",       level: 80, category: "frontend", icon: "sass" },
  { name: "JavaScript", level: 90, category: "frontend", icon: "javascript" },
  { name: "TypeScript", level: 80, category: "frontend", icon: "typescript" },
  { name: "React",      level: 90, category: "frontend", icon: "react" },
  { name: "Next.js",    level: 75, category: "frontend", icon: "nextjs" },

  // Design
  { name: "Figma", level: 90, category: "design", icon: "figma" },

  // Tools
  { name: "Git",      level: 90, category: "tools", icon: "git" },
  { name: "GitHub",   level: 90, category: "tools", icon: "github" },
  { name: "VS Code",  level: 95, category: "tools", icon: "vscode" },
];

const categories = [
  { id: "all",      label: "All Skills", color: "bg-gradient-to-r from-purple-500 to-pink-500" },
  { id: "frontend", label: "Frontend",   color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
  { id: "design",   label: "Design",     color: "bg-gradient-to-r from-pink-500 to-rose-500" },
  { id: "tools",    label: "Tools",      color: "bg-gradient-to-r from-orange-500 to-yellow-500" },
];

const iconImages = {
  html:       htmlIcon,
  css:        cssIcon,
  sass:       sassIcon,
  javascript: jsIcon,
  typescript: tsIcon,
  react:      reactIcon,
  nextjs:     nextjsIcon,
  git:        gitIcon,
  github:     githubIcon,
  vscode:     vscodeIcon,
  figma:      "figma", // special: render as react-icons component
};

const SkillIcon = ({ icon, size = "md" }) => {
  const dimension = size === "md" ? "w-8 h-8" : "w-6 h-6";
  const iconSrc = iconImages[icon];

  if (iconSrc === "figma") {
    return <RxFigmaLogo className={`${dimension} text-[#F24E1E]`} />;
  }

  return (
    <img
      src={iconSrc}
      alt={icon}
      className={`${dimension} object-contain`}
    />
  );
};

const SkillBar = ({ level }) => (
  <div className="w-full h-3 bg-secondary/20 rounded-full overflow-hidden">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${level}%` }}
      transition={{ duration: 1.5, delay: 0.2 }}
      className={`h-full rounded-full ${
        level > 75
          ? "bg-gradient-to-r from-green-400 to-emerald-500"
          : level > 50
          ? "bg-gradient-to-r from-yellow-400 to-amber-500"
          : "bg-gradient-to-r from-red-400 to-pink-500"
      }`}
    />
  </div>
);

const InfiniteScrollSkills = ({ skills }) => {
  const duplicatedSkills = [...skills, ...skills, ...skills];

  return (
    <div className="overflow-hidden py-8">
      {/* Row 1 — left to right */}
      <motion.div
        className="flex gap-8 mb-8"
        animate={{ x: ["0%", "-100%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {duplicatedSkills.map((skill, index) => (
          <div
            key={`${skill.name}-${index}`}
            className="flex-shrink-0 flex flex-col items-center gap-2"
          >
            <div className="w-16 h-16 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <SkillIcon icon={skill.icon} size="md" />
            </div>
            <span className="text-sm font-medium text-center">{skill.name}</span>
          </div>
        ))}
      </motion.div>

      {/* Row 2 — right to left */}
      <motion.div
        className="flex gap-8"
        animate={{ x: ["-100%", "0%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {[...duplicatedSkills].reverse().map((skill, index) => (
          <div
            key={`${skill.name}-reverse-${index}`}
            className="flex-shrink-0 flex flex-col items-center gap-2"
          >
            <div className="w-16 h-16 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <SkillIcon icon={skill.icon} size="md" />
            </div>
            <span className="text-sm font-medium text-center">{skill.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section
      id="skills"
      className="py-28 px-4 bg-gradient-to-br from-background via-secondary/5 to-background"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80">
            My Skills
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Tools and technologies I use to design and build digital experiences
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2.5 rounded-full font-medium border border-transparent hover:shadow-lg ${
                activeCategory === category.id
                  ? `${category.color} text-white shadow-md`
                  : "bg-secondary/50 text-foreground hover:bg-secondary/70"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        {/* Skills Display */}
        {activeCategory === "all" ? (
          <InfiniteScrollSkills skills={skills} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-card p-6 rounded-2xl border border-border/30 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-lg group"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-12 h-12 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center">
                      <SkillIcon icon={skill.icon} size="sm" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                          {skill.name}
                        </h3>
                        <span
                          className={`text-sm font-medium px-2 py-1 rounded-full ${
                            skill.level > 75
                              ? "bg-emerald-500/10 text-emerald-500"
                              : skill.level > 50
                              ? "bg-amber-500/10 text-amber-500"
                              : "bg-pink-500/10 text-pink-500"
                          }`}
                        >
                          {skill.level}%
                        </span>
                      </div>
                      <SkillBar level={skill.level} />
                      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                        <span>Basic</span>
                        <span>Advanced</span>
                        <span>Expert</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};