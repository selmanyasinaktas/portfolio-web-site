'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import AOS from 'aos'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import {
  Navigation,
  Pagination,
  Autoplay,
  EffectCoverflow,
} from 'swiper/modules'
import { useInView } from 'react-intersection-observer'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa'

export default function Home() {
  const t = useTranslations('home')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    })
    setMounted(true)
  }, [])

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  })

  const socialLinks = [
    {
      icon: FaGithub,
      href: 'https://github.com/selmanyasinaktas',
      label: 'GitHub',
    },
    {
      icon: FaLinkedin,
      href: 'https://www.linkedin.com/in/selman-yasin-akta%C5%9F-34243a253/',
      label: 'LinkedIn',
    },
    {
      icon: FaMedium,
      href: 'https://medium.com/@selmanyasin',
      label: 'Medium',
    },
  ]

  const projects = [
    {
      id: 1,
      title: t('projects.project1.title'),
      description: t('projects.project1.description'),
      image: '/images/randevu.png',
      tags: ['Vue', 'Tailwind CSS', 'Bootstrap', 'Asp.Net', 'PostgreSQL'],
    },
    {
      id: 2,
      title: t('projects.project2.title'),
      description: t('projects.project2.description'),
      image: '/images/questionsolver1.png',
      tags: ['Vue', 'Tailwind CSS', 'Asp.Net Core', 'PostgreSQL'],
    },
    {
      id: 3,
      title: t('projects.project3.title'),
      description: t('projects.project3.description'),
      image: '/images/portfoliowebsite.png',
      tags: ['Angular'],
    },
  ]

  const skills = [
    { name: 'Vue.js', level: 90 },
    { name: 'React / Next.js', level: 80 },
    { name: 'ASP.NET Core', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'PostgreSQL', level: 75 },
  ]

  if (!mounted) return null

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-950 dark:to-blue-950" />

        <div className="container mx-auto px-4 py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Sol taraf - Metin içeriği */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-6 inline-block px-6 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full"
              >
                <span className="text-blue-600 dark:text-blue-400">
                  {t('hero.welcome')}
                </span>
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-blue-600">
                {t('hero.greeting')}{' '}
                <motion.span
                  animate={{
                    rotate: [0, 20, -10, 10, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 1,
                    ease: 'easeInOut',
                  }}
                  className="inline-block"
                >
                  👋
                </motion.span>
                <br />
                <TypeAnimation
                  sequence={[t('hero.role1'), 1000, t('hero.role2'), 1000]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-blue-400 dark:text-blue-400"
                />
              </h1>

              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                {t('hero.description')}
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact"
                  className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                >
                  {t('hero.contactButton')}
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#projects"
                  className="px-8 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                  {t('hero.projectsButton')}
                </motion.a>
              </div>

              <div className="flex gap-4 justify-center lg:justify-start">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Sağ taraf - Avatar/İllüstrasyon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative w-full max-w-lg mx-auto">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <Image
                    src="/images/avatar.png"
                    alt="Profile"
                    width={500}
                    height={500}
                    className="rounded-2xl shadow-2xl"
                    priority
                  />
                </motion.div>

                {/* Dekoratif elementler */}
                <div className="absolute -z-10 inset-0 bg-gradient-to-tr from-blue-400/20 to-purple-400/20 rounded-2xl blur-3xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-950 dark:to-blue-950"
      >
        <div className="container mx-auto px-4">
          <h2
            data-aos="fade-up"
            className="text-4xl font-bold text-center mb-12 gradient-text"
          >
            {t('projects.title')}
          </h2>
          <div data-aos="fade-up" data-aos-delay="200">
            <Swiper
              modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              slidesPerView="auto"
              coverflowEffect={{
                rotate: 50,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true,
              }}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              className="!pb-12"
            >
              {projects.map((project) => (
                <SwiperSlide
                  key={project.id}
                  className="w-[300px] sm:w-[350px] md:w-[400px]"
                >
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="glass-card p-4 h-full mx-4"
                  >
                    <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transform hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-blue-700 dark:text-blue-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={ref} className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4">
          <h2
            data-aos="fade-up"
            className="text-4xl font-bold text-center mb-12 gradient-text"
          >
            {t('skills.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
                data-aos-delay={index * 100}
                className="glass-card p-6 transform hover:scale-105 transition-transform duration-300"
              >
                <h3 className="text-lg font-semibold mb-4 text-blue-700 dark:text-blue-300">
                  {skill.name}
                </h3>
                <div className="relative h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="absolute h-full bg-gradient-to-r from-blue-500 to-blue-700 dark:from-blue-600 dark:to-blue-400"
                  />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  {skill.level}%
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-950 dark:to-blue-950"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2
              data-aos="fade-up"
              className="text-4xl font-bold mb-8 gradient-text"
            >
              {t('contact.title')}
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-xl text-gray-600 dark:text-gray-300 mb-8"
            >
              {t('contact.description')}
            </p>
            <motion.a
              href="mailto:selmanyasin@gmail.com"
              className="inline-flex items-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-aos="fade-up"
              data-aos-delay="200"
            >
              {t('contact.cta')}
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
