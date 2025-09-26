import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Fingerprint, Database, Shield, Hospital, Users, Clock, CircleCheck as CheckCircle, Star, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-cyan-500/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  PunarJeevan
                </span>
              </h1>
              <h2 className="text-2xl lg:text-3xl font-semibold text-slate-700 dark:text-slate-300 mb-4">
                Biometric Medical Record System
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                Revolutionary healthcare solution using fingerprint technology to instantly retrieve 
                critical medical information during emergencies, potentially saving lives when every second counts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth/login">
                  <Button size="lg" className="w-full sm:w-auto">
                    <Heart className="w-5 h-5 mr-2" />
                    Get Started
                  </Button>
                </Link>
                <Link to="/auth/register">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Learn More
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative mx-auto w-80 h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full opacity-20 animate-pulse" />
                <div className="absolute inset-8 bg-white dark:bg-slate-800 rounded-full shadow-2xl flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  >
                    <Fingerprint className="w-32 h-32 text-teal-600" />
                  </motion.div>
                </div>
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-4 -right-4 bg-teal-600 rounded-full p-3 shadow-lg"
                >
                  <Heart className="w-6 h-6 text-white" />
                </motion.div>
                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                  className="absolute -bottom-4 -left-4 bg-cyan-600 rounded-full p-3 shadow-lg"
                >
                  <Database className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-20 bg-slate-100 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-8 border border-red-200 dark:border-red-800"
            >
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Problem</h3>
              <p className="text-slate-700 dark:text-slate-300 mb-6">
                In emergency situations, unconscious or critical patients cannot communicate vital medical 
                information like blood type, allergies, chronic conditions, or current medications.
              </p>
              <ul className="space-y-3">
                {[
                  'Delayed treatment decisions',
                  'Risk of allergic reactions',
                  'Medication conflicts',
                  'Unknown blood type complications'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-slate-700 dark:text-slate-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-8 border border-green-200 dark:border-green-800"
            >
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Solution</h3>
              <p className="text-slate-700 dark:text-slate-300 mb-6">
                PunarJeevan's biometric system instantly identifies patients using fingerprint scans, 
                providing real-time access to critical health information for emergency responders.
              </p>
              <ul className="space-y-3">
                {[
                  'Instant patient identification',
                  'Complete medical history access',
                  'Real-time hospital notifications',
                  'Secure data encryption'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-slate-700 dark:text-slate-300">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Key Features
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Advanced technology designed to save lives through instant access to critical medical information
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Fingerprint,
                title: 'Biometric ID',
                description: 'Advanced fingerprint scanning for accurate patient identification'
              },
              {
                icon: Database,
                title: 'Complete Records',
                description: 'Comprehensive medical histories including allergies, medications, and conditions'
              },
              {
                icon: Hospital,
                title: 'Hospital Network',
                description: 'Integrated network connecting ambulances and emergency services'
              },
              {
                icon: Shield,
                title: 'Secure & Private',
                description: 'Military-grade encryption protecting patient data'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-slate-100 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Healthcare Professional Reviews
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Sarah Johnson',
                role: 'Emergency Physician, Apollo Hospital',
                review: 'PunarJeevan has revolutionized how we handle emergency cases. Instant access to patient history saves precious time and has improved our treatment success rates by 40%.'
              },
              {
                name: 'Ravi Kumar',
                role: 'Senior Ambulance Operator, Delhi Emergency Services',
                review: 'The fingerprint system works perfectly even when patients are unconscious. It\'s literally a life-saver! We\'ve prevented multiple allergic reactions already.'
              },
              {
                name: 'Nurse Maya Patel',
                role: 'ICU Head Nurse, AIIMS New Delhi',
                review: 'No more guessing about allergies or medications. Everything is right there when we scan. The system has become indispensable in our ICU operations.'
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-4 italic">
                  "{review.review}"
                </p>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {review.name}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {review.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">
                Contact Us
              </h2>
              <div className="space-y-6">
                {[
                  { icon: Mail, title: 'Email', info: ['info@punarjeevan.com', 'emergency@punarjeevan.com'] },
                  { icon: Phone, title: 'Phone', info: ['+91-9876543210', '1800-MEDIC-HELP (24/7)'] },
                  { icon: MapPin, title: 'Address', info: ['PunarJeevan Medical Technologies', 'Bangalore, Karnataka, India'] }
                ].map((contact, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                      <contact.icon className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                        {contact.title}
                      </h3>
                      {contact.info.map((item, idx) => (
                        <p key={idx} className="text-slate-600 dark:text-slate-400">
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg"
            >
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    placeholder="Your message..."
                  />
                </div>
                <Button className="w-full">
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;