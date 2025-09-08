'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

/**
 * Resources Page
 * 
 * Provides access to educational resources, documents, and tools
 */
export default function Resources() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.1,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  // Sample resources categories and items
  const resourceCategories = [
    {
      title: "Academic Resources",
      icon: "📚",
      items: [
        { name: "Study Guides", link: "/resources/study-guides" },
        { name: "Research Papers", link: "/resources/research-papers" },
        { name: "Lecture Notes", link: "/resources/lecture-notes" },
        { name: "Academic Calendars", link: "/resources/academic-calendars" },
      ]
    },
    {
      title: "Career Development",
      icon: "💼",
      items: [
        { name: "Resume Templates", link: "/resources/resume-templates" },
        { name: "Interview Tips", link: "/resources/interview-tips" },
        { name: "Internship Opportunities", link: "/resources/internships" },
        { name: "Career Guides", link: "/resources/career-guides" },
      ]
    },
    {
      title: "Research Resources",
      icon: "🔬",
      items: [
        { name: "Research Methodologies", link: "/resources/methodologies" },
        { name: "Data Analysis Tools", link: "/resources/data-analysis" },
        { name: "Publication Guidelines", link: "/resources/publication" },
        { name: "Research Ethics", link: "/resources/ethics" },
      ]
    },
    {
      title: "Health Information",
      icon: "🏥",
      items: [
        { name: "Clinical Guidelines", link: "/resources/clinical-guidelines" },
        { name: "Disease Information", link: "/resources/diseases" },
        { name: "Treatment Protocols", link: "/resources/treatments" },
        { name: "Healthcare Systems", link: "/resources/healthcare-systems" },
      ]
    }
  ];

  return (
    <>
      {/* Header */}
      <motion.section 
        className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 text-white"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Resources</h1>
            <p className="text-xl text-white/80">
              Access educational materials, research resources, career development tools, and more
              to support your academic and professional journey.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Resources Categories */}
      <motion.section 
        className="py-16 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resourceCategories.map((category, index) => (
              <motion.div 
                key={category.title}
                variants={itemVariants}
                className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{category.icon}</span>
                    <h3 className="text-2xl font-bold">{category.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {category.items.map((item) => (
                      <li key={item.name}>
                        <Link 
                          href={item.link}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
                        >
                          <span className="font-medium">{item.name}</span>
                          <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Featured Resources */}
      <motion.section 
        className="py-16 bg-gray-50 dark:bg-slate-800"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Resources</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Check out these highlighted resources that can help you excel in your studies and professional development.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Medical Reference Library",
                description: "Access to digital textbooks, journals, and references",
                icon: "📖",
                link: "/resources/medical-library"
              },
              {
                title: "Research Grant Database",
                description: "Find funding opportunities for your research projects",
                icon: "💰",
                link: "/resources/grants"
              },
              {
                title: "Clinical Skills Videos",
                description: "Learn clinical procedures through video tutorials",
                icon: "🎥",
                link: "/resources/clinical-videos"
              }
            ].map((resource, index) => (
              <motion.div 
                key={resource.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg"
              >
                <div className="text-4xl mb-4">{resource.icon}</div>
                <h3 className="text-xl font-bold mb-2">{resource.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">{resource.description}</p>
                <Link 
                  href={resource.link}
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                >
                  Access Resource
                  <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </>
  );
}
