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
    <section id="services" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
                className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
                whileHover={{ y: -10 }}
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <motion.div
                  className="flex items-center text-primary-600 dark:text-primary-400 font-semibold"
                  whileHover={{ x: 5 }}
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-5 h-5 ml-2 rtl:mr-2 rtl:ml-0" />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
