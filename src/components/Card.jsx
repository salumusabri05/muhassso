'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

/**
 * Card Component
 * 
 * A versatile card component that can be used for:
 * - Association cards
 * - Event cards
 * - News cards
 * - Resource cards
 * 
 * Props:
 * @param {string} title - The card title
 * @param {string} description - The card description/content
 * @param {string} imageUrl - URL to the image (optional)
 * @param {string} category - Category label (optional)
 * @param {string} link - URL to navigate to when clicked
 * @param {string} date - Date string (optional, for events/news)
 * @param {string} variant - Style variant ('primary', 'secondary', or 'neutral')
 * @param {boolean} featured - Whether this is a featured card (larger size)
 */
const Card = ({ 
  title, 
  description, 
  imageUrl, 
  category, 
  link = '#',
  date, 
  variant = 'primary', 
  featured = false 
}) => {
  // Define variant-specific styles
  const variantStyles = {
    primary: {
      border: 'border-blue-200 dark:border-blue-900',
      hoverBorder: 'group-hover:border-blue-400 dark:group-hover:border-blue-700',
      background: 'bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-800',
      shadow: 'shadow-blue-200/20 dark:shadow-blue-900/20',
      hoverShadow: 'group-hover:shadow-blue-200/40 dark:group-hover:shadow-blue-800/40',
      categoryBg: 'bg-blue-100 dark:bg-blue-900',
      categoryText: 'text-blue-700 dark:text-blue-300',
    },
    secondary: {
      border: 'border-purple-200 dark:border-purple-900',
      hoverBorder: 'group-hover:border-purple-400 dark:group-hover:border-purple-700',
      background: 'bg-gradient-to-br from-purple-50 to-white dark:from-slate-900 dark:to-slate-800',
      shadow: 'shadow-purple-200/20 dark:shadow-purple-900/20',
      hoverShadow: 'group-hover:shadow-purple-200/40 dark:group-hover:shadow-purple-800/40',
      categoryBg: 'bg-purple-100 dark:bg-purple-900',
      categoryText: 'text-purple-700 dark:text-purple-300',
    },
    neutral: {
      border: 'border-slate-200 dark:border-slate-700',
      hoverBorder: 'group-hover:border-slate-400 dark:group-hover:border-slate-600',
      background: 'bg-white dark:bg-slate-800',
      shadow: 'shadow-slate-200/50 dark:shadow-slate-900/50',
      hoverShadow: 'group-hover:shadow-slate-300/60 dark:group-hover:shadow-slate-900/60',
      categoryBg: 'bg-slate-100 dark:bg-slate-700',
      categoryText: 'text-slate-700 dark:text-slate-300',
    }
  };

  // Current variant styles
  const currentStyle = variantStyles[variant];
  
  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        ease: 'easeOut' 
      }
    },
    hover: { 
      y: -5,
      transition: { 
        type: 'spring',
        stiffness: 300,
        damping: 10
      }
    }
  };

  return (
    <motion.div
      className="group"
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, margin: "-50px" }}
      variants={cardVariants}
    >
      <Link href={link} className="block h-full">
        <div 
          className={`
            overflow-hidden rounded-2xl border transition-all duration-300
            ${currentStyle.border} ${currentStyle.hoverBorder}
            ${currentStyle.background}
            shadow-lg ${currentStyle.shadow} ${currentStyle.hoverShadow}
            ${featured ? 'h-full' : ''}
          `}
        >
          {/* Card Image */}
          {imageUrl && (
            <div className="relative w-full h-48 overflow-hidden">
              <Image
                src={imageUrl}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={featured}
              />
              
              {/* Date badge for events/news */}
              {date && (
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-medium">
                  {date}
                </div>
              )}
            </div>
          )}
          
          {/* Card Content */}
          <div className="p-5 space-y-3">
            {/* Category */}
            {category && (
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${currentStyle.categoryBg} ${currentStyle.categoryText}`}>
                {category}
              </span>
            )}
            
            {/* Title */}
            <h3 className={`text-lg font-bold ${featured ? 'text-xl' : ''}`}>
              {title}
            </h3>
            
            {/* Description */}
            <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-3">
              {description}
            </p>
            
            {/* Read More */}
            <div className="pt-2">
              <span className="text-sm font-medium inline-flex items-center group-hover:translate-x-1 transition-transform duration-300">
                Learn more
                <svg className="ml-1 w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default Card;
