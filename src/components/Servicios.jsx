import React from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  FileText, 
  Megaphone, 
  BookOpen,
  Layers,
  Printer,
  CreditCard,
  Calendar
} from 'lucide-react';

const Servicios = () => {
  const services = [
    {
      id: 1,
      title: 'Folletos y Brochures',
      description: 'Diseño de folletos, dípticos y trípticos informativos con composición clara y atractiva.',
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
      features: ['Dípticos y Trípticos', 'Folletos Informativos', 'Catálogos Cortos', 'Archivos Listos para Imprimir']
    },
    {
      id: 2,
      title: 'Branding Impreso',
      description: 'Identidad visual aplicada a material impreso: tarjetas, papelería y señalética corporativa.',
      icon: Palette,
      color: 'from-green-500 to-green-600',
      features: ['Tarjetas de Presentación', 'Papelería Corporativa', 'Sobres y Carpetas', 'Manual de Marca']
    },
    {
      id: 3,
      title: 'Material Publicitario',
      description: 'Flyers, posters, banners y piezas promocionales para campañas y eventos.',
      icon: Megaphone,
      color: 'from-purple-500 to-purple-600',
      features: ['Flyers', 'Posters', 'Banners', 'Volantes']
    },
    {
      id: 4,
      title: 'Diseño Editorial',
      description: 'Maquetación de revistas, catálogos, libros y publicaciones impresas profesionales.',
      icon: BookOpen,
      color: 'from-red-500 to-red-600',
      features: ['Revistas', 'Catálogos', 'Libros', 'Informes']
    },
    {
      id: 5,
      title: 'Empaque y Etiquetas',
      description: 'Diseño de empaques, etiquetas y stickers que destaquen en el punto de venta.',
      icon: Layers,
      color: 'from-indigo-500 to-indigo-600',
      features: ['Cajas y Bolsas', 'Etiquetas de Producto', 'Stickers', 'Packaging']
    },
    {
      id: 6,
      title: 'Invitaciones y Eventos',
      description: 'Piezas impresas para bodas, conferencias, lanzamientos y celebraciones especiales.',
      icon: Calendar,
      color: 'from-yellow-500 to-yellow-600',
      features: ['Invitaciones', 'Programas', 'Credenciales', 'Menús de Evento']
    },
    {
      id: 7,
      title: 'Menús y Señalética',
      description: 'Menús para restaurantes, carteles informativos y material de señalización impresa.',
      icon: CreditCard,
      color: 'from-pink-500 to-pink-600',
      features: ['Menús de Restaurante', 'Carteles', 'Señalética', 'Display de Punto de Venta']
    },
    {
      id: 8,
      title: 'Pre-prensa',
      description: 'Preparación de archivos finales optimizados para imprenta con los estándares correctos.',
      icon: Printer,
      color: 'from-orange-500 to-orange-600',
      features: ['Archivos PDF/X', 'Sangrado y Márgenes', 'Perfiles de Color', 'Revisión Final']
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
            Ofrezco servicios de diseño gráfico enfocados en impresión para que tu marca 
            destaque con material tangible y profesional.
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
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-azul dark:group-hover:text-azul transition-colors duration-200">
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
                        <div className="w-1.5 h-1.5 bg-azul rounded-full" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-azul/10 to-verde/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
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
          <div className="bg-gradient-to-r from-azul/10 to-verde/10 dark:from-azul/20 dark:to-verde/20 rounded-3xl p-8 md:p-12">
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
              className="bg-gradient-to-r from-azul to-verde hover:from-azul/90 hover:to-verde/90 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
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
