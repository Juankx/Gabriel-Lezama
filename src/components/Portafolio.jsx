import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { ExternalLink, Eye } from 'lucide-react';

const Portafolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Folleto Corporativo - TechCorp',
      category: 'Folletos',
      description: 'Tríptico informativo para empresa de tecnología con diseño limpio y jerarquía visual clara.',
      image: '/projects/01-folleto-techcorp.png',
      tags: ['Tríptico', 'Corporativo', 'Impresión']
    },
    {
      id: 2,
      title: 'Empaque - EcoFood',
      category: 'Empaque',
      description: 'Diseño de etiquetas y empaques para línea de productos orgánicos con enfoque eco-friendly.',
      image: '/projects/02-empaque-ecofood.png',
      tags: ['Etiquetas', 'Packaging', 'Alimentos']
    },
    {
      id: 3,
      title: 'Catálogo de Productos - ModaStyle',
      category: 'Editorial',
      description: 'Catálogo impreso de 24 páginas para colección de temporada con maquetación editorial.',
      image: '/projects/03-catalogo-modastyle.png',
      tags: ['Catálogo', 'Editorial', 'Moda']
    },
    {
      id: 4,
      title: 'Tarjetas y Papelería - StartupHub',
      category: 'Branding',
      description: 'Kit de papelería corporativa: tarjetas de presentación, sobres y carpeta institucional.',
      image: '/projects/04-papeleria-startuphub.png',
      tags: ['Tarjetas', 'Papelería', 'Branding']
    },
    {
      id: 5,
      title: 'Flyers Promocionales - Fashion Brand',
      category: 'Publicidad',
      description: 'Serie de flyers y volantes para campaña de temporada con diseño impactante.',
      image: '/projects/05-flyers-fashion-brand.png',
      tags: ['Flyers', 'Volantes', 'Promoción']
    },
    {
      id: 6,
      title: 'Revista - Design Quarterly',
      category: 'Editorial',
      description: 'Diseño editorial para revista trimestral con tipografía creativa y composición innovadora.',
      image: '/projects/06-revista-design-quarterly.png',
      tags: ['Revista', 'Tipografía', 'Maquetación']
    },
    {
      id: 7,
      title: 'Menú de Restaurante - La Cocina',
      category: 'Menús',
      description: 'Menú impreso para restaurante con diseño elegante y fácil lectura para el comensal.',
      image: '/projects/07-menu-la-cocina.png',
      tags: ['Menú', 'Restaurante', 'Impresión']
    },
    {
      id: 8,
      title: 'Poster - Festival de Música',
      category: 'Eventos',
      description: 'Cartel promocional para festival de música con diseño impactante y tipografía dinámica.',
      image: '/projects/08-poster-festival-musica.png',
      tags: ['Poster', 'Eventos', 'Tipografía']
    }
  ];

  const categories = ['Todos', 'Folletos', 'Branding', 'Editorial', 'Publicidad', 'Empaque', 'Menús', 'Eventos'];
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProjects = activeCategory === 'Todos' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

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
    <section id="portafolio" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 text-gray-900 dark:text-white">
            Mi <span className="text-gradient">Portafolio</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Una selección de mis mejores trabajos de diseño para impresión: folletos, 
            catálogos, branding y material publicitario.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-azul text-white shadow-lg'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-azul/10 dark:hover:bg-gray-600'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                {/* Project Image */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedProject(project)}
                      className="p-3 bg-white rounded-full text-gray-900 hover:bg-azul/10 transition-colors duration-200"
                    >
                      <Eye className="h-5 w-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 bg-white rounded-full text-gray-900 hover:bg-azul/10 transition-colors duration-200"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </motion.button>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 bg-azul/20 dark:bg-azul/30 text-azul dark:text-azul text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-azul dark:group-hover:text-azul transition-colors duration-200">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedProject.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Project Image */}
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-auto object-contain max-h-[60vh] mx-auto"
                  />
                </div>
                
                {/* Project Details */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Descripción</h4>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Categoría</h4>
                    <span className="inline-block px-3 py-1 bg-azul/20 dark:bg-azul/30 text-azul dark:text-azul text-sm font-medium rounded-full">
                      {selectedProject.category}
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Detalles</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Portafolio;
