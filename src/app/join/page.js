'use client';

import { motion } from 'framer-motion';

/**
 * Join Page
 * 
 * Registration form for students to join MUHASSO
 */
export default function Join() {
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
      {/* Header */}
      <motion.section 
        className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 text-white"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Join MUHASSO</h1>
            <p className="text-xl text-white/80">
              Become part of a community dedicated to excellence in healthcare education, research, and service.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Membership Benefits */}
      <motion.section 
        className="py-16 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Membership Benefits</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Join MUHASSO and gain access to a wide range of resources, opportunities, and a supportive community.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Professional Development",
                description: "Access to workshops, seminars, and training opportunities to enhance your skills and knowledge.",
                icon: "🚀"
              },
              {
                title: "Networking Opportunities",
                description: "Connect with fellow students, faculty members, and healthcare professionals.",
                icon: "🔄"
              },
              {
                title: "Research Support",
                description: "Assistance with research projects, access to resources, and opportunities to present your work.",
                icon: "📊"
              },
              {
                title: "Leadership Experience",
                description: "Opportunities to lead projects, organize events, and develop your leadership skills.",
                icon: "👑"
              },
              {
                title: "Community Service",
                description: "Participate in outreach programs and make a positive impact in the community.",
                icon: "🤝"
              },
              {
                title: "Academic Resources",
                description: "Access to study materials, past papers, and academic support from peers and mentors.",
                icon: "📚"
              }
            ].map((benefit, index) => (
              <motion.div 
                key={benefit.title}
                variants={itemVariants}
                className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 shadow-lg"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Registration Form */}
      <motion.section 
        className="py-16 bg-gray-50 dark:bg-slate-800"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Membership Registration</h2>
              <p className="text-slate-600 dark:text-slate-400">
                Fill out the form below to apply for MUHASSO membership. All fields are required.
              </p>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8"
            >
              <form className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Personal Information</h3>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="first-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="first-name"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                        required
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
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                        required
                      />
                    </div>
                  </div>
                </div>
                
                {/* Academic Information */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Academic Information</h3>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="program" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Program of Study
                      </label>
                      <select
                        id="program"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                        required
                      >
                        <option value="">Select Program</option>
                        <option value="medicine">Medicine</option>
                        <option value="nursing">Nursing</option>
                        <option value="pharmacy">Pharmacy</option>
                        <option value="dentistry">Dentistry</option>
                        <option value="public-health">Public Health</option>
                        <option value="laboratory-science">Laboratory Science</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="year" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Year of Study
                      </label>
                      <select
                        id="year"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                        required
                      >
                        <option value="">Select Year</option>
                        <option value="1">First Year</option>
                        <option value="2">Second Year</option>
                        <option value="3">Third Year</option>
                        <option value="4">Fourth Year</option>
                        <option value="5">Fifth Year</option>
                        <option value="postgraduate">Postgraduate</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="student-id" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Student ID Number
                      </label>
                      <input
                        type="text"
                        id="student-id"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                        required
                      />
                    </div>
                  </div>
                </div>
                
                {/* Interests */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Interests & Skills</h3>
                  <div>
                    <label htmlFor="interests" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      What areas are you interested in? (Select all that apply)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                      {[
                        "Leadership", "Research", "Community Service", "Events Planning", 
                        "Academic Support", "Publications", "Media & Communications", "Advocacy"
                      ].map((interest) => (
                        <div key={interest} className="flex items-center">
                          <input
                            id={`interest-${interest.toLowerCase().replace(' ', '-')}`}
                            name="interests"
                            type="checkbox"
                            className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <label 
                            htmlFor={`interest-${interest.toLowerCase().replace(' ', '-')}`}
                            className="ml-2 block text-sm text-slate-600 dark:text-slate-400"
                          >
                            {interest}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <label htmlFor="motivation" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Why do you want to join MUHASSO? (Briefly explain)
                    </label>
                    <textarea
                      id="motivation"
                      rows={4}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-800 dark:text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                      required
                    ></textarea>
                  </div>
                </div>
                
                {/* Terms and Conditions */}
                <div className="flex items-start">
                  <input
                    id="terms"
                    type="checkbox"
                    className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 mt-1"
                    required
                  />
                  <label htmlFor="terms" className="ml-2 block text-sm text-slate-600 dark:text-slate-400">
                    I agree to the MUHASSO membership terms and conditions, including the code of conduct and participation guidelines.
                  </label>
                </div>
                
                {/* Submit Button */}
                <div className="text-center pt-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-2xl shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.section>
      
      {/* Membership Fee Information */}
      <motion.section 
        className="py-16 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div variants={itemVariants} className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Membership Fees</h2>
              <p className="text-slate-600 dark:text-slate-400">
                MUHASSO membership requires a small annual fee to support our activities and operations.
              </p>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-700 rounded-2xl p-8 shadow-lg text-center"
            >
              <h3 className="text-xl font-bold mb-2">Annual Membership</h3>
              <p className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 mb-4">10,000 TZS</p>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Payment can be made through mobile money or at the MUHASSO office after your application is approved.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <div className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-md">
                  <h4 className="font-bold mb-2">M-Pesa</h4>
                  <p className="text-slate-600 dark:text-slate-400">Account: MUHASSO</p>
                  <p className="text-slate-600 dark:text-slate-400">Number: 0765 123 456</p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-md">
                  <h4 className="font-bold mb-2">Tigo Pesa</h4>
                  <p className="text-slate-600 dark:text-slate-400">Account: MUHASSO</p>
                  <p className="text-slate-600 dark:text-slate-400">Number: 0655 987 654</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
