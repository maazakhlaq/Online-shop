// components/FemaleTeachers.tsx
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Star, 
  Award, 
  BookOpen, 
  Users, 
  Heart, 
  Calendar,
  CheckCircle,
  Clock,
  GraduationCap,
  MessageCircle,
  Sparkles,
  Shield
} from 'lucide-react'

const teachers = [
  {
    id: 'Areeba-Iqbal',
    name: 'Ustadha Areeba Iqbal',
    title: 'Senior Quran Teacher',
    qualifications: 'Ijazah in Hafs, Master in Tajweed',
    education: [
      'Ijazah in Hafs from An-Noor Institute',
      'Master\'s Degree in Tajweed Sciences',
      'Certificate in Islamic Studies'
    ],
    experience: '7+ years',
    specialties: ['Tajweed Mastery', 'Quran Memorization', 'Tafseer Studies', 'Arabic Grammar'],
    image: '/images/WhatsApp Image 2026-03-23 at 10.20.19 AM.jpeg',
    rating: 5.0,
    students: 450,
    bio: 'Ustadha Areeba is a passionate educator dedicated to making Quranic education accessible and engaging for women of all ages. Her patient teaching style and deep knowledge help students build confidence in their recitation.',
    teachingPhilosophy: 'Every student has a unique learning journey. My approach combines traditional teaching methods with modern techniques to ensure each student progresses at their own pace while building a strong foundation.',
    achievements: [
      'Recognized as Top Quran Educator 2023',
      'Trained over 500 students worldwide',
      'Developed innovative Tajweed curriculum',
      'Speaker at International Quran Conferences'
    ],
    schedule: {
      timezone: 'Flexible (EST, GMT, GST)',
      availability: 'Monday - Saturday',
      trialSlots: 'Limited availability'
    }
  }
]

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

export default function FemaleTeachers() {
  const teacher = teachers[0]
  
  return (
    <section className="py-24 bg-gradient-to-br from-white via-gray-50 to-rose-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <motion.div 
            variants={fadeInUp}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-rose-100 text-emerald-700 px-6 py-2 rounded-full mb-4"
          >
            <Heart className="w-4 h-4" />
            <span className="font-medium">Meet Your Teacher</span>
          </motion.div>
          
          <motion.h2 
            variants={fadeInUp}
            className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-amiri"
          >
            Your Dedicated Quran Teacher
          </motion.h2>
          
          <motion.p 
            variants={fadeInUp}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Learn from a certified female scholar with extensive experience in Quranic education
          </motion.p>
        </motion.div>

        {/* Teacher Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left Column - Image & Basic Info */}
            <div className="relative bg-gradient-to-br from-emerald-600 to-rose-600 p-8 lg:p-12">
              {/* Decorative Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
                  backgroundSize: '40px 40px'
                }} />
              </div>
              
              <div className="relative">
                <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl mb-6 ring-4 ring-white/20">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1 shadow-lg">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold text-gray-900">{teacher.rating}</span>
                    <span className="text-xs text-gray-500">(450+ reviews)</span>
                  </div>
                </div>
                
                <div className="text-center lg:text-left">
                  <h3 className="text-3xl font-bold text-white mb-2">{teacher.name}</h3>
                  <p className="text-rose-100 text-lg mb-4">{teacher.title}</p>
                  
                  <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                    <div className="flex items-center gap-2 text-white/90 bg-white/10 px-4 py-2 rounded-full">
                      <GraduationCap className="w-4 h-4" />
                      <span className="text-sm">{teacher.experience} experience</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90 bg-white/10 px-4 py-2 rounded-full">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{teacher.students}+ students</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="p-8 lg:p-12">
              {/* Bio */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-emerald-600" />
                  About Ustadha Areeba
                </h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {teacher.bio}
                </p>
                <div className="bg-gradient-to-r from-emerald-50 to-rose-50 p-4 rounded-xl">
                  <p className="text-gray-700 italic">
                    "{teacher.teachingPhilosophy}"
                  </p>
                </div>
              </div>

              {/* Qualifications */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-600" />
                  Qualifications & Education
                </h4>
                <div className="space-y-2">
                  {teacher.education.map((edu, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{edu}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specialties */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-600" />
                  Teaching Specialties
                </h4>
                <div className="flex flex-wrap gap-2">
                  {teacher.specialties.map((specialty, idx) => (
                    <span
                      key={idx}
                      className="bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Schedule */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                  Schedule & Availability
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-4 h-4" />
                    <span>Timezone: {teacher.schedule.timezone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar className="w-4 h-4" />
                    <span>Available: {teacher.schedule.availability}</span>
                  </div>
                  <div className="text-sm text-emerald-600 bg-emerald-50 p-2 rounded-lg">
                    ⚡ {teacher.schedule.trialSlots}
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-600" />
                  Achievements
                </h4>
                <div className="space-y-2">
                  {teacher.achievements.map((achievement, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
                <Link
                  href="/contact"
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-center px-6 py-3 rounded-xl font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Book Free Trial with {teacher.name.split(' ')[0]}
                </Link>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 border-2 border-emerald-600 text-emerald-700 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4" />
                  Ask a Question
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <Shield className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-1">100% Female Environment</h4>
            <p className="text-sm text-gray-600">Comfortable learning space for women</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <MessageCircle className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-1">24/7 Support</h4>
            <p className="text-sm text-gray-600">Continuous guidance and assistance</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <GraduationCap className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-1">Certified Curriculum</h4>
            <p className="text-sm text-gray-600">Structured learning path to mastery</p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500 to-rose-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-rose-600 hover:to-rose-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <Sparkles className="w-5 h-5" />
            Start Your Free Trial Today
            <Sparkles className="w-5 h-5" />
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            No credit card required • 30-minute personalized session
          </p>
        </motion.div>
      </div>
    </section>
  )
}