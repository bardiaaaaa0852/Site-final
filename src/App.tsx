import { useCallback, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import ProjectLightbox from './components/ProjectLightbox';
import DaxoPromptSection from './components/DaxoPromptSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PurchaseRequestModal from './components/PurchaseRequestModal';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from './data/studioData';

const MARQUEE_ITEMS = [
  'DAXO Studio',
  'AI Visual Production',
  '3D & CGI Advertising',
  'Motion Graphics',
  'Product Visualization',
  'Creative Poster Design',
  'DAXO Prompt',
];

function MarqueeDivider() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper overflow-hidden border-y border-white/10 bg-[#0c0c10] py-4 select-none"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap" dir="ltr">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-sm font-semibold tracking-[0.16em] text-[#d9cfc4] uppercase">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#ff5c00]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const [purchaseProduct, setPurchaseProduct] = useState('DAXO Prompt');
  const [purchaseMessage, setPurchaseMessage] = useState('');

  const openPurchaseForPrompt = useCallback(() => {
    setPurchaseProduct('DAXO Prompt');
    setPurchaseMessage('');
    setPurchaseOpen(true);
  }, []);

  const openProjectInquiry = useCallback(() => {
    setPurchaseProduct('DAXO Studio Project');
    setPurchaseMessage('');
    setPurchaseOpen(true);
  }, []);

  const handleStartSimilar = useCallback((projectTitle: string) => {
    setSelectedProject(null);
    setPurchaseProduct('DAXO Studio Project');
    setPurchaseMessage(`سلام، مایل به شروع یک پروژه مشابه «${projectTitle}» هستم.`);
    setPurchaseOpen(true);
  }, []);

  const handlePrevProject = useCallback(() => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === current.id);
      const prevIdx =
        (idx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
      return PORTFOLIO_PROJECTS[prevIdx];
    });
  }, []);

  const handleNextProject = useCallback(() => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === current.id);
      const nextIdx = (idx + 1) % PORTFOLIO_PROJECTS.length;
      return PORTFOLIO_PROJECTS[nextIdx];
    });
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-[#070708] text-[#f5efe8]">
      <Header onStartProject={openProjectInquiry} />

      <main>
        <HeroSection onStartProject={openProjectInquiry} />
        <MarqueeDivider />
        <ServicesSection />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <DaxoPromptSection onOpenPurchase={openPurchaseForPrompt} />
        <AboutSection />
        <ContactSection onStartProject={openProjectInquiry} />
      </main>

      <Footer />

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onStartSimilar={handleStartSimilar}
      />

      <PurchaseRequestModal
        open={purchaseOpen}
        defaultProduct={purchaseProduct}
        initialMessage={purchaseMessage}
        onClose={() => setPurchaseOpen(false)}
      />
    </div>
  );
}
