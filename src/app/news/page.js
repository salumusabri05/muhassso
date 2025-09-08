'use client';

import { motion } from 'framer-motion';
import Card from '@/components/Card';

/**
 * News Page
 * 
 * Displays news, announcements, and updates from MUHASSO
 */
export default function News() {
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

  // Sample news data
  const latestNews = [
    {
      id: 1,
      title: "MUHASSO Awarded Community Service Grant",
      description: "The organization has been awarded a prestigious grant to support its community health initiatives in rural areas of Tanzania.",
      date: "Aug 28, 2025",
      category: "Announcement",
      imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
      link: "/news/community-service-grant"
    },
    {
      id: 2,
      title: "New Leadership Team Elected",
      description: "MUHASSO announces its newly elected leadership team for the 2025-2026 academic year. Meet the students who will guide the organization forward.",
      date: "Aug 15, 2025",
      category: "Organization",
      imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
      link: "/news/new-leadership-team"
    },
    {
      id: 3,
      title: "Research Partnership with Global Health Institute",
      description: "MUHASSO has established a new partnership with the Global Health Institute to provide research opportunities for students.",
      date: "Aug 5, 2025",
      category: "Partnership",
      imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80",
      link: "/news/research-partnership"
    },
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">News & Updates</h1>
            <p className="text-xl text-white/80">
              Stay informed about the latest announcements, achievements, and updates from MUHASSO.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Latest News */}
      <motion.section 
        className="py-16 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Latest News</h2>
            <p className="text-slate-600 dark:text-slate-400">
              The most recent news and announcements from MUHASSO.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestNews.map((news, index) => (
              <Card
                key={news.id}
                title={news.title}
                description={news.description}
                imageUrl={news.imageUrl}
                category={news.category}
                date={news.date}
                link={news.link}
                variant={index % 3 === 0 ? 'primary' : index % 3 === 1 ? 'secondary' : 'neutral'}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Newsletter Signup */}
      <motion.section 
        className="py-16 bg-gray-50 dark:bg-slate-800"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-8 md:p-12 max-w-3xl mx-auto">
            <motion.div variants={itemVariants} className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
              <p className="text-slate-600 dark:text-slate-400">
                Subscribe to our newsletter to receive the latest news and updates from MUHASSO directly in your inbox.
              </p>
            </motion.div>
            
            <motion.form variants={itemVariants} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="first-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="first-name"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>
                <div>
                  <label htmlFor="last-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="last-name"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>
              <div className="flex items-start">
                <input
                  id="privacy"
                  type="checkbox"
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 mt-1"
                />
                <label htmlFor="privacy" className="ml-2 block text-sm text-slate-600 dark:text-slate-400">
                  I agree to receive newsletter emails and understand I can unsubscribe at any time.
                </label>
              </div>
              <div className="text-center pt-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-2xl shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 w-full sm:w-auto"
                >
                  Subscribe
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </motion.section>
    </>
  );
}
