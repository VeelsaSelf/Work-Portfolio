import {
  ArrowUp,
  Linkedin,
  Instagram,
  Github,
  Mail,
  Phone,
} from "lucide-react";
import { motion } from "framer-motion";

const BehanceIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width="18"
    height="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9.11 11.3c.28-.3.43-.7.43-1.21 0-.52-.15-.93-.45-1.24-.3-.31-.77-.47-1.4-.47H4.5v3.44h3.19c.6 0 1.07-.17 1.42-.52zM9.4 14c-.34-.35-.83-.53-1.49-.53H4.5v3.77h3.41c.65 0 1.15-.19 1.5-.55.35-.37.53-.84.53-1.41 0-.6-.18-1.07-.54-1.28zM15.92 11.3c-.35-.32-.81-.48-1.38-.48-.59 0-1.07.17-1.42.5-.36.33-.57.79-.63 1.37h3.99c-.06-.59-.22-1.07-.56-1.39zM20 2H4C2.9 2 2 2.9 2 4v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5.53 5.3h4.06v1.06h-4.06V7.3zm-2.2 8.55c-.2.44-.48.81-.84 1.11-.36.3-.79.52-1.28.66-.49.14-1.02.21-1.59.21H2.5V6.5H8.6c.69 0 1.29.09 1.8.27.51.18.93.43 1.27.74.33.31.58.68.74 1.1.16.42.24.88.24 1.36 0 .64-.14 1.18-.43 1.62-.29.44-.71.8-1.28 1.07.74.21 1.3.6 1.68 1.15.38.55.57 1.22.57 2.01 0 .64-.1 1.2-.3 1.63zm7.23-2.47h-5.97c.05.73.28 1.27.69 1.63.41.36.91.54 1.51.54.46 0 .86-.12 1.19-.35.33-.23.55-.49.65-.78h1.84c-.29.9-.77 1.55-1.43 1.96-.66.41-1.47.61-2.3.61-.63 0-1.2-.1-1.71-.31-.51-.21-.95-.51-1.31-.9-.36-.38-.64-.84-.84-1.37-.2-.53-.3-1.12-.3-1.75 0-.62.1-1.19.31-1.72.21-.53.51-.99.9-1.38.39-.39.84-.69 1.37-.91.53-.22 1.11-.33 1.74-.33.66 0 1.25.13 1.76.39.51.26.94.61 1.28 1.05.34.44.59.95.74 1.52.15.57.2 1.16.18 1.78z" />
  </svg>
);

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Github size={18} />,    href: "https://github.com/VeelsaSelf", label: "GitHub",    active: true },
    { icon: <Linkedin size={18} />,  href: "#",                             label: "LinkedIn",  active: false },
    { icon: <Instagram size={18} />, href: "#",                             label: "Instagram", active: false },
    { icon: <BehanceIcon />,         href: "#",                             label: "Behance",   active: false },
  ];

  const quickLinks = [
    { name: "Home",     href: "#hero" },
    { name: "About",    href: "#about" },
    { name: "Skills",   href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact",  href: "#contact" },
  ];

  const contactInfo = [
    { icon: <Mail size={16} />,  text: "example@gmail.com",  href: "mailto:example@gmail.com" },
    { icon: <Phone size={16} />, text: "+62 812 3456 789",   href: "tel:+6281234567890" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <footer className="px-6 py-12 mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="backdrop-blur-lg bg-white/70 dark:bg-gray-900/70 rounded-xl p-8 border border-white/20 dark:border-gray-700/50 shadow-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">

            {/* Branding */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Satriya Bima</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                UI/UX Designer & Frontend Developer crafting beautiful digital experiences.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.active ? social.href : undefined}
                    target={social.active ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    onClick={(e) => !social.active && e.preventDefault()}
                    className={
                      social.active
                        ? "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors duration-300"
                        : "text-gray-300 dark:text-gray-700 opacity-30 cursor-not-allowed"
                    }
                    whileHover={social.active ? { y: -2 } : {}}
                    whileTap={social.active ? { scale: 0.95 } : {}}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Navigation */}
            <motion.div variants={itemVariants} className="text-left">
              <h4 className="text-gray-900 dark:text-white font-medium mb-4 text-sm uppercase tracking-wider">
                Navigation
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li key={index} whileHover={{ x: 2 }} transition={{ type: "spring", stiffness: 300 }}>
                    <a href={link.href} className="hover:text-gray-900 dark:hover:text-white transition-colors duration-300 text-sm text-gray-600 dark:text-gray-300">
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div variants={itemVariants} className="text-left">
              <h4 className="text-gray-900 dark:text-white font-medium mb-4 text-sm uppercase tracking-wider">
                Contact
              </h4>
              <ul className="space-y-3">
                {contactInfo.map((info, index) => (
                  <motion.li key={index} className="flex items-start space-x-3 text-sm" whileHover={{ scale: 1.02 }}>
                    <span className="text-gray-600 dark:text-gray-400 mt-0.5">{info.icon}</span>
                    <a href={info.href} className="hover:text-gray-900 dark:hover:text-white transition-colors duration-300 text-gray-600 dark:text-gray-300">
                      {info.text}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={itemVariants} className="space-y-4 text-left">
              <h4 className="text-gray-900 dark:text-white font-medium text-sm uppercase tracking-wider">
                Newsletter
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Subscribe to get updates on my latest work and projects.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 dark:bg-gray-800/50 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary w-full"
                />
                <button
                  type="button"
                  className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 dark:text-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 w-full"
                >
                  Subscribe
                </button>
              </div>
            </motion.div>
          </div>

          {/* Bottom bar */}
          <motion.div
            className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700/50 flex flex-col items-center text-xs text-gray-600 dark:text-gray-400 space-y-4 sm:space-y-0 sm:flex-row sm:justify-between"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p>© {currentYear} Satriya Bima. All rights reserved.</p>
            <div className="flex items-center space-x-6">
              <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Cookies</a>
              <motion.a
                href="#hero"
                aria-label="Back to top"
                className="p-2 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowUp size={16} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};