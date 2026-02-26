import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-luxury-white overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Contact />
      </main>

      <footer className="bg-luxury-black text-luxury-beige py-20 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold tracking-widest uppercase">Meraj<span className="text-luxury-gold">.</span></h2>
            <p className="font-light text-luxury-beige/60 text-sm leading-relaxed max-w-sm">
              We specialize in creating sophisticated interiors that balance luxury with a minimal aesthetic, transforming your vision into reality.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif uppercase tracking-widest text-sm text-luxury-white">Quick Links</h4>
            <ul className="space-y-4 text-xs uppercase tracking-widest text-luxury-beige/50">
              <li><a href="#about" className="hover:text-luxury-gold transition-colors">Our Studio</a></li>
              <li><a href="#services" className="hover:text-luxury-gold transition-colors">Refined Services</a></li>
              <li><a href="#portfolio" className="hover:text-luxury-gold transition-colors">Selected Works</a></li>
              <li><a href="#contact" className="hover:text-luxury-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif uppercase tracking-widest text-sm text-luxury-white">Newsletter</h4>
            <p className="text-xs text-luxury-beige/50 font-light">Join our list for design inspiration and updates.</p>
            <div className="flex border-b border-luxury-beige/20 pb-2">
              <input type="email" placeholder="Email Address" className="bg-transparent border-none focus:outline-none text-xs w-full font-serif italic" />
              <button className="text-luxury-gold uppercase text-[10px] tracking-widest ml-4">Join</button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-luxury-beige/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-luxury-beige/30">
            © {new Date().getFullYear()} Meraj Interior Design Studio.
          </p>
          <div className="flex space-x-8 text-luxury-beige/30 uppercase text-[10px] tracking-widest">
            <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Use</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
