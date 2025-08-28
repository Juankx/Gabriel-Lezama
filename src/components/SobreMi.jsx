import React from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  PenTool, 
  Monitor, 
  Smartphone, 
  Camera, 
  FileText,
  Video,
  Music
} from 'lucide-react';

const SobreMi = () => {
  const tools = [
    { name: 'Photoshop', icon: Palette, color: 'text-blue-600' },
    { name: 'Illustrator', icon: PenTool, color: 'text-orange-600' },
    { name: 'Figma', icon: Monitor, color: 'text-purple-600' },
    { name: 'Adobe XD', icon: Smartphone, color: 'text-pink-600' },
    { name: 'Sketch', icon: Camera, color: 'text-yellow-600' },
    { name: 'InDesign', icon: FileText, color: 'text-red-600' },
    { name: 'After Effects', icon: Video, color: 'text-purple-500' },
    { name: 'Premiere', icon: Music, color: 'text-blue-500' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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

  const toolVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="sobre-mi" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left side - Photo and personal info */}
          <motion.div variants={itemVariants} className="text-center lg:text-left">
            {/* Profile photo */}
            <div className="relative mb-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-64 h-64 mx-auto lg:mx-0 relative"
              >
                {/* Placeholder for profile photo */}
                <div className="w-full h-full bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center shadow-2xl">
                  <span className="text-6xl font-bold text-white">G</span>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent-500 rounded-full animate-pulse" />
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
              </motion.div>
            </div>

            {/* Personal info */}
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold font-display mb-6 text-gray-900 dark:text-white"
            >
              Sobre <span className="text-gradient">Mí</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed"
            >
              Soy un diseñador gráfico apasionado con más de 5 años de experiencia creando 
              identidades visuales únicas y memorables. Mi enfoque combina creatividad, 
              funcionalidad y atención al detalle para entregar soluciones que no solo 
              se ven bien, sino que también comunican efectivamente el mensaje de la marca.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
            >
              Me especializo en branding corporativo, diseño de packaging, ilustración 
              digital y diseño web. Cada proyecto es una oportunidad para innovar y 
              crear algo extraordinario que conecte con la audiencia objetivo.
            </motion.p>
          </motion.div>

          {/* Right side - Skills and tools */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold font-display mb-6 text-gray-900 dark:text-white">
                Herramientas y <span className="text-gradient">Destrezas</span>
              </h3>
              
              {/* Tools grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {tools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    variants={toolVariants}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="flex flex-col items-center space-y-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:shadow-lg transition-all duration-300"
                  >
                    <tool.icon className={`h-12 w-12 ${tool.color}`} />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
                      {tool.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Additional skills */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                Habilidades Adicionales
              </h4>
              
              <div className="grid grid-cols-2 gap-4">
                {[
                  'Tipografía',
                  'Composición',
                  'Teoría del Color',
                  'Diseño Responsivo',
                  'Animación 2D',
                  'Fotografía',
                  'Gestión de Proyectos',
                  'Comunicación Visual'
                ].map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-2"
                  >
                    <div className="w-2 h-2 bg-primary-500 rounded-full" />
                    <span className="text-gray-600 dark:text-gray-400">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SobreMi;
