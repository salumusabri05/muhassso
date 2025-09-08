'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

/**
 * Gallery Page
 * 
 * Displays photos from MUHASSO events, activities, and community outreach
 */
export default function Gallery() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.1,
        when: "beforeChildren",
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  // Sample gallery categories
  const categories = [
    "All Photos",
    "Events",
    "Community Outreach",
    "Conferences",
    "Student Activities"
  ];

  // Sample gallery images
  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1576089172869-4f5f6f315620?auto=format&fit=crop&w=800&q=80",
      alt: "Annual Health Conference",
      category: "Conferences"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1666214277730-e9c7e755e5a5?auto=format&fit=crop&w=800&q=80",
      alt: "Community Health Outreach",
      category: "Community Outreach"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1581093458791-9a5e7f52bd70?auto=format&fit=crop&w=800&q=80",
      alt: "Research Symposium",
      category: "Events"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&w=800&q=80",
      alt: "Leadership Workshop",
      category: "Events"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=800&q=80",
      alt: "World Health Day Celebration",
      category: "Events"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80",
      alt: "Mental Health Awareness Week",
      category: "Student Activities"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
      alt: "Medical Students Association",
      category: "Student Activities"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09980?auto=format&fit=crop&w=800&q=80",
      alt: "Nursing Students Association",
      category: "Student Activities"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1587854680352-936b22b91030?auto=format&fit=crop&w=800&q=80",
      alt: "Pharmacy Students Association",
      category: "Student Activities"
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Gallery</h1>
            <p className="text-xl text-white/80">
              Explore photos from MUHASSO events, activities, and community outreach programs.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Gallery Categories */}
      <motion.section 
        className="py-8 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 sticky top-16 z-20 backdrop-blur-sm bg-white/90 dark:bg-slate-900/90"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
                  ${index === 0 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-100 dark:hover:bg-blue-900/30'}
                `}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Gallery Grid */}
      <motion.section 
        className="py-16 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image) => (
              <motion.div 
                key={image.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg aspect-square cursor-pointer"
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors z-10"></div>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <h3 className="text-white font-semibold text-lg drop-shadow-md">
                    {image.alt}
                  </h3>
                  <p className="text-white/80 text-sm drop-shadow-md">
                    {image.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Load More Button */}
      <motion.section 
        className="pb-16 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-2xl shadow-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
          >
            Load More Photos
          </motion.button>
        </div>
      </motion.section>
    </>
  );
}
