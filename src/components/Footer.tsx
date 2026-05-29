import { motion } from "framer-motion";
import { socialLinks, navLinks } from "../data/mockData";

const Footer = () => {
  return (
    <footer className="relative bg-[#001a3a] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2E7D32] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00AEEF] rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2E7D32] to-[#00AEEF] flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="font-semibold text-lg">Patrimoine AXA</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Conseiller en gestion de patrimoine certifié AXA. Accompagnement
              personnalisé pour optimiser, protéger et transmettre votre
              patrimoine.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4 text-[#00AEEF]">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: "#2E7D32" }}
                    className="text-white/60 hover:text-white text-sm transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4 text-[#00AEEF]">Expertises</h4>
            <ul className="space-y-2 text-sm text-white/60">
              {[
                "Assurance-vie",
                "Préparation retraite",
                "Placements",
                "Défiscalisation",
                "Optimisation patrimoniale",
              ].map((item) => (
                <li key={item}>
                  <motion.span
                    whileHover={{ x: 4, color: "#ffffff" }}
                    className="inline-block cursor-default transition-colors"
                  >
                    {item}
                  </motion.span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4 text-[#00AEEF]">Contact</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>contact@patrimoine-axa.fr</li>
              <li>01 23 45 67 89</li>
              <li>Paris &amp; région Île-de-France</li>
            </ul>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-semibold hover:bg-[#2E7D32] hover:border-[#2E7D32] transition-colors"
                >
                  {social.name.charAt(0)}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © 2026 Patrimoine AXA — Conseiller en Gestion de Patrimoine. Tous
            droits réservés.
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            {["Mentions légales", "Politique de confidentialité", "CGU"].map(
              (item) => (
                <motion.a
                  key={item}
                  href="#"
                  whileHover={{ color: "#2E7D32" }}
                  className="hover:text-white transition-colors"
                >
                  {item}
                </motion.a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
