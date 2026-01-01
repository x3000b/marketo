'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Palette, 
  Share2, 
  TrendingUp, 
  FileText, 
  Users,
  ArrowRight 
} from 'lucide-react';

export default function Services() {
  const t = useTranslations('services');

  const services = [
    {
      icon: BarChart3,
      title: t('digital.title'),
      description: t('digital.description'),
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Palette,
      title: t('branding.title'),
      description: t('branding.description'),
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Share2,
      title: t('social.title'),
      description: t('social.description'),
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: TrendingUp,
      title: t('seo.title'),
      description: t('seo.description'),
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: FileText,
      title: t('content.title'),
      description: t('content.description'),
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Users,
      title: t('consulting.title'),
      description: t('consulting.description'),
      gradient: 'from-rose-500 to-pink-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      },
    },
  };

  return (
    <section id="services" className="relative py-20 bg-white dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
      {/* Animated Background with Blur */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-0 w-96 h-96 bg-primary-300 dark:bg-primary-800 rounded-full filter blur-3xl opacity-20 dark:opacity-10"
          animate={{
            x: [0, 200, 0],
            y: [0, -100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-300 dark:bg-accent-800 rounded-full filter blur-3xl opacity-20 dark:opacity-10"
          animate={{
            x: [0, -200, 0],
            y: [0, 100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover-lift overflow-hidden"
                whileHover={{ y: -10 }}
              >
                {/* Background gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                {/* Decorative corner element */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 rounded-bl-full transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <motion.div
                    className="flex items-center text-primary-600 dark:text-primary-400 font-semibold group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-5 h-5 ml-2 rtl:mr-2 rtl:ml-0 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
