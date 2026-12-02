import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProofAndAreasSection } from './components/ProofAndAreasSection';
import { PureWaterSection } from './components/PureWaterSection';
import { ServicesSection } from './components/ServicesSection';
import { SERVICE_AREAS, ServiceId } from './data/businessData';

export default function App() {
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>([
    'residential-windows',
  ]);
  const [selectedArea, setSelectedArea] = useState<string>(SERVICE_AREAS[0].name);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (serviceId: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
    scrollToSection('book-estimate');
  };

  const handleToggleService = (serviceId: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleSelectAreaForBooking = (areaName: string) => {
    setSelectedArea(areaName);
    scrollToSection('book-estimate');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onBookClick={() => scrollToSection('book-estimate')} />

      <main>
        <Hero
          onBookClick={() => scrollToSection('book-estimate')}
          onExploreServices={() => scrollToSection('services')}
        />

        <ServicesSection
          onSelectServiceForBooking={handleSelectServiceForBooking}
        />

        <PureWaterSection
          onBookClick={() => scrollToSection('book-estimate')}
        />

        <ProofAndAreasSection
          onSelectAreaForBooking={handleSelectAreaForBooking}
        />

        <BookingSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          selectedArea={selectedArea}
          onChangeArea={setSelectedArea}
        />
      </main>

      <Footer />
    </div>
  );
}
