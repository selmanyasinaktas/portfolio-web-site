'use client'

import { motion } from 'framer-motion'
import { HiAcademicCap, HiBriefcase, HiCode, HiUser } from 'react-icons/hi'
import React, { memo } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useTranslations } from 'next-intl'

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const MemoizedSkillList = memo(({ skills }: { skills: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {skills.map((skill, index) => (
      <span
        key={index}
        className="px-3 py-1 bg-gradient-to-r from-blue-400 to-blue-600 dark:from-blue-700 dark:to-blue-900 text-white rounded-full text-sm shadow-md"
      >
        {skill}
      </span>
    ))}
  </div>
))

MemoizedSkillList.displayName = 'SkillList'

export default function About() {
  const t = useTranslations('about')

  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    })
  }, [])

  const certifications = [
    {
      name: t('certifications.certification1.name'),
      issuer: t('certifications.certification1.issuer'),
      date: t('certifications.certification1.date'),
    },
    {
      name: t('certifications.certification2.name'),
      issuer: t('certifications.certification2.issuer'),
      date: t('certifications.certification2.date'),
    },
    {
      name: t('certifications.certification3.name'),
      issuer: t('certifications.certification3.issuer'),
      date: t('certifications.certification3.date'),
    },
    {
      name: t('certifications.certification4.name'),
      issuer: t('certifications.certification4.issuer'),
      date: t('certifications.certification4.date'),
    },
    {
      name: t('certifications.certification5.name'),
      issuer: t('certifications.certification5.issuer'),
      date: t('certifications.certification5.date'),
    },
    {
      name: t('certifications.certification6.name'),
      issuer: t('certifications.certification6.issuer'),
      date: t('certifications.certification6.date'),
    },
    {
      name: t('certifications.certification7.name'),
      issuer: t('certifications.certification7.issuer'),
      date: t('certifications.certification7.date'),
    },
    {
      name: t('certifications.certification8.name'),
      issuer: t('certifications.certification8.issuer'),
      date: t('certifications.certification8.date'),
    },
  ]

  const skills = {
    technical: [
      'JavaScript',
      'Vue',
      'React',
      'Angular',
      'Next',
      'NodeJs',
      'Asp.Net Core',
      'TypeScript',
      'Docker',
      'AWS',
    ],
    soft: [
      t('skills.problemSolving'),
      t('skills.teamWork'),
      t('skills.communication'),
      t('skills.projectManagement'),
    ],
  }

  const experience = [
    {
      position: t('experience.position1'),
      company: t('experience.company1'),
      period: `07.2024 - ${t('experience.present')}`,
      description: t('experience.description1'),
    },
    {
      position: t('experience.position2'),
      company: t('experience.company2'),
      period: '07.2021 - 08.2021',
      description: t('experience.description2'),
    },
  ]

  return (
    <div className="min-h-screen py-24 pb-10  bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-950 dark:to-blue-950">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Experience Section */}
        <section className="mb-16" data-aos="fade-right">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="flex items-center mb-6">
              <HiBriefcase className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {t('experience.title')}
              </h2>
            </div>
            <div className="space-y-6">
              {experience.map((item, index) => (
                <div
                  key={index}
                  className="border-l-4 border-blue-600 dark:border-blue-400 pl-4"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {item.position}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.company} | {item.period}
                  </p>
                  <p className="mt-2 text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="mb-16" data-aos="fade-left">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="flex items-center mb-6">
              <HiAcademicCap className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {t('education.title')}
              </h2>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {t('education.degree')}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t('education.university')} | {t('education.period')}
              </p>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                {t('education.description')}
              </p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-16" data-aos="zoom-in">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="flex items-center mb-6">
              <HiCode className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {t('skills.title')}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Technical Skills */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {t('skills.technicalTitle')}
                </h3>
                <MemoizedSkillList skills={skills.technical} />
              </div>
              {/* Soft Skills */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {t('skills.softTitle')}
                </h3>
                <MemoizedSkillList skills={skills.soft} />
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section data-aos="fade-up">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="flex items-center mb-6">
              <HiUser className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {t('certifications.title')}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 shadow-md"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {cert.issuer} | {cert.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  )
}
