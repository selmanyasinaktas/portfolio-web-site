'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';

export default function LanguageSwitch() {
  const locale = useLocale(); // Mevcut dil
  const router = useRouter(); // Router objesi
  const pathname = usePathname(); // Mevcut URL yolu
  const [isOpen, setIsOpen] = useState(false); // Menü açık/kapalı durumu
  const [isLoading, setIsLoading] = useState(false); // Yükleme durumu

  // Dil değiştirme işlemi
  const switchLocale = async (newLocale: string) => {
    setIsLoading(true);

    // URL'deki mevcut locale'i kaldır ve yeni locale ile değiştir
    const pathWithoutLocale = pathname.startsWith(`/${locale}`)
      ? pathname.replace(`/${locale}`, '')
      : pathname;

    const newPath = `/${newLocale}${pathWithoutLocale}`;
    await router.push(newPath); // Yeni dile yönlendir

    setIsLoading(false);
    setIsOpen(false); // Menü kapat
  };

  return (
    <div className="relative">
      {/* Açılır Menü Butonu */}
      <button
        disabled={isLoading}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className="flex items-center px-4 py-2 space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white focus:outline-none"
      >
        {isLoading ? (
          <svg
            className="animate-spin h-5 w-5 text-blue-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8h8a8 8 0 11-16 0z"
            ></path>
          </svg>
        ) : (
          <span className="uppercase font-medium">{locale}</span>
        )}

        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dil Seçimi Açılır Menüsü */}
      {isOpen && (
        <div className="absolute right-0 mt-2 py-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg z-10">
          {['tr', 'en'].map((lang) => (
            <button
              key={lang}
              onClick={() => switchLocale(lang)}
              className={`block w-full px-4 py-2 text-left text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-colors duration-150 ${
                locale === lang
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-700 dark:text-gray-300'
              }`}
            >
              {lang === 'tr' ? 'Türkçe' : 'English'}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
