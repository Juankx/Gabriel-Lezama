import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { socialIconMap } from '../lib/iconMap';

const Footer = () => {
  const { content } = useContent();
  const { footer, site, contacto } = content;
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sobre mí', href: '#sobre-mi' },
    { name: 'Portafolio', href: '#portafolio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="container-custom">
        <div className="py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            <div className="md:col-span-2">
              <div className="mb-6">
                <h3 className="text-3xl font-bold font-display text-gradient mb-4">{site.brandName}</h3>
                <p className="text-gray-300 leading-relaxed max-w-md">{footer.description}</p>
              </div>
              <div className="flex space-x-4">
                {contacto.socialLinks.map((social) => {
                  const SocialIcon = socialIconMap[social.name] || socialIconMap.Instagram;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-10 h-10 rounded-xl bg-gradient-to-r ${social.color} flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300`}
                    >
                      <SocialIcon className="h-5 w-5 text-white" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Enlaces Rápidos</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button onClick={() => scrollToSection(link.href.replace('#', ''))} className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform">
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Contacto</h4>
              <div className="space-y-3 text-gray-300">
                <p>{footer.email}</p>
                <p>{footer.phone}</p>
                <p>{footer.location}</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-12 pt-8 border-t border-gray-800">
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-4 text-white">{footer.newsletterTitle}</h4>
              <p className="text-gray-300 mb-6 max-w-md mx-auto">{footer.newsletterText}</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input type="email" placeholder="Tu email" className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-azul focus:border-transparent transition-all duration-200" />
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-3 bg-gradient-to-r from-azul to-verde hover:from-azul/90 hover:to-verde/90 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                  Suscribirse
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">© {currentYear} {site.brandName}. Todos los derechos reservados.</div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Hecho con</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>en Ecuador</span>
            </div>
            <a href="#/admin" className="text-sm text-gray-600 hover:text-gray-400 transition-colors">Panel</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
