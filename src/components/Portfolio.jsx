import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabaseClient';
import ProjectCard from './ProjectCard';

const Portfolio = () => {
    const [projects, setProjects] = useState([]);
    const [filteredProjects, setFilteredProjects] = useState([]);
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedImage, setSelectedImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [visibleCount, setVisibleCount] = useState(6);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const { data, error } = await supabase
                    .from('projects')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (error) throw error;
                setProjects(data || []);
            } catch (err) {
                console.error('Error fetching projects:', err.message);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    useEffect(() => {
        let filtered = projects;
        if (activeFilter !== 'All') {
            filtered = projects.filter(p => p.category === activeFilter);
        }
        setFilteredProjects(filtered);
    }, [activeFilter, projects]);

    const handleDiscoverMore = () => {
        setVisibleCount(prev => prev + 3);
    };

    return (
        <section id="portfolio" className="py-24 md:py-32 px-6 md:px-20 bg-luxury-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div>
                        <span className="text-luxury-gold font-serif italic text-xl mb-4 block">Selected Works</span>
                        <h2 className="text-4xl md:text-6xl font-serif text-luxury-black">Our Portfolio</h2>
                    </div>
                    <div className="flex space-x-6 md:space-x-10 font-serif uppercase text-xs md:text-sm tracking-[0.15em] text-luxury-black/40 overflow-x-auto pb-2 no-scrollbar whitespace-nowrap">
                        <button
                            onClick={() => setActiveFilter('All')}
                            className={`transition-all whitespace-nowrap ${activeFilter === 'All' ? 'text-luxury-black border-b border-luxury-gold pb-1' : 'hover:text-luxury-black'}`}
                        >
                            All Projects
                        </button>
                        <button
                            onClick={() => setActiveFilter('Residential')}
                            className={`transition-all whitespace-nowrap ${activeFilter === 'Residential' ? 'text-luxury-black border-b border-luxury-gold pb-1' : 'hover:text-luxury-black'}`}
                        >
                            Residential
                        </button>
                        <button
                            onClick={() => setActiveFilter('Commercial')}
                            className={`transition-all whitespace-nowrap ${activeFilter === 'Commercial' ? 'text-luxury-black border-b border-luxury-gold pb-1' : 'hover:text-luxury-black'}`}
                        >
                            Commercial
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-10 h-10 border-2 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : error ? (
                    <div className="text-center py-20 bg-luxury-beige/20 border border-luxury-gold/20">
                        <p className="text-luxury-gold font-serif italic mb-4">Database Connection Required</p>
                        <p className="text-sm uppercase tracking-widest text-luxury-black/60">
                            Please ensure the 'projects' table exists in your Supabase project.
                        </p>
                    </div>
                ) : filteredProjects.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-luxury-black/40 font-serif italic">No projects found in this category.</p>
                    </div>
                ) : (
                    <div className="flex gap-x-10 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar cursor-grab active:cursor-grabbing">
                        {filteredProjects.slice(0, visibleCount).map((project) => (
                            <div
                                key={project.id}
                                className="flex-none w-[85vw] md:w-[45vw] lg:w-[30vw] snap-center"
                                onClick={() => setSelectedImage(project.image)}
                            >
                                <ProjectCard project={project} />
                            </div>
                        ))}
                    </div>
                )}

                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedImage(null)}
                            className="fixed inset-0 z-[100] bg-luxury-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
                        >
                            <motion.img
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                src={selectedImage}
                                alt="Project Full View"
                                className="max-w-full max-h-full object-contain shadow-2xl"
                            />
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-8 right-8 text-luxury-white/60 hover:text-luxury-gold transition-colors p-2"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {filteredProjects.length > visibleCount && (
                    <div className="mt-12 text-center">
                        <button
                            onClick={handleDiscoverMore}
                            className="px-14 py-6 border border-luxury-black text-luxury-black font-serif uppercase text-sm tracking-[0.2em] hover:bg-luxury-black hover:text-luxury-white transition-all duration-500"
                        >
                            Discover More
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Portfolio;
