'use client';

import Image from 'next/image';
import { Heart, Globe, Award, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h1>
          <p className="text-xl text-gray-600">
            FaryalliBass was born from a passion for timeless fashion and sustainable practices
          </p>
        </div>
      </section>
      
      {/* Mission */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-4">
              To create beautiful, sustainable clothing that empowers individuals to express their unique style while respecting our planet.
            </p>
            <p className="text-gray-600">
              Every piece is designed with intention, crafted with care, and made to last beyond seasons.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image 
              src="/images/about-mission.jpg" 
              alt="Our Mission"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
      
      {/* Values */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <Heart className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Quality First</h3>
              <p className="text-gray-600">Premium materials and expert craftsmanship</p>
            </div>
            <div className="text-center">
              <Globe className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Sustainability</h3>
              <p className="text-gray-600">Eco-friendly practices and materials</p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Ethical Production</h3>
              <p className="text-gray-600">Fair wages and safe working conditions</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Community</h3>
              <p className="text-gray-600">Building connections through fashion</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}