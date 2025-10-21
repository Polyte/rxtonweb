import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ParticleBackground } from './components/ParticleBackground';
import { ScrollProgress } from './components/ScrollProgress';
import { DarkModeToggle } from './components/DarkModeToggle';
import { Preloader } from './components/Preloader';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import POSSystemsPage from './pages/POSSystemsPage';
import POSSolutionsPage from './pages/POSSolutionsPage';
import SoftwarePage from './pages/SoftwarePage';
import WebDevelopmentPage from './pages/WebDevelopmentPage';
import AppDevelopmentPage from './pages/AppDevelopmentPage';
import GraphicDesignPage from './pages/GraphicDesignPage';
import NetworkingPage from './pages/NetworkingPage';
import TelecommunicationsPage from './pages/TelecommunicationsPage';
import CreditCardPage from './pages/CreditCardPage';
import MobileMoneyPage from './pages/MobileMoneyPage';
import InfrastructurePage from './pages/InfrastructurePage';
import SupportPage from './pages/SupportPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import CaseStudiesPage from './pages/CaseStudiesPage';

export default function App() {
  return (
    <Router>
      <Preloader />
      <div className="size-full min-h-screen flex flex-col relative">
        <ParticleBackground />
        <ScrollProgress />
        <DarkModeToggle />
        <Header />
        <main className="flex-1 relative z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/pos-systems" element={<POSSystemsPage />} />
            <Route path="/services/pos-solutions" element={<POSSolutionsPage />} />
            <Route path="/services/software" element={<SoftwarePage />} />
            <Route path="/services/web-development" element={<WebDevelopmentPage />} />
            <Route path="/services/app-development" element={<AppDevelopmentPage />} />
            <Route path="/services/graphic-design" element={<GraphicDesignPage />} />
            <Route path="/services/networking" element={<NetworkingPage />} />
            <Route path="/services/telecommunications" element={<TelecommunicationsPage />} />
            <Route path="/services/credit-card" element={<CreditCardPage />} />
            <Route path="/services/mobile-money" element={<MobileMoneyPage />} />
            <Route path="/services/infrastructure" element={<InfrastructurePage />} />
            <Route path="/services/support" element={<SupportPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}
