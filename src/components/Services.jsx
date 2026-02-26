import React from 'react';
import { motion } from 'framer-motion';
import { Home, Briefcase, Box, Layout, Compass, PenTool } from 'lucide-react';

const services = [
    {
        icon: <Home className="w-8 h-8 stroke-[1px]" />,
        title: "Residential Interior",
        description: "Bespoke living spaces tailored to your personal aesthetic and lifestyle needs."
    },
    {
        icon: <Briefcase className="w-8 h-8 stroke-[1px]" />,
        title: "Commercial Interior",
        description: "Strategic workplace designs that enhance productivity and reflect corporate identity."
    },
    {
        icon: <Box className="w-8 h-8 stroke-[1px]" />,
        title: "3D Visualization",
        description: "Photorealistic rendering of your space to help you visualize every detail before it's built."
    },
    {
        icon: <Layout className="w-8 h-8 stroke-[1px]" />,
        title: "Space Planning",
        description: "Maximizing the potential of your square footage through intelligent and fluid layouts."
    },
    {
        icon: <Compass className="w-8 h-8 stroke-[1px]" />,
        title: "Renovation Consulting",
        description: "Expert guidance through the complex process of transforming existing structures."
    },
    {
        icon: <PenTool className="w-8 h-8 stroke-[1px]" />,
        title: "Custom Furniture",
        description: "One-of-a-kind furniture pieces designed and crafted exclusively for your space."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 md:py-32 px-6 md:px-20 bg-luxury-beige/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-luxury-gold font-serif italic text-xl mb-4 block"
                    >
                        What We Offer
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif text-luxury-black mb-6"
                    >
                        Refined Services
                    </motion.h2>
                    <div className="w-24 h-[1px] bg-luxury-gold/30 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-12 border border-luxury-beige-dark group hover:border-luxury-gold transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
                        >
                            <div className="text-luxury-gold mb-8 transition-transform duration-500 group-hover:scale-110">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-serif text-luxury-black mb-4 uppercase tracking-wider">
                                {service.title}
                            </h3>
                            <p className="text-luxury-black/60 font-light leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
