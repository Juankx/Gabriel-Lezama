import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const Testimonios = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'María González',
      company: 'CEO, TechStartup',
      avatar: 'MG',
      rating: 5,
      text: 'Gabriel transformó completamente la identidad visual de nuestra startup. Su trabajo en branding fue excepcional y nos ayudó a destacar en un mercado muy competitivo. El resultado superó todas nuestras expectativas.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: 'Carlos Rodríguez',
      company: 'Director de Marketing, EcoFood',
      avatar: 'CR',
      rating: 5,
      text: 'El diseño de packaging que creó Gabriel para nuestra línea de productos orgánicos fue increíble. No solo se ve profesional, sino que también comunica perfectamente nuestros valores de sostenibilidad.',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 3,
      name: 'Ana Martínez',
      company: 'Fundadora, FashionBrand',
      avatar: 'AM',
      rating: 5,
      text: 'La campaña de redes sociales que diseñó Gabriel fue un éxito total. Su creatividad y atención al detalle se reflejaron en un aumento significativo de engagement y conversiones.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 4,
      name: 'Luis Fernández',
      company: 'CEO, DesignStudio',
      avatar: 'LF',
      rating: 5,
      text: 'He trabajado con muchos diseñadores, pero Gabriel destaca por su profesionalismo, creatividad y capacidad para entender exactamente lo que necesita el cliente. Altamente recomendado.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 5,
      name: 'Sofia Herrera',
      company: 'Product Manager, AppCorp',
      avatar: 'SH',
      rating: 5,
      text: 'El diseño de la interfaz de usuario que creó Gabriel para nuestra aplicación fue intuitivo y atractivo. Los usuarios nos han dado excelentes comentarios sobre la experiencia de usuario.',
      color: 'from-pink-500 to-pink-600'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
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
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold font-display mb-6 text-gray-900 dark:text-white"
          >
            Lo que dicen mis <span className="text-gradient">Clientes</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Testimonios de clientes satisfechos que han confiado en mi trabajo 
            para llevar sus proyectos al siguiente nivel.
          </motion.p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          variants={itemVariants}
          className="relative max-w-4xl mx-auto"
        >
          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Testimonial Content */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-center"
              >
                <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 md:p-12 shadow-2xl">
                  {/* Quote Icon */}
                  <div className="mb-6">
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r ${testimonials[currentIndex].color} flex items-center justify-center shadow-lg`}>
                      <Quote className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex justify-center mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <blockquote className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed italic">
                    "{testimonials[currentIndex].text}"
                  </blockquote>

                  {/* Client Info */}
                  <div className="flex items-center justify-center space-x-4">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${testimonials[currentIndex].color} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                      {testimonials[currentIndex].avatar}
                    </div>
                    <div className="text-left">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        {testimonials[currentIndex].company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-primary-600 w-8'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: '50+', label: 'Proyectos Completados' },
            { number: '100%', label: 'Clientes Satisfechos' },
            { number: '5+', label: 'Años de Experiencia' },
            { number: '24/7', label: 'Soporte Disponible' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonios;
