import React, { useState, useEffect } from 'react';
import { Github, Mail, Code2, Briefcase, User, Award, Phone, MessageCircle } from 'lucide-react';

import Section from './components/Section';
import ProjectCard from './components/ProjectCard';
import ExperienceCard from './components/ExperienceCard';
import NavButton from './components/NavButton';
import MobileNavButton from './components/MobileNavButton';
import SocialLink from './components/SocialLink';
import ContactInfo from './components/ContactInfo';
import SkillCategory from './components/SkillCategory';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'experience', 'projects', 'skills'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'about', label: 'About Me', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: Code2 },
    { id: 'skills', label: 'Skills', icon: Award }
  ];

  const projects = [
    {
      title: "BOOKLETz",
      description: "A room booking website",
      tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Prisma"],
      link: "https://github.com/JELLETz/BOOKLETz"
    },
    {
      title: "Redpanda",
      description: "Full-stack food ordering website",
      tech: ["React", "Tailwind CSS", "Springboot", "PostgreSQL"],
      link: "https://github.com/JELLETz/Redpanda"
    },
    {
      title: "Auto Chaining",
      description: "An automated gameplay programming project",
      tech: ["Robot.js", "Tesseract.js"],
      link: "https://github.com/JELLETz/AutoChaining"
    }
  ];

  const experiences = [
    {
      role: "Intern Fullstack Developer",
      company: "Smart Shift Solution Co., Ltd.",
      period: "May - July 2025",
      description: "Built and maintained multiple client projects with focus on performance"
    }
  ];

  const skills = [
    {
      category: "Programming Languages",
      items: [
        { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "Kotlin", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
        { name: "C++", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
        { name: "Java", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      ]
    },
    {
      category: "Frontend",
      items: [
        { name: "React.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Next.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
        { name: "Tailwind CSS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "Bootstrap", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Spring Boot", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
        { name: "Express.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
        { name: "Prisma", img: "https://cdn.simpleicons.org/prisma/2D3748" },
      ]
    },
    {
      category: "Database",
      items: [
        { name: "PostgreSQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
        { name: "MongoDB", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      ]
    },
    {
      category: "Data Analytics",
      items: [
        { name: "Pandas", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
        { name: "Redis", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
        { name: "Apache Spark", img: "https://cdn.simpleicons.org/apachespark/E25A1C" }
      ]
    }
  ];

  const socialLinks = [
    { href: "https://github.com/JELLETz", icon: Github, hoverColor: "hover:bg-blue-500" },
    { href: "mailto:natsitdido@email.com", icon: Mail, hoverColor: "hover:bg-red-500" }
  ];

  const contactInfos = [
    { info: "096-735-9018", icon: Phone, hoverColor: "hover:text-blue-500" },
    { info: "didonakub (Line Id)", icon: MessageCircle, hoverColor: "hover:text-green-500" },
    { info: "natsitdido@gmail.com", icon: Mail, hoverColor: "hover:text-red-500" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100">
      <div className="flex flex-col lg:flex-row">
        {/* Left Sidebar - Sticky */}
        <div className="w-full lg:w-2/5 lg:h-screen lg:sticky lg:top-0 p-6 md:p-12 flex flex-col justify-start pt-12 lg:pt-24 lg:border-r border-gray-700/50 overflow-hidden">
          <div className="space-y-8">
            <div className="animate-fade-in">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Hi, I'm <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Natsit</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 mb-8">Second-Year Computer Engineering student</p>
            </div>

            {/* Desktop Navigation */}
            <nav className="space-y-4 hidden lg:block">
              {navItems.map((item) => (
                <NavButton
                  key={item.id}
                  {...item}
                  isActive={activeSection === item.id}
                  onClick={() => scrollToSection(item.id)}
                />
              ))}
            </nav>

            {/* Mobile Navigation */}
            <nav className="flex lg:hidden overflow-x-auto gap-4 pb-4">
              {navItems.map((item) => (
                <MobileNavButton
                  key={item.id}
                  {...item}
                  isActive={activeSection === item.id}
                  onClick={() => scrollToSection(item.id)}
                />
              ))}
            </nav>

            {/* Social Links */}
            <div className="flex gap-4 pt-8">
              {socialLinks.map((link, index) => (
                <SocialLink key={index} {...link} />
              ))}
            </div>
            <div className="pt-6 space-y-3 border-t border-gray-700/50">
              {contactInfos.map((contact, index) => (
                <ContactInfo key={index} {...contact} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Content - Scrollable */}
        <div className="w-full lg:w-3/5 p-6 md:p-12 space-y-20 lg:space-y-32">
          {/* About Me Section */}
          <Section id="about" icon={User} title="About Me">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Hello! I'm Natsit, a dedicated Second-Year Computer Engineering student focused on turning theory into practical, functional solutions.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I am enthusiastic about continuous learning and proactively embrace technical challenges. My current goal is to secure hands-on experience through an internship, where I can apply my combined Development and Data skills to meaningful real-world projects and accelerate my growth as a versatile professional.
              </p>
            </div>
          </Section>

          {/* Experience Section */}
          <Section id="experience" icon={Briefcase} title="Experience">
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <ExperienceCard key={index} {...exp} />
              ))}
            </div>
          </Section>

          {/* Projects Section */}
          <Section id="projects" icon={Code2} title="Projects">
            <div className="grid gap-6">
              {projects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </Section>

          {/* Skills Section */}
          <Section id="skills" icon={Award} title="Skills">
            <div className="space-y-10">
              {skills.map((skillCategory, index) => (
                <SkillCategory key={index} {...skillCategory} />
              ))}
            </div>

            {/* Footer */}
            <div className="pt-16 text-center text-gray-500">
              <p>© 2025 Natsit Buraphatsrilert.</p>
            </div>
          </Section>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            width: 0%;
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}