import React from 'react';
import { motion } from 'framer-motion';
import { 
  Share2, 
  Palette, 
  Camera, 
  User,
  Heart
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sobre mí', href: '#sobre-mi' },
    { name: 'Portafolio', href: '#portafolio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Contacto', href: '#contacto' }
  ];

  const socialLinks = [
    {
      name: 'Instagram',
      icon: Share2,
      url: 'https://instagram.com',
      color: 'from-pink-500 to-purple-600'
    },
    {
      name: 'Behance',
      icon: Palette,
      url: 'https://behance.net',
      color: 'from-blue-600 to-blue-700'
    },
    {
      name: 'Dribbble',
      icon: Camera,
      url: 'https://dribbble.com',
      color: 'from-pink-400 to-red-500'
    },
    {
      name: 'LinkedIn',
      icon: User,
      url: 'https://linkedin.com',
      color: 'from-blue-700 to-blue-800'
    }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="container-custom">
        <div className="py-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="md:col-span-2">
              <div className="mb-6">
                <h3 className="text-3xl font-bold font-display text-gradient mb-4">
                  GABRIEL
                </h3>
                <p className="text-gray-300 leading-relaxed max-w-md">
                  Diseñador gráfico apasionado por crear identidades visuales únicas 
                  y memorables. Transformando ideas en diseños impactantes que conectan 
                  con la audiencia.
                </p>
              </div>

              {/* Social Media */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 rounded-xl bg-gradient-to-r ${social.color} flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300`}
                  >
                    <social.icon className="h-5 w-5 text-white" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-semibold mb-6 text-white">
                Enlaces Rápidos
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href.replace('#', ''))}
                      className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-semibold mb-6 text-white">
                Contacto
              </h4>
              <div className="space-y-3 text-gray-300">
                <p>gabriel@disenador.com</p>
                <p>+1 (555) 123-4567</p>
                <p>Quito, Ecuador</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Newsletter Section */}
          <motion.div
            variants={itemVariants}
            className="mt-12 pt-8 border-t border-gray-800"
          >
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-4 text-white">
                ¿Quieres estar al día?
              </h4>
              <p className="text-gray-300 mb-6 max-w-md mx-auto">
                Suscríbete a mi newsletter para recibir las últimas noticias, 
                consejos de diseño y ofertas especiales.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Tu email"
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Suscribirse
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="py-6 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Gabriel. Todos los derechos reservados.
            </div>
            
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Hecho con</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>en Ecuador</span>
            </div>

            <div className="flex space-x-6 text-sm text-gray-400">
              <button className="hover:text-white transition-colors duration-200">
                Política de Privacidad
              </button>
              <button className="hover:text-white transition-colors duration-200">
                Términos de Servicio
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
