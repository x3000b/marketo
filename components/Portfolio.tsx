'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, Users, Award } from 'lucide-react';

export default function Portfolio() {
  const t = useTranslations('portfolio');

  const projects = [
    {
      title: t('project1.title'),
      category: t('project1.category'),
      description: t('project1.description'),
      results: [
        { label: t('project1.result1.label'), value: t('project1.result1.value'), icon: TrendingUp },
        { label: t('project1.result2.label'), value: t('project1.result2.value'), icon: Users },
      ],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: t('project2.title'),
      category: t('project2.category'),
      description: t('project2.description'),
      results: [
        { label: t('project2.result1.label'), value: t('project2.result1.value'), icon: TrendingUp },
        { label: t('project2.result2.label'), value: t('project2.result2.value'), icon: Award },
      ],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: t('project3.title'),
      category: t('project3.category'),
      description: t('project3.description'),
      results: [
        { label: t('project3.result1.label'), value: t('project3.result1.value'), icon: TrendingUp },
        { label: t('project3.result2.label'), value: t('project3.result2.value'), icon: Users },
      ],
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="portfolio" className="relative py-20 bg-white dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
      {/* Animated Background with Blur */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-primary-300 dark:bg-primary-800 rounded-full filter blur-3xl opacity-20 dark:opacity-10"
          animate={{
            x: [0, -150, 150, 0],
            y: [0, 130, -130, 0],
            scale: [1, 1.3, 1, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-0 w-[420px] h-[420px] bg-accent-300 dark:bg-accent-800 rounded-full filter blur-3xl opacity-20 dark:opacity-10"
          animate={{
            x: [0, 160, -160, 0],
            y: [0, -140, 140, 0],
            scale: [1, 1.2, 1.1, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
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

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover-lift flex flex-col h-full"
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden group-hover:scale-110 transition-transform duration-500 flex-shrink-0`}>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"
                  whileHover={{ opacity: 0.6 }}
                  transition={{ duration: 0.3 }}
                />
                {/* Animated shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 dark:bg-gray-900/90 rounded-full text-sm font-semibold text-gray-900 dark:text-white">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="space-y-3 mb-6">
                  {project.results.map((result, idx) => {
                    const Icon = result.icon;
                    return (
                      <div key={idx} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-2" />
                          <span className="text-gray-600 dark:text-gray-400">{result.label}</span>
                        </div>
                        <span className="font-bold text-gray-900 dark:text-white">{result.value}</span>
                      </div>
                    );
                  })}
                </div>

                <motion.button
                  className="w-full py-3 bg-gradient-primary text-white rounded-lg font-semibold flex items-center justify-center space-x-2 rtl:space-x-reverse hover:shadow-xl glow-effect transition-all duration-300 group/btn relative overflow-hidden mt-auto"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">{t('viewCase')}</span>
                  <ExternalLink className="w-4 h-4 relative z-10 group-hover/btn:rotate-45 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

