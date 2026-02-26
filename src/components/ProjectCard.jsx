import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
        >
            <div className="relative overflow-hidden mb-6 aspect-[4/5]">
                <img
                    src={project.image || "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-luxury-white/20 backdrop-blur-md flex items-center justify-center border border-luxury-white/30 transform scale-50 group-hover:scale-100 transition-transform duration-500">
                        <ArrowUpRight className="text-luxury-white w-8 h-8" />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-medium">
                        {project.category} / {project.location || 'Bespoke'}
                    </span>
                </div>
                <h3 className="text-2xl font-serif text-luxury-black group-hover:text-luxury-gold transition-colors duration-300">
                    {project.title}
                </h3>
                <p className="text-luxury-black/50 text-sm font-light leading-relaxed line-clamp-2">
                    {project.description}
                </p>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
