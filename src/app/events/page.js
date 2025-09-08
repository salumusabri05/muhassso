'use client';

import { motion } from 'framer-motion';
import Card from '@/components/Card';

/**
 * Events Page
 * 
 * Displays upcoming and past events organized by MUHASSO
 */
export default function Events() {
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

  // Sample events data
  const upcomingEvents = [
    {
      id: 1,
      title: "Annual Health Conference 2025",
      description: "Join us for our annual health conference featuring keynote speakers from across the healthcare industry. Network with professionals and students alike.",
      date: "Oct 15, 2025",
      category: "Conference",
      imageUrl: "https://images.unsplash.com/photo-1576089172869-4f5f6f315620?auto=format&fit=crop&w=800&q=80",
      link: "/events/annual-health-conference"
    },
    {
      id: 2,
      title: "Community Health Outreach Program",
      description: "Volunteer for our upcoming community health outreach program. Make a difference in underserved communities.",
      date: "Sep 25, 2025",
      category: "Volunteer",
      imageUrl: "https://images.unsplash.com/photo-1666214277730-e9c7e755e5a5?auto=format&fit=crop&w=800&q=80",
      link: "/events/health-outreach"
    },
    {
      id: 3,
      title: "Medical Research Symposium",
      description: "Present your research findings or attend to learn about the latest medical research from students and faculty.",
      date: "Nov 5, 2025",
      category: "Research",
      imageUrl: "https://images.unsplash.com/photo-1581093458791-9a5e7f52bd70?auto=format&fit=crop&w=800&q=80",
      link: "/events/research-symposium"
    },
  ];
  
  const pastEvents = [
    {
      id: 4,
      title: "Healthcare Leadership Workshop",
      description: "A workshop designed to develop leadership skills in healthcare students, featuring guest speakers from hospital administration.",
      date: "Aug 10, 2025",
      category: "Workshop",
      imageUrl: "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&w=800&q=80",
      link: "/events/leadership-workshop"
    },
    {
      id: 5,
      title: "World Health Day Celebration",
      description: "Activities and events organized to commemorate World Health Day, promoting awareness of global health issues.",
      date: "Apr 7, 2025",
      category: "Celebration",
      imageUrl: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=800&q=80",
      link: "/events/world-health-day"
    },
    {
      id: 6,
      title: "Mental Health Awareness Week",
      description: "A series of events and workshops dedicated to raising awareness about mental health issues and supporting student wellbeing.",
      date: "May 15-21, 2025",
      category: "Awareness",
      imageUrl: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80",
      link: "/events/mental-health-week"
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Events</h1>
            <p className="text-xl text-white/80">
              Stay updated with MUHASSO events, including conferences, workshops, 
              community outreach activities, and social gatherings.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Upcoming Events */}
      <motion.section 
        className="py-16 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Check out our upcoming events and mark your calendar. Don't miss out!
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card
                key={event.id}
                title={event.title}
                description={event.description}
                imageUrl={event.imageUrl}
                category={event.category}
                date={event.date}
                link={event.link}
                variant={index % 3 === 0 ? 'primary' : index % 3 === 1 ? 'secondary' : 'neutral'}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Past Events */}
      <motion.section 
        className="py-16 bg-gray-50 dark:bg-slate-800"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Past Events</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Look back at our successful past events and the impact they've made.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <Card
                key={event.id}
                title={event.title}
                description={event.description}
                imageUrl={event.imageUrl}
                category={event.category}
                date={event.date}
                link={event.link}
                variant={index % 3 === 0 ? 'primary' : index % 3 === 1 ? 'secondary' : 'neutral'}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Event Registration Info */}
      <motion.section 
        className="py-16 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-700 rounded-3xl shadow-xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <motion.div variants={itemVariants} className="space-y-6">
                <h2 className="text-3xl font-bold">How to Register for Events</h2>
                <p className="text-slate-600 dark:text-slate-300">
                  Most MUHASSO events require registration to ensure we can accommodate all attendees 
                  and prepare accordingly. Follow these steps to register:
                </p>
                <ol className="space-y-2 text-slate-600 dark:text-slate-300">
                  <li className="flex gap-3">
                    <span className="font-bold text-blue-600 dark:text-blue-400">1.</span>
                    <span>Navigate to the specific event page by clicking on the event card</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-blue-600 dark:text-blue-400">2.</span>
                    <span>Click the "Register" button on the event details page</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-blue-600 dark:text-blue-400">3.</span>
                    <span>Fill out the registration form with your information</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-blue-600 dark:text-blue-400">4.</span>
                    <span>Check your email for a confirmation message</span>
                  </li>
                </ol>
              </motion.div>
              
              <motion.div variants={itemVariants} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md">
                <h3 className="text-xl font-bold mb-4">Event Policy</h3>
                <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Registration is required for most events</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Please arrive 15 minutes before the event starts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Cancellations should be made at least 24 hours in advance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Some events may have attendance requirements</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
