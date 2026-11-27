import React from "react";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookingWidget from "./components/BookingWidget";
import About from "./components/About";
import Services from "./components/Services";
import Technology from "./components/Technology";
import Fleet from "./components/Fleet";
import Gallery from "./components/Gallery";
import Locations from "./components/Locations";
import Safety from "./components/Safety";
import Certifications from "./components/Certifications";
import Clients from "./components/Clients";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BookingWidget />
        <About />
        <Services />
        <Technology />
        <Fleet />
        <Gallery />
        <Locations />
        <Safety />
        <Certifications />
        <Clients />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
