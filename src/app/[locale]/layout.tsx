import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import { ThemeProvider } from '@/context/ThemeContext'
import { NextIntlClientProvider } from 'next-intl'
import { notFound } from 'next/navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Selman Yasin Aktaş | Full Stack Developer',
    template: '%s | Selman Yasin Aktaş',
  },
  description:
    'Full Stack Developer specializing in Vue.js, React, Next.js, and ASP.NET Core. Building modern web applications with a focus on user experience and performance.',
  keywords: [
    'Selman Yasin Aktaş',
    'Selman Yasin Aktas',
    'Full Stack Developer',
    'Web Developer',
    'Frontend Developer',
    'Backend Developer',
    'Vue.js Developer',
    'React Developer',
    'Next.js Developer',
    'ASP.NET Core Developer',
    'TypeScript',
    'JavaScript',
    'Portfolio',
    'Turkey',
    'Türkiye',
  ],
  authors: [
    { name: 'Selman Yasin Aktaş', url: 'https://selmanyasinaktas.vercel.app' },
  ],
  creator: 'Selman Yasin Aktaş',
  publisher: 'Selman Yasin Aktaş',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    alternateLocale: 'en_US',
    url: 'https://selmanyasinaktas.vercel.app',
    siteName: 'Selman Yasin Aktaş Portfolio',
    title: 'Selman Yasin Aktaş | Full Stack Developer',
    description:
      'Full Stack Developer specializing in modern web technologies. Building innovative and user-friendly web applications.',
    images: [
      {
        url: '/images/avatar.png',
        width: 500,
        height: 500,
        alt: 'Selman Yasin Aktaş - Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selman Yasin Aktaş | Full Stack Developer',
    description:
      'Full Stack Developer Portfolio - Building modern web applications',
    creator: '@syasinakts',
    images: ['/images/avatar.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'd1787663cfe8bd82',
  },
  alternates: {
    canonical: 'https://selmanyasinaktas.vercel.app',
    languages: {
      'tr-TR': 'https://selmanyasinaktas.vercel.app/tr',
      'en-US': 'https://selmanyasinaktas.vercel.app/en',
    },
  },
}

async function getMessages(locale: string) {
  try {
    return (await import(`@/messages/${locale}.json`)).default
  } catch (error) {
    console.error(`Mesaj dosyası yüklenirken hata oluştu: ${error}`)
    notFound()
  }
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!locale) {
    console.error('Locale bulunamadı.')
    notFound()
  }

  const messages = await getMessages(locale)

  return (
    <html lang={locale} className="h-full scroll-smooth">
      <head>
        <link rel="icon" href="/images/favicon.png" />
        <link rel="apple-touch-icon" href="/images/favicon.png" />
        <meta name="theme-color" content="#3B82F6" />
      </head>
      <body
        className={`${inter.className} h-full bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark`}
      >
        <ThemeProvider>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">{children}</main>
              <Footer />
              <ScrollToTop />
            </div>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
