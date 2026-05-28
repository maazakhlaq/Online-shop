// app/courses/quran-reading-basics/page.tsx
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Clock, 
  Users, 
  Star, 
  CheckCircle, 
  Heart, 
  Calendar,
  MessageCircle,
  Share2,
  Award,
  BookOpen,
  Sparkles,
  Shield,
  Globe,
  PlayCircle,
  FileText,
  UserCheck,
  GraduationCap
} from 'lucide-react'

// Static course data for Quran Reading Basics
const course = {
  title: 'Comprehensive Quran Recitation & Understanding Program',
  subtitle: 'Master the Art of Quranic Recitation with Expert Female Instructors',
  description: 'Develop confident and accurate Quran recitation with proper Tajweed from day one',
  fullDescription: 'This foundational course is designed for beginners who want to learn how to read the Quran correctly. You will start with Arabic alphabets and gradually progress to reading complete verses.',
  longDescription: `The Quran Reading Basics course is perfect for those who have little to no experience with Arabic script. Our qualified female teachers will guide you step by step through:

    • Recognizing and pronouncing Arabic letters correctly
    • Understanding the different shapes of letters in various positions
    • Learning diacritical marks (harakat) and their effects
    • Connecting letters to form words
    • Reading short verses and Surahs with proper pronunciation
    
    By the end of this course, you will be able to read the Quran independently with confidence.`,
  level: 'Beginner',
  duration: '3 months',
  sessions: '2x per week',
  sessionLength: '45 minutes',


  image: '/images/WhatsApp Image 2026-03-23 at 10.20.19 AM.jpeg',
  icon: '📖',
  students: 320,
  rating: 4.8,
  teacher: {
    name: 'Ustadha Areeba Iqbal',
    title: 'Senior Quran Teacher',
    experience: '7 years',
    image: '/images/WhatsApp Image 2026-03-23 at 10.20.19 AM.jpeg',
    bio: 'Specializes in teaching beginners and girls with patience and expertise.'
  },
  price: '$89/month',
  features: [
    'Tajweed Mastery: Understand the "why" behind beautiful recitation',
    'Recitation Confidence: Read independently without fear of mistakes',
    'Live Interactive Sessions: Real-time Q&A and instant corrections',
    'Flexible Scheduling: Timings designed for a busy lifestyle',
    'Women-Only Community: A supportive, dedicated learning environment',
    'Official Certification: Formal recognition of your progress',
    'Dua & Adhkar Practice: Master daily supplications and prayers'
  ],
  curriculum: [
    {
      month: 'Month 1',
      title: 'Foundation & Letter Recognition',
      topics: [
        'Mukharij (Articulation Points): Identifying where each letter originates',
        'Basic Pronunciation: Mastering heavy and light letters',
        'Letter Connections: Understanding letter shapes in different positions',
        'Short Vowels (Harakat): Introduction to Fatha, Kasra, and Damma'
      ]
    },
    {
      month: 'Month 2',
      title: 'Tajweed Fundamentals',
      topics: [
        'Rules of Noon Sakinah & Tanween: Izhaar, Idghaam, Iqlab, Ikhfa',
        'Rules of Meem Sakinah: Understanding silent Meem',
        'Sukoon & Shaddah: Mastering silent marks and emphasis',
        'Practice with Short Surahs: Applying learned rules'
      ]
    },
    {
      month: 'Month 3',
      title: 'Advanced Rules & Fluency',
      topics: [
        'Madd Rules: Learning elongation (2, 4, or 6 counts)',
        'Al-Qalqalah: Mastering echoing sounds',
        'Rules of Hamzatul Wasl: Understanding connecting Hamza',
        'Stopping Signs (Waqf): Where to pause and continue',
        'Final Assessment: Practical recitation of Juz Amma'
      ]
    }
  ],
  benefits: [
    { icon: Award, title: 'Official Certification', description: 'Receive a recognized certificate upon completion' },
    { icon: UserCheck, title: 'Personal Attention', description: 'One-on-one guidance from experienced teachers' },
    { icon: Globe, title: 'Global Community', description: 'Connect with students from around the world' },
    { icon: GraduationCap, title: 'Structured Learning', description: 'Step-by-step curriculum designed for success' }
  ]
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function QuranReadingBasicsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src={course.image}
            alt={course.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/95 via-emerald-800/90 to-rose-800/90" />
        </div>
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="text-8xl drop-shadow-2xl"
              >
                {course.icon}
              </motion.span>
              <div className="flex flex-col gap-2">
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold w-fit ${
                    course.level === 'Beginner' ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                    course.level === 'Intermediate' ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                    'bg-gradient-to-r from-rose-400 to-pink-500'
                  } text-white shadow-lg`}
                >
                  {course.level} Friendly
                </motion.span>
                {course.price === 'FREE' && (
                  <motion.span 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 }}
                    className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold w-fit shadow-lg"
                  >
                    FREE Access
                  </motion.span>
                )}
              </div>
            </div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl lg:text-7xl font-bold text-white mb-4 font-amiri leading-tight"
            >
              {course.title}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-rose-100 mb-4 leading-relaxed"
            >
              {course.subtitle}
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="text-lg text-white/90 mb-8"
            >
              {course.description}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group bg-gradient-to-r from-rose-500 to-rose-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-rose-600 hover:to-rose-700 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Start Free Trial
              </Link>
              <button className="group bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center gap-2 border border-white/20">
                <Share2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Share Course
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Course Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Quick Info Cards */}
              <motion.div 
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {[
                  { icon: Clock, label: 'Duration', value: course.duration, color: 'emerald' },
                  { icon: Calendar, label: 'Sessions', value: course.sessions, color: 'rose' },
                  { icon: Users, label: 'Students', value: `${course.students}+`, color: 'emerald' },
                  { icon: Star, label: 'Rating', value: `${course.rating}/5.0`, color: 'rose' }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeInUp}
                    className={`bg-gradient-to-br from-${item.color}-50 to-white p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1`}
                  >
                    <item.icon className={`w-8 h-8 text-${item.color}-600 mx-auto mb-3`} />
                    <p className="text-sm text-gray-600 font-medium">{item.label}</p>
                    <p className="font-bold text-gray-900 text-lg">{item.value}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* About the Course */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="w-8 h-8 text-emerald-600" />
                  <h2 className="text-3xl font-bold font-amiri text-gray-900">About the Course</h2>
                </div>
                <div className="prose max-w-none bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                  <p className="text-gray-700 whitespace-pre-line text-lg leading-relaxed">
                    {course.longDescription}
                  </p>
                </div>
              </motion.div>

              {/* Curriculum */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="w-8 h-8 text-emerald-600" />
                  <h2 className="text-3xl font-bold font-amiri text-gray-900">Course Curriculum</h2>
                </div>
                <div className="space-y-4">
                  {course.curriculum.map((item, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 bg-white"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-emerald-700">{item.month}</h3>
                          <p className="text-sm text-gray-500">{item.title}</p>
                        </div>
                      </div>
                      <ul className="grid md:grid-cols-2 gap-3">
                        {item.topics.map((topic, idx) => (
                          <li key={idx} className="flex items-start gap-2 group/item">
                            <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                            <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* What You'll Learn */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <PlayCircle className="w-8 h-8 text-emerald-600" />
                  <h2 className="text-3xl font-bold font-amiri text-gray-900">What You'll Learn</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {course.features.map((feature, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl hover:shadow-md transition-all duration-300 group"
                    >
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500 transition-colors">
                        <CheckCircle className="w-4 h-4 text-emerald-600 group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl shadow-xl sticky top-24 overflow-hidden border border-gray-100"
              >
                {/* Price Header */}
                <div className="bg-gradient-to-r from-emerald-600 to-rose-600 p-8 text-center text-white">
                  <span className="text-5xl font-bold">
                    {course.price === 'FREE' ? 'FREE' : course.price}
                  </span>
                  {course.price !== 'FREE' && (
                    <p className="text-sm text-rose-100 mt-2">per month • cancel anytime</p>
                  )}
                </div>

                <div className="p-8">
                  <Link
                    href="/contact"
                    className="block w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-center px-6 py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 mb-3 text-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    Start Free Trial
                  </Link>

                  <Link
                    href="/contact"
                    className="block w-full border-2 border-emerald-600 text-emerald-700 text-center px-6 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-all duration-300 mb-8"
                  >
                    Contact Advisor
                  </Link>

                  {/* Teacher Info */}
                  <div className="border-t border-gray-200 pt-8">
                    <h3 className="font-semibold text-lg mb-4 text-gray-900 flex items-center gap-2">
                      <Heart className="w-5 h-5 text-rose-500" />
                      Your Teacher
                    </h3>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-emerald-100">
                        <Image
                          src={course.teacher.image}
                          alt={course.teacher.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-lg">{course.teacher.name}</p>
                        <p className="text-sm text-emerald-600 font-medium">{course.teacher.title}</p>
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                          <Award className="w-3 h-3" />
                          {course.teacher.experience} experience
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 bg-gradient-to-r from-emerald-50 to-rose-50 p-4 rounded-xl">
                      {course.teacher.bio}
                    </p>
                  </div>

                  {/* Course Benefits */}
                  <div className="border-t mt-8 pt-8">
                    <h3 className="font-semibold text-lg mb-4 text-gray-900">Course Benefits</h3>
                    <div className="space-y-3">
                      {course.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                          <benefit.icon className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{benefit.title}</p>
                            <p className="text-xs text-gray-500">{benefit.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="border-t mt-8 pt-8 space-y-3">
                    <div className="flex items-center justify-center gap-3 text-sm text-gray-600 bg-gradient-to-r from-rose-50 to-pink-50 p-3 rounded-xl">
                      <Shield className="w-5 h-5 text-rose-500" />
                      <span className="font-medium">100% Female Teachers</span>
                    </div>
                    <div className="flex items-center justify-center gap-3 text-sm text-gray-600 bg-gradient-to-r from-emerald-50 to-teal-50 p-3 rounded-xl">
                      <MessageCircle className="w-5 h-5 text-emerald-500" />
                      <span className="font-medium">24/7 Student Support</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-700 via-emerald-600 to-rose-600 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20px 20px, white 2px, transparent 2px)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 font-amiri">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl mb-8 text-rose-100">
              Start with a free trial class and meet your teacher today
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="group bg-white text-emerald-700 px-10 py-4 rounded-xl font-semibold hover:bg-emerald-50 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Claim Free Trial
              </Link>
              <Link
                href="/courses"
                className="group border-2 border-white text-white px-10 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
              >
                Browse All Courses
                <PlayCircle className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}