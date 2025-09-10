'use client';

import React, { useState, useEffect } from 'react';
import { ChevronRight, Users, Calendar, BookOpen, MapPin, Phone, Mail } from 'lucide-react';

// Mock routing component for demonstration
const Link = ({ href, children, className = "" }) => (
  <a href={href} className={`${className} cursor-pointer hover:opacity-80 transition-opacity`}>
    {children}
  </a>
);

// Header component
const Header = () => {
  return (
    <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MUHASSO
              </h1>
              <p className="text-sm text-gray-600">Student Health Organization</p>
            </div>
          </div>
          <div className="hidden md:flex space-x-6">
            <Link href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">About</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Organizations</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Events</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

// Hero Section component
const HeroSection = ({ isVisible }) => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
            Welcome to 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
              MUHASSO
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Muhimbili University Health and Allied Sciences Students&apos; Organization - 
            Empowering the next generation of healthcare professionals through unity, 
            innovation, and service to our community.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto">
          <FeatureCard
            icon={Users}
            title="Our Mission"
            description="To foster academic excellence, professional development, and community service among health sciences students while promoting healthcare awareness and advocacy."
            delay={200}
          />
          <FeatureCard
            icon={BookOpen}
            title="Our Vision"
            description="To be the leading student organization that bridges academic learning with practical healthcare solutions for a healthier Tanzania and beyond."
            delay={400}
          />
        </div>
      </div>
    </section>
  );
};

// Quick Links Section component
const QuickLinksSection = () => {
  return (
    <section className="py-16 px-4 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Explore Our Community
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <QuickLinkButton href="/associations" icon={Users} delay={0}>
            Student Associations
          </QuickLinkButton>
          <QuickLinkButton href="/clubs" icon={Calendar} delay={200}>
            Clubs & Societies
          </QuickLinkButton>
          <QuickLinkButton href="/religious" icon={MapPin} delay={400}>
            Religious Groups
          </QuickLinkButton>
        </div>
      </div>
    </section>
  );
};

// Footer component
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-xl font-bold">MUHASSO</h4>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Empowering health sciences students through community, 
              education, and service to build a healthier future for all.
            </p>
          </div>
          
          <div>
            <h5 className="text-lg font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Membership</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Events</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Resources</Link></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-lg font-semibold mb-4">Contact Info</h5>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center space-x-3">
                <MapPin className="w-4 h-4" />
                <span>Muhimbili University, Dar es Salaam</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4" />
                <span>+255 123 456 789</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4" />
                <span>info@muhasso.org</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 MUHASSO. All rights reserved. Built with ❤️ for health sciences students.</p>
        </div>
      </div>
    </footer>
  );
};

// Animated counter component
const AnimatedCounter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animationId;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
};

// Featured card component with hover animations
const FeatureCard = ({ icon: Icon, title, description, delay = 0 }) => (
  <div 
    className={`bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border-l-4 border-blue-500 animate-fade-in-up`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-full">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="ml-4 text-xl font-semibold text-gray-800">{title}</h3>
    </div>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

// News/Event card component
const NewsCard = ({ title, date, excerpt, category, delay = 0 }) => (
  <div 
    className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden animate-slide-in-right`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-sm font-medium rounded-full">
          {category}
        </span>
        <span className="text-gray-500 text-sm">{date}</span>
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 text-sm line-clamp-2">{excerpt}</p>
      <Link href="#" className="inline-flex items-center mt-3 text-blue-600 hover:text-purple-600 font-medium">
        Read more <ChevronRight className="w-4 h-4 ml-1" />
      </Link>
    </div>
  </div>
);

// Quick link button component
const QuickLinkButton = ({ href, children, icon: Icon, delay = 0 }) => (
  <Link 
    href={href} 
    className={`group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 animate-bounce-in`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <Icon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
    <span>{children}</span>
  </Link>
);

// Statistics component
const StatsSection = () => (
  <div className="bg-gradient-to-r from-blue-600 to-purple-700 py-16">
    <div className="max-w-6xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
        <div className="animate-fade-in">
          <div className="text-4xl font-bold mb-2">
            <AnimatedCounter end={15000} />+
          </div>
          <p className="text-blue-100 text-lg">Active Students</p>
        </div>
        <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
          <div className="text-4xl font-bold mb-2">
            <AnimatedCounter end={50} />+
          </div>
          <p className="text-blue-100 text-lg">Student Organizations</p>
        </div>
        <div className="animate-fade-in" style={{ animationDelay: '400ms' }}>
          <div className="text-4xl font-bold mb-2">
            <AnimatedCounter end={200} />+
          </div>
          <p className="text-blue-100 text-lg">Events This Year</p>
        </div>
      </div>
    </div>
  </div>
);

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Mock data for news and events
  const newsData = [
    {
      title: "MUHASSO Annual Health Fair 2025",
      date: "Sept 15, 2025",
      excerpt: "Join us for the biggest health awareness event of the year featuring free medical checkups, health screenings, and educational workshops.",
      category: "Health Event"
    },
    {
      title: "Student Leadership Summit",
      date: "Sept 20, 2025",
      excerpt: "Developing the next generation of healthcare leaders through interactive workshops, mentorship programs, and networking opportunities.",
      category: "Leadership"
    },
    {
      title: "Research Innovation Competition",
      date: "Oct 5, 2025",
      excerpt: "Showcase your innovative research projects and compete for exciting prizes. Open to all health sciences students.",
      category: "Academic"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes bounceIn {
          from {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            transform: scale(1.05);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-slide-in-right {
          animation: slideInRight 0.6s ease-out forwards;
        }
        
        .animate-bounce-in {
          animation: bounceIn 0.6s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>

      <Header />
      <HeroSection isVisible={isVisible} />
      <QuickLinksSection />
      <StatsSection />
      <NewsEventsSection newsData={newsData} />

      {/* Call to Action Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h3 className="text-4xl font-bold mb-6">Join Our Community Today</h3>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Be part of a dynamic community of future healthcare professionals. 
            Connect, learn, and make a difference together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Become a Member
            </Link>
            <Link href="/contact" className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-300">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}