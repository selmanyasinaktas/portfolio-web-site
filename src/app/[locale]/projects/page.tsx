'use client'

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import Image from 'next/image'
import CardFlip from '@/components/CardFlip'
import { motion } from 'framer-motion'
import { useTranslations, useMessages } from 'next-intl'
import { HiExternalLink } from 'react-icons/hi'

export default function Projects() {
  const t = useTranslations('home')
  const p = useTranslations('projects')
  const messages = useMessages() as any

  const projects = [
    {
      id: 1,
      title: t('projects.project1.title'),
      description: t('projects.project1.description'),
      images: [
        '/images/randevu1.png',
        '/images/randevu2.png',
        '/images/randevu3.png',
      ],
      technologies: messages.home.projects.project1.tags,
      githubLink: 'https://github.com/selmanyasinaktas/e-randevu',
      liveLink: 'https://randevuburada.com',
    },
    {
      id: 2,
      title: t('projects.project2.title'),
      description: t('projects.project2.description'),
      images: ['/images/questionsolver1.png', '/images/questionsolver2.png'],
      technologies: messages.home.projects.project2.tags,
      githubLink: 'https://github.com/selmanyasinaktas/questionsolver',
      liveLink: 'https://syfony.randevuburada.com',
    },
    {
      id: 3,
      title: t('projects.project3.title'),
      description: t('projects.project3.description'),
      images: ['/images/portfoliowebsite.png'],
      technologies: messages.home.projects.project3.tags,
      githubLink: 'https://github.com/selmanyasinaktas/questionsolver',
      liveLink: 'https://yasin.randevuburada.com',
    },
  ]

  return (
    <div className="min-h-screen py-24 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-950 dark:to-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            {p('pageTitle')}
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            {p('pageDescription')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex flex-col items-center justify-between gap-4"
            >
              <CardFlip
                frontContent={
                  <Swiper
                    modules={[Pagination, Autoplay]}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    className="h-full rounded-lg overflow-hidden"
                  >
                    {project.images.map((img, imgIndex) => (
                      <SwiperSlide key={imgIndex}>
                        <div className="relative w-full h-[300px]">
                          <Image
                            src={img}
                            alt={project.title}
                            fill
                            className="object-cover rounded-lg"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                }
                backContent={
                  <div className="p-6 flex flex-col justify-between h-[300px] bg-white dark:bg-gray-800 rounded-lg">
                    <div>
                      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white truncate">
                        {project.title}
                      </h2>
                      <p className="mb-4 text-gray-600 dark:text-gray-300 line-clamp-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech: string) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-gradient-to-r from-blue-400 to-blue-600 text-white text-sm rounded-full truncate"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                }
              />
              <div className="flex gap-4 w-full px-4">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-lg hover:from-blue-500 hover:to-blue-700 transition-all duration-300"
                  onClick={(e) => e.stopPropagation()}
                >
                  <HiExternalLink className="mr-2" />
                  {p('viewDemo')}
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
