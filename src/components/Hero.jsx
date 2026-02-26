import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image / Placeholder */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-luxury-black/30 z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000"
                    alt="Luxury Interior"
                    className="w-full h-full object-cover scale-105 active:scale-100 transition-transform duration-10000 ease-linear"
                    style={{ animation: 'ken-burns 20s infinite alternate' }}
                />
            </div>

            <div className="relative z-20 text-center px-6 max-w-4xl">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="inline-block text-luxury-gold font-serif italic text-lg md:text-xl mb-4 tracking-wide"
                >
                    Bespoke Design Studio
                </motion.span>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="text-4xl md:text-8xl font-serif text-luxury-white mb-6 leading-tight px-2"
                >
                    Transforming Spaces <br />
                    Into <span className="italic">Experiences</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-luxury-white/80 text-sm md:text-base max-w-lg mx-auto mb-10 font-sans tracking-widest uppercase font-light"
                >
                    Luxury Minimalists based in the heart of modern architecture
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                >
                    <a
                        href="#portfolio"
                        className="px-10 py-4 bg-luxury-gold text-luxury-black font-serif uppercase text-xs tracking-[0.2em] hover:bg-luxury-gold-light transition-all duration-300"
                    >
                        View Portfolio
                    </a>
                    <a
                        href="#contact"
                        className="px-10 py-4 border border-luxury-white text-luxury-white font-serif uppercase text-xs tracking-[0.2em] hover:bg-luxury-white hover:text-luxury-black transition-all duration-300"
                    >
                        Contact Me
                    </a>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-luxury-white/40 uppercase text-[8px] tracking-[0.4em]">Scroll</span>
                <div className="w-[1px] h-12 bg-luxury-white/20 relative overflow-hidden">
                    <motion.div
                        animate={{ y: [0, 48, 48] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-0 w-full h-full bg-luxury-gold origin-top"
                    ></motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
