'use client';

import { DarkModeProvider } from '@/contexts/DarkModeContext';
import { NextIntlClientProvider } from 'next-intl';
import { ReactNode } from 'react';

interface ProvidersProps {
  children: ReactNode;
  messages: Record<string, any>;
  locale: string;
}

export function Providers({ children, messages, locale }: ProvidersProps) {
  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <DarkModeProvider>
        {children}
      </DarkModeProvider>
    </NextIntlClientProvider>
  );
}