import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowDown, Palette, Brush, Monitor } from 'lucide-react';

const HeroSection = () => {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portafolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full blur-3xl dark:bg-primary-800"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-200 rounded-full blur-3xl dark:bg-accent-800"
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center px-4"
        >
          {/* Main heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-display mb-6"
          >
            <span className="text-gray-900 dark:text-white">GABRIEL</span>
            <br />
            <span className="text-gradient">DISEÑADOR</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Diseñador gráfico especializado en <span className="font-semibold text-primary-600 dark:text-primary-400">branding</span>, 
            <span className="font-semibold text-accent-600 dark:text-accent-400"> ilustración</span> y 
            <span className="font-semibold text-primary-600 dark:text-primary-400"> diseño digital</span>
          </motion.p>

          {/* CTA Button */}
          <motion.div
            variants={itemVariants}
            className="mb-12"
          >
            <Button
              size="lg"
              onClick={scrollToPortfolio}
              className="text-lg px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Ver Portafolio
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          {/* Skills icons */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center items-center space-x-8 md:space-x-12"
          >
            <motion.div
              variants={iconVariants}
              className="flex flex-col items-center space-y-2"
            >
              <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <Palette className="h-8 w-8 text-primary-600" />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Branding</span>
            </motion.div>

            <motion.div
              variants={iconVariants}
              className="flex flex-col items-center space-y-2"
            >
              <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <Brush className="h-8 w-8 text-accent-600" />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Ilustración</span>
            </motion.div>

            <motion.div
              variants={iconVariants}
              className="flex flex-col items-center space-y-2"
            >
              <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <Monitor className="h-8 w-8 text-primary-600" />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Digital</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
