import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const Testimonios = () => {
  const { content } = useContent();
  const { testimonios } = content;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!testimonios.items.length) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonios.items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonios.items.length]);

  if (!testimonios.items.length) return null;

  const current = testimonios.items[currentIndex];

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 text-gray-900 dark:text-white">
            Lo que dicen mis <span className="text-gradient">Clientes</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">{testimonios.subtitle}</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonios.items.length) % testimonios.items.length)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-azul dark:hover:text-azul"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonios.items.length)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-azul dark:hover:text-azul"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="text-center"
              >
                <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 md:p-12 shadow-2xl">
                  <div className="mb-6">
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r ${current.color} flex items-center justify-center shadow-lg`}>
                      <Quote className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="flex justify-center mb-6">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed italic">
                    &ldquo;{current.text}&rdquo;
                  </blockquote>
                  <div className="flex items-center justify-center space-x-4">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${current.color} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                      {current.avatar}
                    </div>
                    <div className="text-left">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">{current.name}</h4>
                      <p className="text-gray-600 dark:text-gray-400">{current.company}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center mt-8 space-x-3">
            {testimonios.items.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-azul w-8' : 'w-3 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {testimonios.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-azul dark:text-azul mb-2">{stat.number}</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonios;
