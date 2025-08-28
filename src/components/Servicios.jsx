import React from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Globe, 
  Brush, 
  Megaphone, 
  Smartphone, 
  BookOpen,
  Camera,
  Layers
} from 'lucide-react';

const Servicios = () => {
  const services = [
    {
      id: 1,
      title: 'Branding Corporativo',
      description: 'Creación de identidades visuales completas que reflejen la esencia y valores de tu marca.',
      icon: Palette,
      color: 'from-blue-500 to-blue-600',
      features: ['Logo Design', 'Paleta de Colores', 'Manual de Marca', 'Aplicaciones']
    },
    {
      id: 2,
      title: 'Diseño Web',
      description: 'Sitios web modernos, responsivos y optimizados para conversión con UX excepcional.',
      icon: Globe,
      color: 'from-green-500 to-green-600',
      features: ['Diseño Responsivo', 'UX/UI', 'Optimización SEO', 'Mantenimiento']
    },
    {
      id: 3,
      title: 'Ilustración Digital',
      description: 'Ilustraciones únicas y personalizadas para cualquier proyecto o campaña.',
      icon: Brush,
      color: 'from-purple-500 to-purple-600',
      features: ['Ilustración Personalizada', 'Estilos Únicos', 'Formatos Múltiples', 'Derechos Completos']
    },
    {
      id: 4,
      title: 'Marketing Visual',
      description: 'Contenido visual atractivo para redes sociales, publicidad y campañas de marketing.',
      icon: Megaphone,
      color: 'from-red-500 to-red-600',
      features: ['Redes Sociales', 'Publicidad', 'Banners', 'Infografías']
    },
    {
      id: 5,
      title: 'App Design',
      description: 'Interfaces de usuario intuitivas y atractivas para aplicaciones móviles y web.',
      icon: Smartphone,
      color: 'from-indigo-500 to-indigo-600',
      features: ['UI/UX Design', 'Prototipado', 'Design Systems', 'Testing']
    },
    {
      id: 6,
      title: 'Diseño Editorial',
      description: 'Diseño de publicaciones, revistas, catálogos y material impreso profesional.',
      icon: BookOpen,
      color: 'from-yellow-500 to-yellow-600',
      features: ['Layout Design', 'Tipografía', 'Maquetación', 'Pre-prensa']
    },
    {
      id: 7,
      title: 'Fotografía & Edición',
      description: 'Fotografía profesional y edición de imágenes para proyectos de diseño.',
      icon: Camera,
      color: 'from-pink-500 to-pink-600',
      features: ['Fotografía Producto', 'Retoque Digital', 'Composición', 'Optimización']
    },
    {
      id: 8,
      title: 'Packaging Design',
      description: 'Diseño de empaques atractivos y funcionales que destaquen en el punto de venta.',
      icon: Layers,
      color: 'from-orange-500 to-orange-600',
      features: ['Diseño 3D', 'Materiales', 'Producción', 'Sostenibilidad']
    }
  ];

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
    hidden: { opacity: 0, y: 30 },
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
    <section id="servicios" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 text-gray-900 dark:text-white">
            Mis <span className="text-gradient">Servicios</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Ofrezco una amplia gama de servicios de diseño gráfico para ayudar a tu marca 
            a destacar y conectarse con tu audiencia de manera efectiva.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                {/* Service Icon */}
                <div className="mb-6 flex justify-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Service Content */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2">
                    {service.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400"
                      >
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              ¿Tienes un proyecto en mente?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Estoy aquí para ayudarte a convertir tus ideas en diseños impactantes. 
              Contáctame para discutir tu proyecto y obtener una propuesta personalizada.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const element = document.getElementById('contacto');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Iniciar Proyecto
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Servicios;
