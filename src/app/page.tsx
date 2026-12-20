'use client';

import Image from "next/image";
import TypingAnimation from "./components/TypingAnimation";
import Header from "./components/Header";
import BackToTop from "./components/BackToTop";
import { useLanguage } from "./components/LanguageProvider";
import { t, projects, experience, education } from "./i18n";

export default function Home() {
  const { lang } = useLanguage();
  const tr = t[lang];
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      <Header />
      
      {/* background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-green-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-60 left-1/3 w-1 h-1 bg-yellow-400 rounded-full animate-pulse delay-700"></div>
        <div className="absolute bottom-60 right-1/3 w-2 h-2 bg-red-400 rounded-full animate-pulse delay-300"></div>
      </div>

      {/* main content */}
      <div className="relative z-10 container mx-auto px-6 pt-24 pb-12 lg:pt-32 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          
          {/* left section - introduction */}
          <div className="space-y-8">
            {/* greeting */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-white">
                <TypingAnimation 
                  names={[
                    "Alexis",
                    "Jessie",
                    "Allan",
                    "Jess4lxy"
                  ]}
                  baseText={tr.greeting}
                  typingSpeed={120}
                  deletingSpeed={60}
                  pauseTime={2500}
                />
              </h1>
              
              <div className="text-xl lg:text-2xl text-green-400 font-mono">
                &lt; {tr.role} /&gt;
              </div>
            </div>

            {/* description */}
            <p className="text-gray-300 text-lg lg:text-xl leading-relaxed max-w-lg">
              {tr.about}
            </p>

            {/* contact links */}
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://github.com/Jess4lxy" 
                target="_blank" 
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-white"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              
              <a 
                href="https://linkedin.com/in/alexis-martinez-ab7b8b33b" 
                target="_blank" 
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-white"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              
              <a 
                href="mailto:alex.mtz.rv17@gmail.com" 
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-white"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {tr.contact}
              </a>
            </div>

            {/* action buttons */}
            <div className="flex flex-wrap gap-4">
              <a href="#proyectos" className="inline-block px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105">
                {tr.viewProjects}
              </a>
            </div>
          </div>

          {/* right section - visual elements */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* profile photo — drop your image at public/foto.jpg */}
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full border-4 border-gray-600 overflow-hidden relative bg-gradient-to-br from-gray-700 to-gray-900">
                <Image
                  src="/foto.jpg"
                  alt="Alexis Martínez"
                  fill
                  sizes="(min-width: 1024px) 24rem, 20rem"
                  className="object-cover"
                  priority
                />
              </div>

              {/* floating tech icons */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm animate-bounce">
                TS
              </div>
              <div className="absolute top-20 -right-8 w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center text-black font-bold text-xs animate-bounce delay-300">
                JS
              </div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-sm animate-bounce delay-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-sm animate-bounce delay-700">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <div className="absolute top-20 -left-8 w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs animate-bounce delay-1000">
                R
              </div>
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-sm animate-bounce delay-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* experience & education */}
      <section id="experiencia" className="relative z-10 container mx-auto px-6 pb-20 lg:pb-28 scroll-mt-20">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-10">{tr.aboutMe}</h2>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-green-400 mb-6">{tr.experience}</h3>
            <div className="space-y-6">
              {experience.map((item) => (
                <div key={item.org} className="border-l-2 border-gray-700 pl-4">
                  <div className="text-white font-semibold">{item.role[lang]}</div>
                  <div className="text-gray-400 text-sm">{item.org} · {item.period[lang]}</div>
                  <p className="text-gray-300 mt-2">{item.desc[lang]}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-green-400 mb-6">{tr.education}</h3>
            <div className="space-y-6">
              {education.map((item) => (
                <div key={item.org} className="border-l-2 border-gray-700 pl-4">
                  <div className="text-white font-semibold">{item.title[lang]}</div>
                  <div className="text-gray-400 text-sm">{item.org} · {item.period[lang]}</div>
                  <p className="text-gray-300 mt-2">{item.desc[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* projects */}
      <section id="proyectos" className="relative z-10 container mx-auto px-6 pb-20 lg:pb-28 scroll-mt-20">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-10">{tr.projects}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-green-500/50 transition-colors"
            >
              <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.description[lang]}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech) => (
                  <span key={tech} className="text-xs font-mono px-2 py-1 bg-gray-900 text-green-400 rounded">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.repo} target="_blank" className="text-sm text-white hover:text-green-400 transition-colors">
                  {tr.code} →
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" className="text-sm text-green-400 hover:text-green-300 transition-colors">
                    Demo →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <BackToTop />
    </div>
  );
}
