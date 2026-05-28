// components/Testimonials.tsx
import Image from 'next/image'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Aisha Rahman',
    location: 'United Kingdom',
    course: 'Tajweed Course',
    image: '/images/testimonials/aisha.jpg',
    text: 'The Ain Khan Academy has transformed my relationship with the Quran. The female teachers are so patient and knowledgeable. I finally feel confident in my recitation.',
    rating: 5,
  },
  {
    name: 'Fatima Khan',
    location: 'Canada',
    course: 'Hifz Program',
    image: '/images/testimonials/fatima.jpg',
    text: 'As a mother, finding time to study Quran was challenging. The flexible scheduling and understanding teachers made it possible. Ive memorized 5 Juz in one year!',
    rating: 5,
  },
  {
    name: 'Maryam Ali',
    location: 'Australia',
    course: 'Tafseer Course',
    image: '/images/testimonials/maryam.jpg',
    text: 'The Tafseer classes have deepened my understanding of Quran immensely. Being in an all-women environment allows me to ask questions freely.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-amiri">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from women who found their perfect learning environment
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                  <p className="text-xs text-emerald-600 mt-1">{testimonial.course}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-gray-700 italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}