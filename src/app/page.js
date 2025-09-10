'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

export default function Home() {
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

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <motion.section 
        className="relative h-[90vh] flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20 bg-[url('/pattern.svg')] bg-repeat"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div variants={itemVariants} className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Muhimbili Health and Allied Sciences Students Organization
              </h1>
              <p className="text-xl text-white/80 max-w-lg">
                Uniting future healthcare professionals through leadership, research, and community service.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/join" className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-full font-medium transition-all duration-300">
                  Join MUHASSO
                </Link>
                <Link href="/about" className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-6 py-3 rounded-full font-medium transition-all duration-300">
                  Learn More
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              variants={itemVariants} 
              className="hidden md:block relative"
            >
              <Image
                src="/hero-image.jpg" 
                alt="MUHASSO Students"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl object-cover"
                priority
              />
            </motion.div>
          </div>
        </div>
      </motion.section>
      
      {/* Associations Section */}
      <motion.section 
        className="py-20 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Associations</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              MUHASSO brings together students from various health disciplines to create a collaborative community.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Medicine",
                description: "Future doctors dedicated to advancing healthcare through evidence-based practice and compassionate care.",
                imageUrl: "/medicine.jpg",
                link: "/associations/medicine"
              },
              {
                title: "Nursing",
                description: "Student nurses committed to excellence in patient-centered care and health promotion.",
                imageUrl: "/nursing.jpg", 
                link: "/associations/nursing"
              },
              {
                title: "Pharmacy",
                description: "Pharmacy students focused on medication management, patient education, and pharmaceutical innovation.",
                imageUrl: "/pharmacy.jpg",
                link: "/associations/pharmacy"
              },
              {
                title: "Dentistry",
                description: "Dental students working to improve oral health through prevention, education, and clinical care.",
                imageUrl: "/dentistry.jpg",
                link: "/associations/dentistry"
              },
              {
                title: "Laboratory Sciences",
                description: "Lab science students developing diagnostic skills and research expertise to support clinical decisions.",
                imageUrl: "/lab.jpg",
                link: "/associations/lab-sciences"
              },
              {
                title: "Public Health",
                description: "Public health students addressing community health challenges through prevention and policy.",
                imageUrl: "/public-health.jpg",
                link: "/associations/public-health"
              }
            ].map((association, index) => (
              <Card 
                key={index}
                title={association.title}
                description={association.description}
                imageUrl={association.imageUrl || "/placeholder.jpg"}
                category="Association"
                link={association.link}
                variant={index % 2 === 0 ? "primary" : "secondary"}
              />
            ))}
          </div>
          
          <motion.div variants={itemVariants} className="text-center mt-12">
            <Link 
              href="/associations" 
              className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300"
            >
              View all associations
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </motion.section>
      
      {/* Upcoming Events Section */}
      <motion.section 
        className="py-20 bg-slate-50 dark:bg-slate-800"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Join us for educational seminars, community outreach, and networking opportunities.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Annual Health Conference",
                description: "Join healthcare professionals and students for presentations on the latest research and innovations in medical science.",
                imageUrl: "/conference.jpg",
                date: "Oct 15, 2025",
                link: "/events/annual-health-conference"
              },
              {
                title: "Community Health Outreach",
                description: "Volunteer to provide basic health services and education to underserved communities in Dar es Salaam.",
                imageUrl: "/outreach.jpg",
                date: "Sep 25, 2025",
                link: "/events/community-health-outreach"
              },
              {
                title: "Research Symposium",
                description: "Student researchers present their findings on various healthcare topics with faculty feedback.",
                imageUrl: "/research.jpg",
                date: "Nov 5, 2025",
                link: "/events/research-symposium"
              }
            ].map((event, index) => (
              <Card 
                key={index}
                title={event.title}
                description={event.description}
                imageUrl={event.imageUrl || "/placeholder.jpg"}
                category="Event"
                link={event.link}
                date={event.date}
                variant={index % 2 === 0 ? "secondary" : "primary"}
              />
            ))}
          </div>
          
          <motion.div variants={itemVariants} className="text-center mt-12">
            <Link 
              href="/events" 
              className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300"
            >
              View all events
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </motion.section>
      
      {/* Latest News Section */}
      <motion.section 
        className="py-20 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest News</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Stay updated with the latest announcements, achievements, and opportunities.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "MUHASSO Students Win National Research Award",
                description: "A team of students from our organization has been recognized for their groundbreaking research on tropical diseases.",
                imageUrl: "/award.jpg",
                date: "Sep 1, 2025",
                link: "/news/research-award"
              },
              {
                title: "New Leadership Board Elected",
                description: "Congratulations to the newly elected MUHASSO leadership board for the 2025-2026 academic year.",
                imageUrl: "/leadership.jpg",
                date: "Aug 20, 2025",
                link: "/news/new-leadership"
              },
              {
                title: "International Exchange Program Announced",
                description: "MUHASSO has partnered with international universities for a student exchange program starting January 2026.",
                imageUrl: "/exchange.jpg",
                date: "Aug 15, 2025",
                link: "/news/exchange-program"
              }
            ].map((news, index) => (
              <Card 
                key={index}
                title={news.title}
                description={news.description}
                imageUrl={news.imageUrl || "/placeholder.jpg"}
                category="News"
                link={news.link}
                date={news.date}
                variant="neutral"
              />
            ))}
          </div>
          
          <motion.div variants={itemVariants} className="text-center mt-12">
            <Link 
              href="/news" 
              className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300"
            >
              View all news
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </motion.section>
      
      {/* Join Us CTA Section */}
      <motion.section 
        className="py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              variants={itemVariants} 
              className="text-3xl md:text-5xl font-bold mb-6"
            >
              Join MUHASSO Today
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-white/80 mb-10"
            >
              Connect with fellow students, access valuable resources, participate in events, and contribute to the healthcare community.
            </motion.p>
            
            <motion.div variants={itemVariants}>
              <Link 
                href="/join" 
                className="inline-block bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Become a Member
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>
      
      <Footer />
    </>
  );
}
