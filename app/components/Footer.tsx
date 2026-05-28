// components/Footer.tsx
import Link from 'next/link'
import { Heart, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="text-xl font-amiri font-bold mb-4">The Ain Khan Academy</h3>
            <p className="text-gray-400 mb-4">
              Exclusive Quran education for women in a comfortable and supportive environment.
            </p>
            <div className="flex items-center gap-2 text-rose-400">
              <Heart className="w-4 h-4" />
              <span className="text-sm">Where women excel in Quran</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link href="/courses" className="text-gray-400 hover:text-white">Our Courses</Link></li>
              <li><Link href="/teachers" className="text-gray-400 hover:text-white">Our Teachers</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white">Free Trial</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-semibold mb-4">Popular Courses</h4>
            <ul className="space-y-2">
              <li><Link href="/courses" className="text-gray-400 hover:text-white">Tajweed for Women</Link></li>
              <li><Link href="/courses" className="text-gray-400 hover:text-white">Quran Memorization</Link></li>
              <li><Link href="/courses" className="text-gray-400 hover:text-white">Tafseer Course</Link></li>
              <li><Link href="/courses" className="text-gray-400 hover:text-white">Arabic Language</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>theainkhanacademy@gmail.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+923190048685</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>Online Worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} The Ain Khan Academy. All rights reserved.</p>
          <p className="mt-2">Exclusively for women | Learn Quran with confidence</p>
        </div>
      </div>
    </footer>
  )
}