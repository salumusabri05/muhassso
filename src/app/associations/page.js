'use client';

import { motion } from 'framer-motion';
import Card from '@/components/Card';

/**
 * Associations Page
 * 
 * Displays information about various student associations under MUHASSO
 */
export default function Associations() {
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

  // Sample associations data
  const associations = [
    {
      id: "medicine",
      name: "Medicine Students' Association",
      description: "Representing medical students and promoting excellence in medical education, research, and clinical practice.",
      imageUrl: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
      link: "/associations/medicine"
    },
    {
      id: "nursing",
      name: "Nursing Students' Association",
      description: "Advocating for nursing education, leadership, and professional development for future nurses.",
      imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09980?auto=format&fit=crop&w=800&q=80",
      link: "/associations/nursing"
    },
    {
      id: "pharmacy",
      name: "Pharmacy Students' Association",
      description: "Uniting pharmacy students to advance pharmaceutical knowledge, research, and patient care.",
      imageUrl: "https://images.unsplash.com/photo-1587854680352-936b22b91030?auto=format&fit=crop&w=800&q=80",
      link: "/associations/pharmacy"
    },
    {
      id: "dentistry",
      name: "Dental Students' Association",
      description: "Promoting oral health education, clinical excellence, and community service among dental students.",
      imageUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
      link: "/associations/dentistry"
    },
    {
      id: "lab-sciences",
      name: "Laboratory Sciences Students' Association",
      description: "Advancing laboratory science education, research, and professional development.",
      imageUrl: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80",
      link: "/associations/lab-sciences"
    },
    {
      id: "public-health",
      name: "Public Health Students' Association",
      description: "Dedicated to public health education, research, and community health promotion.",
      imageUrl: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=80",
      link: "/associations/public-health"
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Associations</h1>
            <p className="text-xl text-white/80">
              MUHASSO represents multiple student associations across various healthcare disciplines. 
              Each association works to promote excellence in their field while collaborating on interdisciplinary initiatives.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Associations Grid */}
      <motion.section 
        className="py-16 bg-white dark:bg-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {associations.map((association, index) => (
              <Card
                key={association.id}
                title={association.name}
                description={association.description}
                imageUrl={association.imageUrl}
                category="Association"
                link={association.link}
                variant={index % 3 === 0 ? 'primary' : index % 3 === 1 ? 'secondary' : 'neutral'}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Information Section */}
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
              <h2 className="text-3xl font-bold mb-4">About MUHASSO Associations</h2>
              <p className="text-slate-600 dark:text-slate-400">
                MUHASSO facilitates collaboration between different healthcare discipline associations,
                fostering interdisciplinary learning and holistic approaches to healthcare education.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="prose dark:prose-invert max-w-none">
              <h3>Association Structure</h3>
              <p>
                Each association operates with its own leadership structure, including a 
                president, vice president, secretary, treasurer, and various committee chairs. 
                Association leaders meet regularly with MUHASSO executive leadership to coordinate activities and initiatives.
              </p>
              
              <h3>Membership Benefits</h3>
              <p>
                Members of MUHASSO associations enjoy benefits including:
              </p>
              <ul>
                <li>Professional networking opportunities</li>
                <li>Leadership development programs</li>
                <li>Research collaboration opportunities</li>
                <li>Community service initiatives</li>
                <li>Access to scholarships and grants</li>
                <li>Educational resources and workshops</li>
              </ul>
              
              <h3>How to Join</h3>
              <p>
                Students interested in joining an association can attend general meetings, 
                which are typically held monthly. Membership is open to all students in the 
                respective programs at Muhimbili University of Health and Allied Sciences.
              </p>
              
              <div className="bg-blue-50 dark:bg-slate-700 p-6 rounded-2xl mt-8">
                <h3 className="text-blue-700 dark:text-blue-300">Get Involved</h3>
                <p>
                  Want to get more information about a specific association or learn how to join? 
                  Contact the association directly through their page or visit the MUHASSO office.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
