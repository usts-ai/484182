import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import ServicesSection from "../components/ServicesSection";
import PerformanceSection from "../components/PerformanceSection";
import ProcessSection from "../components/ProcessSection";
import TestimonialsSection from "../components/TestimonialsSection";
import AppointmentSection from "../components/AppointmentSection";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <PerformanceSection />
        <ProcessSection />
        <TestimonialsSection />
        <AppointmentSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
