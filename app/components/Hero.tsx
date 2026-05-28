// components/Hero.tsx
import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, Users, Star, Heart } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-rose-50 via-emerald-50 to-teal-50 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L55 30L30 55L5 30L30 5z' fill='%23059989' fill-opacity='0.2'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center bg-rose-100 rounded-full px-4 py-2 mb-6">
              <Heart className="w-4 h-4 mr-2 text-rose-600" />
              <span className="text-rose-700 text-sm font-medium">Exclusively for Women & Girls</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 font-amiri">
              The Ain Khan Academy
            </h1>
            
            <p className="text-2xl lg:text-3xl text-emerald-700 mb-4 font-amiri">
              Where Women Excel in Quranic Studies
            </p>
            
            <p className="text-lg lg:text-xl text-gray-600 mb-8">
              Learn Quran, Tajweed, and Tafseer with qualified female teachers in a 
              comfortable and supportive environment designed specifically for women.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                href="/free-trial"
                className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors shadow-lg"
              >
                Start Your Free Trial
              </Link>
              <Link
                href="/courses"
                className="bg-white text-emerald-700 border-2 border-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
              >
                Explore Courses
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="flex items-center gap-2 text-2xl font-bold text-emerald-700">
                  <Users className="w-6 h-6" />
                  <span>1000+</span>
                </div>
                <p className="text-gray-600">Women Students</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-2xl font-bold text-emerald-700">
                  <BookOpen className="w-6 h-6" />
                  <span>25+</span>
                </div>
                <p className="text-gray-600">Female Teachers</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-2xl font-bold text-emerald-700">
                  <Star className="w-6 h-6" />
                  <span>4.9</span>
                </div>
                <p className="text-gray-600">Student Rating</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/women-quran-study.jpg"
                alt="Women studying Quran together"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                <div className="text-white">
                  <p className="text-2xl font-amiri mb-2">رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً</p>
                  <p className="text-sm opacity-90">"Our Lord, give us in this world good" (2:201)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}