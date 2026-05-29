import { motion } from "framer-motion";

const AppointmentSection = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#002D62] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#2E7D32] rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#2E7D32] font-semibold text-sm uppercase tracking-widest">
              Consultation gratuite
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-3 mb-6">
              Prenez rendez-vous avec votre conseiller
            </h2>
            <p className="text-[#333333]/70 text-base md:text-lg leading-relaxed mb-8">
              Bénéficiez d&apos;un premier entretien offert pour faire le point
              sur votre situation patrimoniale. Sans engagement, en toute
              confidentialité.
            </p>

            <div className="space-y-4">
              {[
                "Analyse personnalisée de votre patrimoine",
                "Recommandations adaptées à vos objectifs",
                "Réponse sous 24 heures ouvrées",
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-[#2E7D32]/10 flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-3.5 h-3.5 text-[#2E7D32]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-[#333333] text-sm md:text-base">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-10 relative rounded-2xl overflow-hidden hidden sm:block"
            >
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80"
                alt="Consultation patrimoniale"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/60 to-transparent" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-[#F5F7FA] rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl shadow-[#002D62]/5 border border-[#002D62]/5"
          >
            <h3 className="text-xl font-bold text-[#002D62] mb-6">
              Demande de rendez-vous
            </h3>
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-2">
                    Prénom
                  </label>
                  <input
                    type="text"
                    placeholder="Jean"
                    className="w-full px-4 py-3 rounded-xl border border-[#002D62]/10 bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/30 focus:border-[#2E7D32] transition-all text-[#333333]"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    placeholder="Dupont"
                    className="w-full px-4 py-3 rounded-xl border border-[#002D62]/10 bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/30 focus:border-[#2E7D32] transition-all text-[#333333]"
                    readOnly
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  placeholder="jean.dupont@email.fr"
                  className="w-full px-4 py-3 rounded-xl border border-[#002D62]/10 bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/30 focus:border-[#2E7D32] transition-all text-[#333333]"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  placeholder="06 12 34 56 78"
                  className="w-full px-4 py-3 rounded-xl border border-[#002D62]/10 bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/30 focus:border-[#2E7D32] transition-all text-[#333333]"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  Domaine d&apos;intérêt
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-[#002D62]/10 bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/30 focus:border-[#2E7D32] transition-all text-[#333333] appearance-none"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Sélectionnez un domaine
                  </option>
                  <option value="assurance-vie">Assurance-vie</option>
                  <option value="retraite">Préparation retraite</option>
                  <option value="placements">Placements</option>
                  <option value="defiscalisation">Défiscalisation</option>
                  <option value="optimisation">Optimisation patrimoniale</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-2">
                  Message (optionnel)
                </label>
                <textarea
                  rows={3}
                  placeholder="Décrivez brièvement votre situation..."
                  className="w-full px-4 py-3 rounded-xl border border-[#002D62]/10 bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/30 focus:border-[#2E7D32] transition-all text-[#333333] resize-none"
                  readOnly
                />
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, boxShadow: "0 15px 30px rgba(46,125,50,0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white font-semibold rounded-xl shadow-lg shadow-[#2E7D32]/20"
              >
                Confirmer mon rendez-vous
              </motion.button>
              <p className="text-[#333333]/50 text-xs text-center">
                Vos données sont traitées de manière confidentielle conformément
                au RGPD.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
