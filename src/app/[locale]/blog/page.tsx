'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

// Sample blog posts data
const posts = [
  {
    id: 1,
    title: 'Getting Started with Next.js 13',
    description: 'Learn how to build modern web applications with Next.js 13 and its new app directory feature.',
    category: 'webDev',
    image: '/blog1.jpg',
    date: '2023-12-01',
    readTime: '5 min'
  },
  {
    id: 2,
    title: 'Cybersecurity Best Practices',
    description: 'Essential security practices to protect your web applications from common vulnerabilities.',
    category: 'security',
    image: '/blog2.jpg',
    date: '2023-11-28',
    readTime: '8 min'
  },
  {
    id: 3,
    title: 'Modern UI Design Principles',
    description: 'Explore the key principles of modern UI design and how to implement them in your projects.',
    category: 'design',
    image: '/blog3.jpg',
    date: '2023-11-25',
    readTime: '6 min'
  },
  {
    id: 4,
    title: 'Advanced React Patterns',
    description: 'Deep dive into advanced React patterns and how to use them effectively.',
    category: 'webDev',
    image: '/blog4.jpg',
    date: '2023-11-22',
    readTime: '10 min'
  },
  {
    id: 5,
    title: 'Web Security Fundamentals',
    description: 'Understanding the basics of web security and common attack vectors.',
    category: 'security',
    image: '/blog5.jpg',
    date: '2023-11-20',
    readTime: '7 min'
  },
  {
    id: 6,
    title: 'UI/UX Design Trends 2024',
    description: 'Upcoming design trends that will shape the future of web and mobile interfaces.',
    category: 'design',
    image: '/blog6.jpg',
    date: '2023-11-18',
    readTime: '5 min'
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Blog() {
  const t = useTranslations('blog');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredPosts = selectedCategory === 'all'
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-950 dark:to-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            {t('title')}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('description')}
          </p>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {Object.entries(t.raw('categories')).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === key
                  ? 'bg-blue-600 dark:bg-blue-500 text-white'
                  : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700'
              }`}
            >
              {value as string}
            </button>
          ))}
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              variants={item}
              className="glass-card group hover:scale-105 transition-transform duration-300"
            >
              <div className="relative h-48 rounded-t-xl overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-blue-600 dark:text-blue-400">
                    {post.date}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {post.title}
                </h2>

                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {post.description}
                </p>

                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                >
                  {t('readMore')}
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
