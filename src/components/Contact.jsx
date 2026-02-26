import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Instagram, MessageCircle, ArrowRight, Loader2, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        subject: 'Residential Inquiry',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success' | 'error'

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        try {
            const { error } = await supabase
                .from('messages')
                .insert([formData]);

            if (error) throw error;

            // Send email notification via EmailJS
            const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
            const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
            const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

            console.log('Attempting to send email via EmailJS...', { serviceId, templateId });

            if (serviceId && templateId && publicKey) {
                try {
                    const response = await emailjs.send(
                        serviceId,
                        templateId,
                        {
                            from_name: formData.full_name,
                            from_email: formData.email,
                            subject: formData.subject,
                            message: formData.message,
                            to_name: 'Arif Ansari' // Dashboard owner name
                        },
                        publicKey
                    );
                    console.log('EmailJS Success:', response.status, response.text);
                } catch (emailError) {
                    console.error('Email notification failed:', emailError);
                    // We don't throw here to ensure the UI still shows success for the database save
                }
            } else {
                console.warn('EmailJS keys missing or incomplete in .env');
            }

            setStatus('success');
            setFormData({ full_name: '', email: '', subject: 'Residential Inquiry', message: '' });
        } catch (err) {
            console.error('Error sending message:', err.message);
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-24 md:py-32 px-6 md:px-20 bg-luxury-black text-luxury-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-luxury-gold font-serif italic text-xl mb-4 block">Get In Touch</span>
                        <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-tight">
                            Let's create <br /> something <span className="italic">extraordinary</span>.
                        </h2>

                        <div className="space-y-8 mb-16">
                            <a href="tel:+917752873533" className="flex items-center space-x-6 group">
                                <div className="w-12 h-12 rounded-full border border-luxury-white/20 flex items-center justify-center group-hover:bg-luxury-gold group-hover:border-luxury-gold transition-all duration-300">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-luxury-white/40 mb-1">Call Us</p>
                                    <p className="font-serif text-lg tracking-wider">+91 7752873533</p>
                                </div>
                            </a>

                            <a href="mailto:merajinteriorsstudio@gmail.com" className="flex items-center space-x-6 group">
                                <div className="w-12 h-12 rounded-full border border-luxury-white/20 flex items-center justify-center group-hover:bg-luxury-gold group-hover:border-luxury-gold transition-all duration-300">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-luxury-white/40 mb-1">Email Us</p>
                                    <p className="font-serif text-lg tracking-wider">merajinteriorsstudio@gmail.com</p>
                                </div>
                            </a>

                            <a href="https://www.instagram.com/merajinteriorsstudio?igsh=MWhzbG4ydDdqbXl6cA==" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-6 group">
                                <div className="w-12 h-12 rounded-full border border-luxury-white/20 flex items-center justify-center group-hover:bg-luxury-gold group-hover:border-luxury-gold transition-all duration-300">
                                    <Instagram className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-luxury-white/40 mb-1">Follow Us</p>
                                    <p className="font-serif text-lg tracking-wider">@merajinteriorsstudio</p>
                                </div>
                            </a>
                        </div>

                        <a
                            href="https://wa.me/917752873533"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-4 bg-luxury-gold text-luxury-black px-10 py-5 rounded-none font-serif uppercase text-xs tracking-[0.2em] hover:bg-luxury-gold-light transition-all duration-300"
                        >
                            <MessageCircle className="w-5 h-5" />
                            <span>WhatsApp Us</span>
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="bg-white/5 p-8 md:p-14 backdrop-blur-sm border border-white/10"
                    >
                        {status === 'success' ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                                <CheckCircle className="w-16 h-16 text-luxury-gold" />
                                <h3 className="text-3xl font-serif">Message Sent!</h3>
                                <p className="text-luxury-white/60 font-light max-w-xs">Thank you for reaching out. We will get back to you shortly.</p>
                                <button
                                    onClick={() => setStatus(null)}
                                    className="text-luxury-gold uppercase text-[10px] tracking-widest border-b border-luxury-gold pb-1"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-luxury-white/60">Full Name</label>
                                        <input
                                            required
                                            type="text"
                                            name="full_name"
                                            placeholder="John Doe"
                                            value={formData.full_name}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-luxury-gold transition-colors font-serif tracking-wide"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-luxury-white/60">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            name="email"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-luxury-gold transition-colors font-serif tracking-wide"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-luxury-white/60">Subject</label>
                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-luxury-gold transition-colors font-serif tracking-wide appearance-none cursor-pointer"
                                    >
                                        <option className="bg-luxury-black" value="Residential Inquiry">Residential Inquiry</option>
                                        <option className="bg-luxury-black" value="Commercial Inquiry">Commercial Inquiry</option>
                                        <option className="bg-luxury-black" value="Custom Furniture">Custom Furniture</option>
                                        <option className="bg-luxury-black" value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-luxury-white/60">Message</label>
                                    <textarea
                                        required
                                        name="message"
                                        rows="4"
                                        placeholder="Tell us about your project..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-luxury-gold transition-colors font-serif tracking-wide resize-none"
                                    ></textarea>
                                </div>

                                {status === 'error' && (
                                    <p className="text-red-400 text-xs italic font-serif">Something went wrong. Please try again.</p>
                                )}

                                <button
                                    disabled={loading}
                                    type="submit"
                                    className="w-full py-5 border border-luxury-gold text-luxury-gold flex items-center justify-center space-x-4 hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300 uppercase text-[10px] tracking-[0.3em] font-serif disabled:opacity-50"
                                >
                                    {loading ? (
                                        <Loader2 className="w-5 h-5 animate-spin text-luxury-gold" />
                                    ) : (
                                        <>
                                            <span>Send Message</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
