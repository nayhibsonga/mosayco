'use client';

import { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
}

const PROJECT_TYPES = [
  'Comercial',
  'Video Corporativo',
  'Producto',
  'Documental',
  'Evento',
  'Otro'
];

const BUDGET_RANGES = [
  'Menos de $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000 - $50,000',
  'Más de $50,000'
];

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          projectType: '',
          budget: '',
          message: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-screen py-32 bg-black overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071)',
          }}
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/90"></div>
        
        {/* Film strip pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="h-full w-full" style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 35px,
              #FFD600 35px,
              #FFD600 40px,
              transparent 40px,
              transparent 75px
            ), repeating-linear-gradient(
              90deg,
              transparent,
              transparent 35px,
              #FFD600 35px,
              #FFD600 40px,
              transparent 40px,
              transparent 75px
            )`
          }}></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
            HABLEMOS DE TU
          </h1>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#FFD600] mb-8 tracking-tight">
            PRÓXIMO PROYECTO
          </h2>
          <p className="text-white/60 text-lg md:text-xl font-light max-w-3xl mx-auto">
            Cuéntanos tu idea y la haremos realidad
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Info - Left Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Location */}
            <div className="group">
              <div className="flex items-start gap-4 p-6 bg-white/5 border border-white/10 hover:border-[#FFD600] transition-colors duration-300">
                <div className="w-12 h-12 bg-[#FFD600] flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Ubicación</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Santo Domingo,<br />República Dominicana
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="group">
              <div className="flex items-start gap-4 p-6 bg-white/5 border border-white/10 hover:border-[#FFD600] transition-colors duration-300">
                <div className="w-12 h-12 bg-[#FFD600] flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Email</h3>
                  <a href="mailto:info@mosayco.com" className="text-white/60 text-sm hover:text-[#FFD600] transition-colors">
                    info@mosayco.com
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="group">
              <div className="flex items-start gap-4 p-6 bg-white/5 border border-white/10 hover:border-[#FFD600] transition-colors duration-300">
                <div className="w-12 h-12 bg-[#FFD600] flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Teléfono</h3>
                  <a href="tel:+18091234567" className="text-white/60 text-sm hover:text-[#FFD600] transition-colors">
                    +1 (809) 123-4567
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-6">
              <div className="h-px w-full bg-white/10 mb-6"></div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Síguenos</h3>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#FFD600] border border-white/10 hover:border-[#FFD600] flex items-center justify-center transition-colors duration-300 group">
                  <svg className="w-4 h-4 text-white group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#FFD600] border border-white/10 hover:border-[#FFD600] flex items-center justify-center transition-colors duration-300 group">
                  <svg className="w-4 h-4 text-white group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#FFD600] border border-white/10 hover:border-[#FFD600] flex items-center justify-center transition-colors duration-300 group">
                  <svg className="w-4 h-4 text-white group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Form - Right Side */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-[#FFD600] text-white placeholder-white/40 outline-none transition-colors duration-300"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-[#FFD600] text-white placeholder-white/40 outline-none transition-colors duration-300"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              {/* Phone & Company */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-[#FFD600] text-white placeholder-white/40 outline-none transition-colors duration-300"
                    placeholder="+1 (809) 123-4567"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                    Empresa
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-[#FFD600] text-white placeholder-white/40 outline-none transition-colors duration-300"
                    placeholder="Nombre de tu empresa"
                  />
                </div>
              </div>

              {/* Project Type & Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="projectType" className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                    Tipo de Proyecto *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-[#FFD600] text-white outline-none transition-colors duration-300 appearance-none cursor-pointer"
                  >
                    <option value="" disabled className="bg-black">Selecciona una opción</option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-black">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                    Presupuesto
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-[#FFD600] text-white outline-none transition-colors duration-300 appearance-none cursor-pointer"
                  >
                    <option value="" disabled className="bg-black">Selecciona un rango</option>
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range} className="bg-black">
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                  Cuéntanos tu proyecto *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-[#FFD600] text-white placeholder-white/40 outline-none transition-colors duration-300 resize-none"
                  placeholder="Describe tu proyecto, objetivos y cualquier detalle importante..."
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full md:w-auto px-16 py-6 font-bold text-sm uppercase tracking-wider transition-all duration-300 ${
                    isSubmitting
                      ? 'bg-white/20 text-white/50 cursor-not-allowed'
                      : 'bg-[#FFD600] text-black hover:bg-white'
                  }`}
                >
                  {isSubmitting ? 'ENVIANDO...' : 'ENVIAR MENSAJE'}
                </button>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="p-6 bg-[#FFD600]/10 border-2 border-[#FFD600] text-[#FFD600] font-semibold">
                  ✓ ¡Mensaje enviado con éxito! Te contactaremos pronto.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-6 bg-red-500/10 border-2 border-red-500 text-red-400 font-semibold">
                  ✕ Error al enviar el mensaje. Por favor intenta de nuevo.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
