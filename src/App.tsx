import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Principles } from './components/Principles';
import { SelectedWorks } from './components/SelectedWorks';
import { Services } from './components/Services';
import { VisualStrip } from './components/VisualStrip';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const handleSelectServiceFromAccordion = (serviceValue: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceValue) ? prev : [...prev, serviceValue]
    );
  };

  const handleToggleService = (serviceValue: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceValue)
        ? prev.filter((item) => item !== serviceValue)
        : [...prev, serviceValue]
    );
  };

  const handleClearServices = () => {
    setSelectedServices([]);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <VisualStrip />
        <About />
        <Services onSelectService={handleSelectServiceFromAccordion} />
        <Principles />
        <SelectedWorks />
        <Contact
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onClearServices={handleClearServices}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
