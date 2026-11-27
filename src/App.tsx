import React from "react";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookingWidget from "./components/BookingWidget";
import About from "./components/About";
import WhyUs from "./components/WhyUs";
import Services from "./components/Services";
import Technology from "./components/Technology";
import USP from "./components/USP";
import Fleet from "./components/Fleet";
import FleetGallery from "./components/FleetGallery";
import Locations from "./components/Locations";
import Industries from "./components/Industries";
import Safety from "./components/Safety";
import Certifications from "./components/Certifications";
import Clients from "./components/Clients";
import Testimonials from "./components/Testimonials";
import CSR from "./components/CSR";
import Careers from "./components/Careers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloating from "./components/WhatsAppFloating";

export function App() {
  return (
    <div className="min-h-screen flex flex-col w-full bg-background text-foreground relative selection:bg-secondary selection:text-primary">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BookingWidget />
        <About />
        <WhyUs />
        <Services />
        <Technology />
        <USP />
        <Fleet />
        <FleetGallery />
        <Locations />
        <Industries />
        <Safety />
        <Certifications />
        <Clients />
        <Testimonials />
        <CSR />
        <Careers />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}

export default App;
