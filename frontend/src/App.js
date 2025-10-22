import React, { useState } from 'react';
import './App.css';
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Advantages from './components/Advantages';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);

  return (
    <div className="App">
      <Header onContactClick={() => setIsContactFormOpen(true)} />
      <Hero onContactClick={() => setIsContactFormOpen(true)} />
      <About />
      <Services />
      <WhyUs />
      <Advantages />
      <Team />
      <Testimonials />
      <Footer />
      <ContactForm 
        isOpen={isContactFormOpen} 
        onClose={() => setIsContactFormOpen(false)} 
      />
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
