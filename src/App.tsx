/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { 
  Heart, 
  Sparkles, 
  Baby, 
  Smile, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  ChevronLeft, 
  ChevronRight, 
  Star,
  Menu,
  X,
  Settings,
  Plus,
  Trash2,
  ExternalLink,
  Clock,
  Database,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Upload,
  Image as ImageIcon,
  Loader2,
  Camera
} from 'lucide-react';
import { getSupabase, resetSupabaseClient } from './lib/supabase';

// --- Components ---

const Navbar = ({ logo, whatsappClean }: { logo: string, whatsappClean: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md py-4 shadow-sm border-b border-brand-blue/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[#3D3D3D]">
        <div className="flex items-center gap-3">
          {/* Logo Image */}
          <div className="relative h-12 w-auto flex items-center justify-center">
            {logo ? (
              <img 
                src={logo} 
                alt="Primavera Odontologia Logo" 
                className="h-full w-auto object-contain" 
                referrerPolicy="no-referrer" 
              />
            ) : (
              <div className="bg-brand-blue/5 p-2 rounded-lg text-brand-blue">
                <Sparkles size={24} />
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold tracking-tight text-brand-blue leading-none -mb-1">Primavera</span>
            <span className="font-sans font-black text-[11px] tracking-[0.25em] text-brand-blue opacity-90">ODONTOLOGIA</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-[13px] font-bold uppercase tracking-[2px]">
          {['Início', 'Sobre', 'Diferenciais', 'Depoimentos', 'Contato'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace('í', 'i')}`}
              className="hover:text-brand-blue transition-colors"
            >
              {item}
            </a>
          ))}
          <button 
            onClick={() => window.open(`https://wa.me/55${whatsappClean}`, '_blank')}
            className="bg-brand-blue text-white px-8 py-3 rounded-full hover:bg-brand-blue-light transition-all shadow-md hover:shadow-lg font-bold text-[12px] tracking-[2px]"
          >
            AGENDAR
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-stone-800"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-cream shadow-xl flex flex-col p-8 gap-6 md:hidden border-t border-stone-200"
          >
            {['Início', 'Sobre', 'Diferenciais', 'Depoimentos', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace('í', 'i')}`}
                className="text-lg font-serif italic text-stone-800"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button 
              onClick={() => {
                window.open(`https://wa.me/55${whatsappClean}`, '_blank');
                setMobileMenuOpen(false);
              }}
              className="w-full bg-gold-matte text-white py-4 rounded-xl font-bold"
            >
              AGENDAR AVALIAÇÃO
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ heroImage, whatsappClean }: { heroImage: string, whatsappClean: string }) => {
  return (
    <section id="inicio" className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image with Parallax-like feel */}
      <div className="absolute inset-0 z-0 bg-cream">
        {heroImage ? (
          <img 
            src={heroImage} 
            alt="Consultório Primavera Odontologia" 
            className="w-full h-full object-cover transition-all duration-1000"
            referrerPolicy="no-referrer" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
             <div className="w-32 h-32 rounded-full border-2 border-brand-blue/10 animate-pulse"></div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-cream/90 via-cream/30 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <h1 className="font-serif text-7xl md:text-8xl text-[#1a1a1a] leading-[1.1] mb-6 font-light">
            Seu sorriso <br />
            floresce aqui.
          </h1>
          <p className="text-xl md:text-2xl text-brand-blue mb-4 font-serif italic">Sob os cuidados da Dra. Viviane Machado</p>
          <p className="text-xl md:text-2xl text-[#555] mb-10 font-normal leading-relaxed max-w-lg">
            Tecnologia de ponta e o cuidado humanizado que você merece para uma renovação completa da sua saúde bucal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => window.open(`https://wa.me/55${whatsappClean}`, '_blank')}
              className="bg-brand-blue text-white px-10 py-5 rounded-[40px] hover:bg-brand-blue-light transition-all shadow-xl hover:shadow-2xl font-bold text-sm tracking-[2px] uppercase"
            >
              Agende sua Avaliação
            </button>
             <button 
              onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/40 backdrop-blur-md border border-brand-blue/10 px-10 py-5 rounded-[40px] hover:bg-white/60 transition-all font-bold text-sm tracking-[2px] uppercase text-[#3D3D3D]"
            >
              Conheça o Consultório
            </button>
          </div>
          
          <div style={{ marginTop: '48px', display: 'flex', gap: '40px' }}>
            <div className="border-l-2 border-brand-blue pl-4">
              <div className="font-serif text-3xl font-bold text-[#1a1a1a]">15+</div>
              <div className="text-[11px] uppercase tracking-[1px] opacity-60 font-bold text-brand-blue">Anos de Excelência</div>
            </div>
            <div className="border-l-2 border-brand-blue pl-4">
              <div className="font-serif text-3xl font-bold text-[#1a1a1a]">4.8k</div>
              <div className="text-[11px] uppercase tracking-[1px] opacity-60 font-bold text-brand-blue">Sorrisos Transformados</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating element for organic feel */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 hidden lg:block"
      >
        <div className="bg-white/30 backdrop-blur-md p-6 rounded-3xl border border-white/40 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center text-white">
              <Sparkles size={24} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-stone-500">Tecnologia</p>
              <p className="text-brand-blue font-serif italic">+10 Componentes Digitais</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Diferenciais = () => {
  const services = [
    { 
      title: 'Implantes', 
      desc: 'Procedimentos seguros que recuperam sua função e autoestima com naturalidade.', 
      icon: <Sparkles className="text-brand-blue" size={24} /> 
    },
    { 
      title: 'Estética Dental', 
      desc: 'Lentes de contato e clareamento para o sorriso iluminado que você sempre quis.', 
      icon: <Smile className="text-brand-blue" size={24} /> 
    },
    { 
      title: 'Ortodontia Invisível', 
      desc: 'Alinhadores modernos e discretos para total conforto durante sua transformação.', 
      icon: <Heart className="text-brand-blue" size={24} /> 
    },
    { 
      title: 'Odontopediatria', 
      desc: 'Um ambiente lúdico e carinhoso para cuidar dos primeiros sorrisos da família.', 
      icon: <Baby className="text-brand-blue" size={24} /> 
    },
  ];

  return (
    <section id="diferenciais" className="py-24 bg-sand/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-sage font-bold tracking-[3px] uppercase text-[12px] mb-4"
          >
            Nossas Especialidades
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-[#1a1a1a] font-light"
          >
            Excelência em cada detalhe
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-sleek transition-all border border-brand-blue/5 text-center group"
            >
              <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-brand-blue group-hover:text-white transition-colors duration-500 shadow-sm">
                {item.icon}
              </div>
              <h3 className="font-bold text-[12px] uppercase tracking-[1px] text-[#1a1a1a] mb-4">{item.title}</h3>
              <p className="text-stone-600 text-sm font-normal leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Sobre = ({ galleryImages }: { galleryImages: string[] }) => {
  return (
    <section id="sobre" className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="lg:w-1/2 relative min-h-[500px] w-full"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-[4rem] shadow-2xl rotate-2 border-8 border-white bg-white">
             {galleryImages.length > 0 ? (
               <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect="fade"
                autoplay={{ delay: 3000 }}
                pagination={{ clickable: true }}
                loop={true}
                className="w-full h-full"
               >
                 {galleryImages.map((img, idx) => (
                   <SwiperSlide key={idx}>
                     <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt={`Consultório ${idx}`} />
                   </SwiperSlide>
                 ))}
               </Swiper>
             ) : (
               <div className="w-full h-full bg-stone-100 flex items-center justify-center text-stone-400 font-serif italic">
                 Nenhuma imagem na galeria
               </div>
             )}
          </div>
          {/* Decorative frame */}
          <div className="absolute -inset-4 border-2 border-brand-blue/20 rounded-[4rem] -z-10 -rotate-2"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2"
        >
          <p className="text-brand-blue font-bold tracking-[0.3em] uppercase text-sm mb-6 underline underline-offset-8 decoration-brand-blue/30">O Conceito Primavera</p>
          <h2 className="font-serif text-4xl md:text-6xl text-brand-blue leading-tight mb-8 font-light italic">
            Renovação que vai <br />
            além do espelho.
          </h2>
          <div className="space-y-6 text-lg text-stone-600 font-light leading-relaxed">
            <p>
              Acreditamos que todo sorriso é como uma flor: precisa de cuidado, tecnologia e o ambiente certo para desabrochar em sua melhor forma.
            </p>
            <p className="italic font-serif text-brand-blue text-2xl border-l-4 border-brand-blue/20 pl-6 my-8">
              "Nossa missão é proporcionar uma experiência de cuidado que transforme não só o seu sorriso, mas a forma como você se sente."
            </p>
            <p>
              Liderada pela <strong>Dra. Viviane Machado</strong>, a Primavera Odontologia une o frescor de técnicas modernas à sofisticação de um atendimento exclusivo, garantindo que sua jornada conosco seja leve, segura e acolhedora.
            </p>
          </div>
          <div className="mt-12 flex gap-12 border-t border-stone-200 pt-8">
            <div>
              <p className="text-3xl font-serif text-brand-blue font-bold">15+</p>
              <p className="text-xs uppercase tracking-widest font-bold text-stone-400">Anos de Histórias</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-brand-blue font-bold">10k</p>
              <p className="text-xs uppercase tracking-widest font-bold text-stone-400">Sorrisos Renovados</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Depoimentos = () => {
  const testimonials = [
    { 
      name: 'Mariana Silveira', 
      role: 'Paciente de Ortodontia', 
      text: 'O atendimento na Primavera superou todas as minhas expectativas. O ambiente é acolhedor e os resultados foram surpreendentes.',
      img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200' 
    },
    { 
      name: 'Pedro Henrique', 
      role: 'Empresário', 
      text: 'A tecnologia da ortodontia invisível mudou minha confiança sem que ninguém percebesse o tratamento. Experiência 5 estrelas.',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' 
    },
    { 
      name: 'Sofia Mendes', 
      role: 'Mãe da Alice', 
      text: 'A paciência e o carinho com minha filha foram essenciais. Ela agora adora ir ao dentista! O ambiente é realmente acolhedor.',
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200' 
    },
  ];

  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="depoimentos" className="py-24 bg-sage/5">
      <div className="max-w-7xl mx-auto px-6 overflow-hidden">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-[#1a1a1a] mb-2 italic font-light">Palavra de quem floresceu</h2>
          <div className="flex justify-center gap-1">
            {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="#C5A059" color="#C5A059" />)}
          </div>
        </div>

        <div className="relative max-w-3xl mx-auto pt-8 pb-12">
          <AnimatePresence mode="wait">
            <motion.div 
              key={current}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="bg-white p-12 md:p-14 rounded-3xl shadow-sleek text-left relative z-10"
            >
              <div className="flex justify-center mb-4 gap-1 text-gold">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-lg md:text-xl font-serif text-[#666] italic leading-relaxed mb-10">
                "{testimonials[current].text}"
              </p>
              <div className="flex items-center gap-4 border-t border-stone-100 pt-8">
                <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
                  <img src={testimonials[current].img} alt={testimonials[current].name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-sm tracking-tight">{testimonials[current].name}</h4>
                  <p className="text-[#888] text-[11px] uppercase tracking-widest font-medium mt-0.5">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 z-20">
             <button onClick={prev} className="w-14 h-14 bg-white shadow-lg rounded-full flex items-center justify-center text-sage hover:bg-sage hover:text-white transition-all">
                <ChevronLeft size={28} />
             </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 z-20">
             <button onClick={next} className="w-14 h-14 bg-white shadow-lg rounded-full flex items-center justify-center text-sage hover:bg-sage hover:text-white transition-all">
                <ChevronRight size={28} />
             </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contato = ({ phone, whatsapp }: { phone: string, whatsapp: string }) => {
  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Informações de Contato */}
          <div className="lg:w-1/2">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-blue font-bold tracking-[3px] uppercase text-[12px] mb-4"
            >
              Fale Conosco
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-serif text-5xl md:text-6xl text-brand-blue font-light mb-12 italic"
            >
              Estamos prontos <br />
              para te ouvir.
            </motion.h2>

            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-blue/5 rounded-full flex items-center justify-center text-brand-blue shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 uppercase tracking-widest text-xs mb-2">Localização</h4>
                  <p className="text-stone-600 leading-relaxed">
                    Av. Lourenço Cabreira, 58<br />
                    Jardim Ana Lúcia, São Paulo - SP<br />
                    CEP 04812-010
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-blue/5 rounded-full flex items-center justify-center text-brand-blue shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 uppercase tracking-widest text-xs mb-2">Agendamento</h4>
                  <p className="text-stone-600 mb-1 font-medium">Fixo: {phone}</p>
                  <p className="text-stone-600 mb-3 text-sm">WhatsApp:</p>
                  <p className="text-2xl font-serif text-brand-blue font-bold tracking-wider">{whatsapp}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-blue/5 rounded-full flex items-center justify-center text-brand-blue shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 uppercase tracking-widest text-xs mb-2">Horários</h4>
                  <ul className="text-stone-600 space-y-1">
                    <li className="flex justify-between w-64"><span>Segunda - Sexta</span> <strong>09h às 18h</strong></li>
                    <li className="flex justify-between w-64"><span>Sábado</span> <strong>09h às 12h</strong></li>
                    <li className="flex justify-between w-64 text-brand-blue font-bold"><span>Dom / Feriados</span> <span>Fechado</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Mapa e Botão */}
          <div className="lg:w-1/2 flex flex-col gap-6">
            <div className="w-full h-full min-h-[400px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.3417743288285!2d-46.70222222376915!3d-23.663055578731383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5087d7b38cb7%3A0x6b77c8e9b6a67f6b!2sAv.%20Louren%C3%A7o%20Cabreira%2C%2058%20-%20Jardim%20Ana%20L%C3%BAcia%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004812-010!5e0!3m2!1spt-BR!2sbr!4v1713663055578!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-700"
              ></iframe>
            </div>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Av.+Lourenço+Cabreira,+58,+Jardim+Ana+Lúcia,+São+Paulo+-+SP" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-6 bg-brand-blue text-white font-bold text-sm tracking-[3px] uppercase rounded-2xl hover:bg-brand-blue-light transition-all shadow-xl hover:shadow-brand-blue/20 group"
            >
              Abrir no Google Maps
              <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onOpenAdmin, instagram, facebook }: { onOpenAdmin: () => void, instagram: string, facebook: string }) => {
  return (
    <footer className="bg-brand-blue text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full text-white">
                <path d="M50 10 C30 10 10 30 10 50 C10 80 50 95 50 95 C50 95 90 80 90 50 C90 30 70 10 50 10" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="40" y="40" width="20" height="20" rx="4" fill="currentColor" opacity="0.3" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-tight text-white leading-none -mb-0.5">Primavera</span>
              <span className="font-sans font-black text-[9px] tracking-[0.25em] text-white opacity-80">ODONTOLOGIA</span>
            </div>
          </div>
          <p className="text-white/60 font-normal leading-relaxed mb-8">
            Oferecendo cuidados excepcionais e transformadores em um ambiente luxuoso e acolhedor.
          </p>
          <div className="flex gap-4">
            {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-blue transition-all">
                <Instagram size={18} />
              </a>
            )}
            {facebook && (
              <a href={facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-blue transition-all">
                <Facebook size={18} />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-[2px] text-[11px] mb-8 border-b border-white/10 pb-4">Especialidades</h4>
          <ul className="text-white/60 space-y-3 font-medium">
            <li className="hover:text-white cursor-pointer transition-colors">Implantes</li>
            <li className="hover:text-white cursor-pointer transition-colors">Estética Dental</li>
            <li className="hover:text-white cursor-pointer transition-colors">Ortodontia</li>
            <li className="hover:text-white cursor-pointer transition-colors">Odontopediatria</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-[2px] text-[11px] mb-8 border-b border-white/10 pb-4 text-white">Links Rápidos</h4>
          <ul className="text-white/60 space-y-3 font-medium">
            <li><a href="#inicio" className="hover:text-white transition-colors">Início</a></li>
            <li><a href="#sobre" className="hover:text-white transition-colors">Sobre</a></li>
            <li><a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais</a></li>
            <li><a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-[2px] text-[11px] mb-8 border-b border-white/10 pb-4 text-white">Profissional</h4>
          <p className="text-white/80 font-serif italic text-lg mb-2">Dra. Viviane Machado</p>
          <p className="text-white/40 text-[10px] uppercase tracking-widest leading-loose">
            Especialista em Reabilitação Oral
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest text-white/30 uppercase font-medium">
        <p>© 2024 Primavera Odontologia. Todos os direitos reservados.</p>
        <div className="flex gap-8 mt-4 md:mt-0 items-center">
          <a href="#" className="hover:text-white transition-all">Política de Privacidade</a>
          <a href="#" className="hover:text-white transition-all">Termos de Uso</a>
          <button 
            onClick={onOpenAdmin}
            className="hover:text-white transition-all ml-4 opacity-50 hover:opacity-100"
          >
            Acesso Restrito
          </button>
        </div>
      </div>
    </footer>
  );
};

// --- Login Component ---

const LoginModal = ({ onLogin, onClose }: { onLogin: () => void, onClose: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'edson270484@gmail.com' && password === 'mefisto1100') {
      onLogin();
    } else {
      setError('Usuário ou senha incorretos.');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="fixed inset-0 z-[110] bg-brand-blue/90 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-stone-400 hover:text-stone-600">
          <X size={24} />
        </button>
        
        <div className="text-center mb-8">
          <div className="bg-brand-blue/5 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-brand-blue">
            <Settings size={32} />
          </div>
          <h2 className="font-serif text-3xl text-brand-blue italic">Área Administrativa</h2>
          <p className="text-stone-400 text-sm mt-2">Identifique-se para continuar</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-stone-500 mb-2 uppercase tracking-widest">E-mail</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 border rounded-xl text-sm focus:ring-2 focus:ring-brand-blue/20 outline-none"
              placeholder="seu@email.com"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-500 mb-2 uppercase tracking-widest">Senha</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 border rounded-xl text-sm focus:ring-2 focus:ring-brand-blue/20 outline-none"
              placeholder="••••••••"
            />
          </div>
          
          {error && <p className="text-red-500 text-xs font-bold animate-shake">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-brand-blue-light transition-all shadow-lg shadow-brand-blue/20"
          >
            Entrar no Painel
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

// --- Admin Panel Component ---

const AdminPanel = ({ 
  phone,
  setPhone,
  whatsapp,
  setWhatsapp,
  instagram,
  setInstagram,
  facebook,
  setFacebook,
  onClose,
  onSyncSupabase,
  supabaseUrl,
  setSupabaseUrl,
  supabaseAnonKey,
  setSupabaseAnonKey,
  onSave
}: { 
  phone: string;
  setPhone: (v: string) => void; 
  whatsapp: string;
  setWhatsapp: (v: string) => void;
  instagram: string;
  setInstagram: (v: string) => void;
  facebook: string;
  setFacebook: (v: string) => void;
  onClose: () => void;
  onSyncSupabase: () => Promise<void>;
  onSave: () => Promise<void>;
  supabaseUrl: string;
  setSupabaseUrl: (v: string) => void;
  supabaseAnonKey: string;
  setSupabaseAnonKey: (v: string) => void;
}) => {
  const [dbStatus, setDbStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [dbMessage, setDbMessage] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const handleManualSave = async () => {
    setSaveStatus('saving');
    try {
      await onSave();
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (err) {
      setSaveStatus('error');
    }
  };

  const testConnection = async () => {
    setDbStatus('testing');
    setDbMessage('');
    try {
      const url = supabaseUrl.trim();
      const key = supabaseAnonKey.trim();

      if (!url.includes('supabase.co')) {
        throw new Error('URL inválida. Deve conter "supabase.co"');
      }

      // Passamos as chaves atuais diretamente para o getSupabase para ignorar o cache antigo
      const supabase = getSupabase(url, key);
      if (!supabase) {
        throw new Error('Erro ao inicializar cliente.');
      }

      // Test 1: Health check / Connectivity
      const { data, error } = await supabase.from('clinic_settings').select('id').limit(1);
      
      if (error) {
        if (error.code === 'PGRST116') {
          // Table exists but is empty, which is fine for connection test
          setDbStatus('success');
          setDbMessage('Conectado! A tabela "clinic_settings" existe, mas está vazia. O script SQL abaixo ajudará a populá-la.');
          return;
        }
        if (error.message.includes('relation "clinic_settings" does not exist')) {
          throw new Error('A tabela "clinic_settings" não foi encontrada. Você já executou o Script SQL no SQL Editor do Supabase?');
        }
        throw error;
      }

      setDbStatus('success');
      setDbMessage('Conexão perfeita! Dados encontrados na tabela "clinic_settings".');
    } catch (err: any) {
      setDbStatus('error');
      setDbMessage(err.message || 'Erro desconhecido ao conectar.');
    }
  };

  const sqlScript = `-- 1. CRIAÇÃO DA TABELA DE CONFIGURAÇÕES (OU ATUALIZAÇÃO)
CREATE TABLE IF NOT EXISTS clinic_settings (
  id BIGINT PRIMARY KEY DEFAULT 1,
  phone TEXT,
  whatsapp TEXT,
  instagram_url TEXT,
  facebook_url TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ADICIONA COLUNAS CASO A TABELA JÁ EXISTA DE UMA VERSÃO ANTIGA
ALTER TABLE clinic_settings ADD COLUMN IF NOT EXISTS instagram_url TEXT;
ALTER TABLE clinic_settings ADD COLUMN IF NOT EXISTS facebook_url TEXT;

-- 2. DESABILITAR RLS PARA ACESSO PÚBLICO (SIMPLIFICADO)
ALTER TABLE clinic_settings DISABLE ROW LEVEL SECURITY;

-- 3. INSERIR DADOS INICIAIS
INSERT INTO clinic_settings (id, phone, whatsapp, instagram_url, facebook_url)
VALUES (1, '${phone}', '${whatsapp}', '${instagram}', '${facebook}')
ON CONFLICT (id) DO UPDATE SET
  phone = EXCLUDED.phone,
  whatsapp = EXCLUDED.whatsapp,
  instagram_url = EXCLUDED.instagram_url,
  facebook_url = EXCLUDED.facebook_url,
  updated_at = NOW();`;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="fixed inset-0 z-[100] bg-white overflow-y-auto font-sans"
    >
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="flex justify-between items-center mb-12">
          <h2 className="font-serif text-4xl text-brand-blue italic">Painel Admin / Supabase</h2>
          <div className="flex gap-4">
            <button 
              onClick={onSyncSupabase}
              className="flex items-center gap-2 bg-brand-blue/5 text-brand-blue px-4 py-2 rounded-lg hover:bg-brand-blue/10 transition-all font-bold text-xs uppercase"
            >
              <RefreshCw size={16} /> Forçar Sync
            </button>
            <button onClick={onClose} className="p-2 border rounded-full hover:bg-red-50 text-red-500 transition-colors">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Barra de Ação Flutuante para Salvar */}
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[110] w-full max-w-md px-6">
          <button 
            onClick={handleManualSave}
            disabled={saveStatus === 'saving'}
            className={`w-full py-5 rounded-2xl font-bold text-sm tracking-[3px] uppercase shadow-2xl flex items-center justify-center gap-3 transition-all ${
              saveStatus === 'saving' ? 'bg-stone-400 text-white cursor-not-allowed' :
              saveStatus === 'saved' ? 'bg-emerald-500 text-white' :
              saveStatus === 'error' ? 'bg-red-500 text-white' :
              'bg-brand-blue text-white hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            {saveStatus === 'saving' ? <Loader2 className="animate-spin" size={20} /> :
             saveStatus === 'saved' ? <CheckCircle2 size={20} /> :
             saveStatus === 'error' ? <AlertCircle size={20} /> :
             <Database size={20} />}
            {saveStatus === 'saving' ? 'Salvando...' : 
             saveStatus === 'saved' ? 'Alterações Salvas!' :
             saveStatus === 'error' ? 'Erro ao Salvar' :
             'Salvar Todas as Alterações'}
          </button>
        </div>

        {/* Supabase Configuration Section */}
        <section className="mb-20 p-8 bg-stone-50 rounded-[2rem] border border-stone-200">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-emerald-500/10 p-3 rounded-2xl text-emerald-600">
              <Database size={32} />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-stone-800">Cofre de Dados (Supabase)</h3>
              <p className="text-stone-400 text-sm italic">Configure para salvar permanentemente</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-stone-500 mb-2 uppercase tracking-widest">Supabase URL</label>
                <input 
                  type="text" 
                  value={supabaseUrl}
                  onChange={(e) => {
                    setSupabaseUrl(e.target.value);
                    resetSupabaseClient();
                  }}
                  className="w-full p-4 border rounded-xl text-[10px] font-mono focus:ring-2 focus:ring-brand-blue/20 outline-none"
                  placeholder="https://...supabase.co"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-500 mb-2 uppercase tracking-widest">Anon Key (API Key)</label>
                <input 
                  type="text" 
                  value={supabaseAnonKey}
                  onChange={(e) => {
                    setSupabaseAnonKey(e.target.value);
                    resetSupabaseClient();
                  }}
                  className="w-full p-4 border rounded-xl text-[10px] font-mono focus:ring-2 focus:ring-brand-blue/20 outline-none"
                  placeholder="eyJ..."
                />
              </div>

              <div className="pt-2">
                <button 
                  onClick={testConnection}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs uppercase transition-all shadow-sm ${
                    dbStatus === 'idle' ? 'bg-stone-800 text-white hover:bg-black' :
                    dbStatus === 'testing' ? 'bg-stone-400 text-stone-100 cursor-not-allowed' :
                    dbStatus === 'success' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                  }`}
                  disabled={dbStatus === 'testing'}
                >
                  {dbStatus === 'testing' ? <RefreshCw className="animate-spin" size={16} /> : <Database size={16} />}
                  {dbStatus === 'idle' ? 'Testar Conexão' : 
                   dbStatus === 'testing' ? 'Provando conexão...' :
                   dbStatus === 'success' ? 'Conectado!' : 'Erro na Conexão'}
                </button>
                {dbMessage && (
                  <div className={`mt-4 p-4 rounded-xl text-xs flex gap-3 items-start ${dbStatus === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                    {dbStatus === 'success' ? <CheckCircle2 size={16} className="shrink-0" /> : <AlertCircle size={16} className="shrink-0" />}
                    {dbMessage}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-widest text-stone-500">2. Script SQL (Copie e cole no Supabase)</h4>
              <div className="bg-stone-900 p-4 rounded-2xl font-mono text-[10px] text-stone-300 relative group overflow-hidden max-h-[250px] overflow-y-auto">
                <pre>{sqlScript}</pre>
                <button 
                  onClick={() => navigator.clipboard.writeText(sqlScript)}
                  className="absolute top-2 right-2 p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Copiar
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h3 className="text-xs uppercase tracking-widest font-bold text-stone-400 mb-6 border-b pb-2">Contatos e Redes Sociais</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-xs font-bold text-stone-500 mb-2 uppercase">Telefone Fixo</label>
              <input 
                type="text" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(11) 0000-0000"
                className="w-full p-4 border rounded-xl text-sm focus:ring-2 focus:ring-brand-blue/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 mb-2 uppercase">WhatsApp (Apenas números + DDD)</label>
              <input 
                type="text" 
                value={whatsapp} 
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="Ex: (11) 99999-9999"
                className="w-full p-4 border rounded-xl text-sm focus:ring-2 focus:ring-brand-blue/20 outline-none"
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-stone-500 mb-2 uppercase flex items-center gap-2">
                <Instagram size={14} /> Link Instagram
              </label>
              <input 
                type="text" 
                value={instagram} 
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="https://instagram.com/perfil"
                className="w-full p-4 border rounded-xl text-sm focus:ring-2 focus:ring-brand-blue/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 mb-2 uppercase flex items-center gap-2">
                <Facebook size={14} /> Link Facebook
              </label>
              <input 
                type="text" 
                value={facebook} 
                onChange={(e) => setFacebook(e.target.value)}
                placeholder="https://facebook.com/perfil"
                className="w-full p-4 border rounded-xl text-sm focus:ring-2 focus:ring-brand-blue/20 outline-none"
              />
            </div>
          </div>
        </section>

      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Initial States - Corrigido para as extensões reais do servidor (PNG e .png)
  const heroImage = "https://www.institutoamosusalako.com.br/vivian/img/hero.PNG";
  const galleryImages = [
    "https://www.institutoamosusalako.com.br/vivian/img/foto1.png",
    "https://www.institutoamosusalako.com.br/vivian/img/foto2.png",
    "https://www.institutoamosusalako.com.br/vivian/img/foto3.png"
  ];
  const [phone, setPhone] = useState("(11) 5663-8715");
  const [whatsapp, setWhatsapp] = useState("(11) 5663-8715");
  const [instagram, setInstagram] = useState("");
  const [facebook, setFacebook] = useState("");
  const logo = "https://www.institutoamosusalako.com.br/vivian/img/logo.png"; 
  
  // IMPORTANTE: Para que o site funcione para todos os visitantes, 
  // as chaves do Supabase DEVEM estar preenchidas aqui abaixo:
  const [supabaseUrl, setSupabaseUrl] = useState(() => localStorage.getItem('supabase_url') || 'https://qpdbkhqmlpdbavusuxpy.supabase.co');
  const [supabaseAnonKey, setSupabaseAnonKey] = useState(() => localStorage.getItem('supabase_anon_key') || 'sb_publishable_3XHNpWn6ipr8MaREoKX67A_mPuV7XGT');

  // Fetch from Supabase on Mount
  const fetchSettings = async () => {
    // 1. Try Local Storage Fallback First as Defaults
    const localPhone = localStorage.getItem('phone');
    const localWhatsapp = localStorage.getItem('whatsapp');
    const localInstagram = localStorage.getItem('instagram');
    const localFacebook = localStorage.getItem('facebook');

    if (localPhone) setPhone(localPhone);
    if (localWhatsapp) setWhatsapp(localWhatsapp);
    if (localInstagram) setInstagram(localInstagram);
    if (localFacebook) setFacebook(localFacebook);

    try {
      const supabase = getSupabase();
      if (!supabase) {
        setIsLoading(false);
        return;
      }
      
      const { data, error } = await supabase
        .from('clinic_settings')
        .select('*')
        .order('id', { ascending: true })
        .limit(1);

      if (data && data.length > 0 && !error) {
        const item = data[0];
        if (item.phone) setPhone(item.phone);
        if (item.whatsapp) setWhatsapp(item.whatsapp);
        if (item.instagram_url) setInstagram(item.instagram_url);
        if (item.facebook_url) setFacebook(item.facebook_url);
      }
    } catch (err) {
      console.warn('Falha ao carregar do Supabase:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Sync to Supabase whenever state changes (Debounced or manual in real world, but let's do auto for now)
  const saveToSupabase = async () => {
    try {
      const supabase = getSupabase();
      if (!supabase) return;
      
      const { error } = await supabase
        .from('clinic_settings')
        .upsert({
          id: 1,
          phone: phone,
          whatsapp: whatsapp,
          instagram_url: instagram,
          facebook_url: facebook,
          updated_at: new Date()
        }, { onConflict: 'id' });
      
      if (error) throw error;
    } catch (err) {
      console.error('Erro ao salvar no Supabase:', err);
    }
  };

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('phone', phone);
      localStorage.setItem('whatsapp', whatsapp);
      localStorage.setItem('instagram', instagram);
      localStorage.setItem('facebook', facebook);
      localStorage.setItem('supabase_url', supabaseUrl);
      localStorage.setItem('supabase_anon_key', supabaseAnonKey);
      saveToSupabase();
    }
  }, [phone, whatsapp, instagram, facebook, isLoading, supabaseUrl, supabaseAnonKey]);

  // Clean whatsapp for link (only numbers)
  const whatsappClean = whatsapp.replace(/\D/g, '');

  const handleLoginSuccess = () => {
    setIsLoginOpen(false);
    setIsAdminOpen(true);
  };

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-cream">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="text-brand-blue"
        >
          <RefreshCw size={48} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="selection:bg-brand-blue/10">
      <Navbar logo={logo} whatsappClean={whatsappClean} />
      <Hero heroImage={heroImage} whatsappClean={whatsappClean} />
      <div className="bg-white py-12 relative overflow-hidden group">
         <div className="absolute inset-0 bg-brand-blue/5 pointer-events-none"></div>
         <div className="max-w-7xl mx-auto px-6 text-center italic font-serif text-brand-blue/60 relative z-10">
            Arraste para o lado e conheça cada detalhe do nosso ambiente
         </div>
      </div>
      <Sobre galleryImages={galleryImages} />
      <Diferenciais />
      <Depoimentos />
      <Contato phone={phone} whatsapp={whatsapp} />
      <Footer onOpenAdmin={() => setIsLoginOpen(true)} instagram={instagram} facebook={facebook} />

      {/* Floating Buttons Group */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        {/* Floating WhatsApp Button */}
        <a 
          href={`https://wa.me/55${whatsappClean}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all shadow-green-500/20"
        >
          <Phone size={32} />
        </a>
      </div>

      <AnimatePresence>
        {isLoginOpen && (
          <LoginModal 
            onLogin={handleLoginSuccess}
            onClose={() => setIsLoginOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAdminOpen && (
          <AdminPanel 
            phone={phone}
            setPhone={setPhone}
            whatsapp={whatsapp}
            setWhatsapp={setWhatsapp}
            instagram={instagram}
            setInstagram={setInstagram}
            facebook={facebook}
            setFacebook={setFacebook}
            onClose={() => setIsAdminOpen(false)}
            onSyncSupabase={fetchSettings}
            supabaseUrl={supabaseUrl}
            setSupabaseUrl={setSupabaseUrl}
            supabaseAnonKey={supabaseAnonKey}
            setSupabaseAnonKey={setSupabaseAnonKey}
            onSave={saveToSupabase}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
