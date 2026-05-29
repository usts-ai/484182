import { motion } from "framer-motion";
import { processSteps } from "../data/mockData";

const ProcessSection = () => {
  return (
    <section id="processus" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-20"
        >
          <span className="text-[#2E7D32] font-semibold text-sm uppercase tracking-widest">
            Notre méthode
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-3 mb-4">
            Un accompagnement en 4 étapes
          </h2>
          <p className="text-[#333333]/70 max-w-2xl mx-auto text-base md:text-lg">
            De la première consultation au suivi patrimonial, chaque étape est
            pensée pour vous offrir clarté et sérénité.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#2E7D32]/30 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="relative group"
              >
                <div className="bg-[#F5F7FA] rounded-2xl p-6 md:p-8 h-full border border-transparent hover:border-[#2E7D32]/20 hover:shadow-xl hover:shadow-[#002D62]/5 transition-all">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#002D62] to-[#003d82] flex items-center justify-center mb-5 shadow-lg"
                  >
                    <span className="text-white font-bold text-xl">{step.step}</span>
                  </motion.div>
                  <h3 className="text-lg font-bold text-[#002D62] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#333333]/70 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
