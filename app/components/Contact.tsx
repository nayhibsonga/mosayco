'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
    setFormData({ name: '', email: '', phone: '', company: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contacto" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left: Info */}
          <div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 text-white leading-tight">
              HABLEMOS DE TU <span className="text-[#FFD600]">PROYECTO</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg mb-16 leading-relaxed font-light">
              ¿Tienes una idea? Estamos aquí para ayudarte a hacerla realidad. 
              Contáctanos y comencemos a crear algo extraordinario juntos.
            </p>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-[#FFD600] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#FFD600]/30">
                  <span className="text-2xl">📧</span>
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-white text-sm uppercase tracking-wide">Email</h3>
                  <a
                    href="mailto:info@mosayco.com"
                    className="text-white/70 hover:text-[#FFD600] transition-colors font-light text-lg"
                  >
                    info@mosayco.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-[#FFD600] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#FFD600]/30">
                  <span className="text-2xl">📱</span>
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-white text-sm uppercase tracking-wide">Teléfono</h3>
                  <a
                    href="tel:+18091234567"
                    className="text-white/70 hover:text-[#FFD600] transition-colors font-light text-lg"
                  >
                    +1 (809) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-[#FFD600] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#FFD600]/30">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-white text-sm uppercase tracking-wide">Ubicación</h3>
                  <p className="text-white/70 font-light text-lg">
                    Santo Domingo, República Dominicana
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-16">
              <h3 className="font-bold mb-6 text-white text-sm uppercase tracking-wide">Síguenos</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-14 h-14 border-2 border-white/30 flex items-center justify-center hover:bg-[#FFD600] hover:border-[#FFD600] hover:text-black transition-all duration-300 font-bold text-sm"
                  aria-label="Instagram"
                >
                  IG
                </a>
                <a
                  href="#"
                  className="w-14 h-14 border-2 border-white/30 flex items-center justify-center hover:bg-[#FFD600] hover:border-[#FFD600] hover:text-black transition-all duration-300 font-bold text-sm"
                  aria-label="Facebook"
                >
                  FB
                </a>
                <a
                  href="#"
                  className="w-14 h-14 border-2 border-white/30 flex items-center justify-center hover:bg-[#FFD600] hover:border-[#FFD600] hover:text-black transition-all duration-300 font-bold text-sm"
                  aria-label="Vimeo"
                >
                  VI
                </a>
                <a
                  href="#"
                  className="w-14 h-14 border-2 border-white/30 flex items-center justify-center hover:bg-[#FFD600] hover:border-[#FFD600] hover:text-black transition-all duration-300 font-bold text-sm"
                  aria-label="LinkedIn"
                >
                  LI
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white/[0.02] p-8 lg:p-12 border border-white/5">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs font-bold mb-3 text-white uppercase tracking-wider">
                  Nombre *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-white/10 focus:border-[#FFD600] outline-none px-5 py-4 transition-all duration-300 text-white font-light placeholder:text-white/30"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold mb-3 text-white uppercase tracking-wider">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-white/10 focus:border-[#FFD600] outline-none px-5 py-4 transition-all duration-300 text-white font-light placeholder:text-white/30"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-bold mb-3 text-white uppercase tracking-wider">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-white/10 focus:border-[#FFD600] outline-none px-5 py-4 transition-all duration-300 text-white font-light placeholder:text-white/30"
                  placeholder="+1 (809) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-xs font-bold mb-3 text-white uppercase tracking-wider">
                  Empresa
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-white/10 focus:border-[#FFD600] outline-none px-5 py-4 transition-all duration-300 text-white font-light placeholder:text-white/30"
                  placeholder="Tu empresa"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold mb-3 text-white uppercase tracking-wider">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full bg-black/50 border border-white/10 focus:border-[#FFD600] outline-none px-5 py-4 transition-all duration-300 resize-none text-white font-light placeholder:text-white/30"
                  placeholder="Cuéntanos sobre tu proyecto..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#FFD600] text-black font-bold text-sm uppercase tracking-wider hover:bg-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-[#FFD600]/40"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
