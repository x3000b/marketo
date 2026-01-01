'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Search, Lightbulb, Rocket, BarChart3, CheckCircle } from 'lucide-react';

export default function Process() {
  const t = useTranslations('process');

  const steps = [
    {
      icon: Search,
      title: t('step1.title'),
      description: t('step1.description'),
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Lightbulb,
      title: t('step2.title'),
      description: t('step2.description'),
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Rocket,
      title: t('step3.title'),
      description: t('step3.description'),
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: BarChart3,
      title: t('step4.title'),
      description: t('step4.description'),
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="process" className="relative py-20 bg-white dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
      {/* Animated Background with Blur */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-1/3 w-[400px] h-[400px] bg-gradient-to-br from-primary-400 to-accent-400 dark:from-primary-800 dark:to-accent-800 rounded-full filter blur-3xl opacity-25 dark:opacity-12"
          animate={{
            x: [0, 120, -120, 0],
            y: [0, 100, -100, 0],
            scale: [1, 1.3, 0.9, 1],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/3 w-[380px] h-[380px] bg-gradient-to-br from-accent-400 to-primary-400 dark:from-accent-800 dark:to-primary-800 rounded-full filter blur-3xl opacity-25 dark:opacity-12"
          animate={{
            x: [0, -130, 130, 0],
            y: [0, -110, 110, 0],
            scale: [1, 1.4, 0.85, 1],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          }}
        />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === steps.length - 1;
              
              return (
                <div key={index} className="relative">
                  <motion.div
                    variants={itemVariants}
                    className="flex flex-col md:flex-row items-start gap-8 group"
                  >
                    <div className="flex-shrink-0">
                      <motion.div
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg group-hover:shadow-2xl glow-effect relative overflow-hidden`}
                        whileHover={{ scale: 1.15, rotate: 12 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Icon className="w-10 h-10 text-white relative z-10 group-hover:scale-110 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </motion.div>
                    </div>

                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>

                  {!isLast && (
                    <div className="hidden md:block absolute left-10 top-20 w-0.5 h-12 bg-gradient-to-b from-primary-300 to-accent-300" />
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-primary text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <CheckCircle className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" />
            {t('cta')}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

