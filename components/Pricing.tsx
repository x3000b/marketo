'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const t = useTranslations('pricing');

  const plans = [
    {
      name: t('plan1.name'),
      price: t('plan1.price'),
      period: t('plan1.period'),
      description: t('plan1.description'),
      features: [
        t('plan1.feature1'),
        t('plan1.feature2'),
        t('plan1.feature3'),
        t('plan1.feature4'),
        t('plan1.feature5'),
      ],
      popular: false,
      gradient: 'from-gray-500 to-gray-700',
    },
    {
      name: t('plan2.name'),
      price: t('plan2.price'),
      period: t('plan2.period'),
      description: t('plan2.description'),
      features: [
        t('plan2.feature1'),
        t('plan2.feature2'),
        t('plan2.feature3'),
        t('plan2.feature4'),
        t('plan2.feature5'),
        t('plan2.feature6'),
      ],
      popular: true,
      gradient: 'from-primary-500 to-accent-600',
    },
    {
      name: t('plan3.name'),
      price: t('plan3.price'),
      period: t('plan3.period'),
      description: t('plan3.description'),
      features: [
        t('plan3.feature1'),
        t('plan3.feature2'),
        t('plan3.feature3'),
        t('plan3.feature4'),
        t('plan3.feature5'),
        t('plan3.feature6'),
        t('plan3.feature7'),
      ],
      popular: false,
      gradient: 'from-purple-500 to-pink-500',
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
    <section id="pricing" className="relative py-20 bg-gradient-to-br from-gray-50 to-primary-50 dark:from-gray-800 dark:to-gray-900 transition-colors duration-300 overflow-hidden">
      {/* Animated Background with Blur */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-1/4 w-[520px] h-[520px] bg-gradient-to-br from-primary-400 to-accent-400 dark:from-primary-700 dark:to-accent-700 rounded-full filter blur-3xl opacity-30 dark:opacity-15"
          animate={{
            x: [0, 200, -200, 0],
            y: [0, 180, -180, 0],
            scale: [1, 1.4, 0.9, 1],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[480px] h-[480px] bg-gradient-to-br from-accent-400 to-primary-400 dark:from-accent-700 dark:to-primary-700 rounded-full filter blur-3xl opacity-30 dark:opacity-15"
          animate={{
            x: [0, -190, 190, 0],
            y: [0, -170, 170, 0],
            scale: [1, 1.3, 1.1, 1],
          }}
          transition={{
            duration: 33,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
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
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 flex flex-col h-full ${
                plan.popular
                  ? 'border-primary-500 dark:border-primary-400 scale-105'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
              whileHover={{ y: -5 }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-1 bg-gradient-primary text-white rounded-full text-sm font-semibold flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    {t('popular')}
                  </span>
                </div>
              )}

              <div className="text-center mb-8 flex-shrink-0">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className={`text-5xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                    {plan.price}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400 ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 relative overflow-hidden group/btn mt-auto ${
                  plan.popular
                    ? 'bg-gradient-primary text-white shadow-lg hover:shadow-xl glow-effect'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 hover:border-2 hover:border-primary-300 dark:hover:border-primary-600'
                }`}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">{t('getStarted')}</span>
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                )}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

