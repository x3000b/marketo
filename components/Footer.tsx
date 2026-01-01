'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Logo from './Logo';
import Link from 'next/link';
import { useLocale } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();

  const getLocalizedPath = (path: string) => {
    return `/${locale}${path}`;
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-1 md:col-span-2"
          >
            <Logo />
            <p className="mt-4 text-gray-400 dark:text-gray-500 max-w-md">
              {t('description')}
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white dark:text-gray-200 font-bold text-lg mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href={getLocalizedPath('/#services')} className="hover:text-primary-400 dark:hover:text-primary-500 transition-colors">
                  {t('services')}
                </Link>
              </li>
              <li>
                <Link href={getLocalizedPath('/#about')} className="hover:text-primary-400 dark:hover:text-primary-500 transition-colors">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link href={getLocalizedPath('/#contact')} className="hover:text-primary-400 dark:hover:text-primary-500 transition-colors">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white dark:text-gray-200 font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400 dark:text-gray-500">
              <li>hello@marketingcompany.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-800 dark:border-gray-900 mt-8 pt-8 text-center text-gray-400 dark:text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p>&copy; {new Date().getFullYear()} Marketo. {t('rights')}</p>
        </motion.div>
      </div>
    </footer>
  );
}
