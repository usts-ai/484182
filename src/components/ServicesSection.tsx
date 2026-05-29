import { motion } from "framer-motion";
import { services } from "../data/mockData";

const ServicesSection = () => {
  return (
    <section id="expertises" className="py-20 md:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-20"
        >
          <span className="text-[#2E7D32] font-semibold text-sm uppercase tracking-widest">
            Nos expertises
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-3 mb-4">
            Des solutions patrimoniales sur mesure
          </h2>
          <p className="text-[#333333]/70 max-w-2xl mx-auto text-base md:text-lg">
            Un accompagnement complet pour sécuriser votre avenir financier et
            optimiser chaque aspect de votre patrimoine.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-[#002D62]/5 hover:shadow-xl hover:shadow-[#002D62]/10 transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-[#2E7D32] text-white text-xs font-semibold rounded-full">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#002D62] mb-2 group-hover:text-[#2E7D32] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#333333]/70 text-sm leading-relaxed">
                  {service.description}
                </p>
                <motion.span
                  className="inline-flex items-center gap-1 mt-4 text-[#2E7D32] text-sm font-semibold"
                  whileHover={{ x: 4 }}
                >
                  En savoir plus
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
