import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-24 md:py-32 px-6 md:px-20 bg-luxury-white overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="absolute -top-10 -left-10 w-40 h-40 border border-luxury-gold/20 -z-10"></div>
                    <img
                        src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000"
                        alt="Designer working"
                        className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl"
                    />
                    <div className="absolute -bottom-6 -right-6 bg-luxury-gold text-luxury-black p-8 hidden md:block">
                        <p className="text-3xl font-serif">4+</p>
                        <p className="text-[10px] uppercase tracking-widest leading-none">Years of <br /> Excellence</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <span className="text-luxury-gold font-serif italic text-xl mb-4 block">The Studio</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-luxury-black mb-8 leading-tight">
                        Crafting soul into <br /> every corner.
                    </h2>
                    <p className="text-luxury-black/70 mb-8 leading-relaxed font-light text-lg">
                        We believe that a space is more than just four walls and a ceiling. It's a sanctuary, a reflection of your personality, and a stage for your life's best moments. Our philosophy merges luxury with functionality, creating minimal yet warm environments that stand the test of time.
                    </p>

                    <div className="space-y-6 mb-10">
                        {[
                            "Personalized design consultation",
                            "Exclusive high-end finishing",
                            "Sustainable and conscious materials"
                        ].map((item, index) => (
                            <div key={index} className="flex items-center space-x-4">
                                <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold"></div>
                                <span className="text-luxury-black/80 font-serif italic">{item}</span>
                            </div>
                        ))}
                    </div>

                    <button className="text-luxury-black font-serif uppercase text-[10px] tracking-[0.3em] flex items-center group">
                        Discover Our Story
                        <span className="ml-4 w-12 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-20"></span>
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
