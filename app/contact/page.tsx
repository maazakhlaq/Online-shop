'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };
  
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4">Contact Us</h1>
      <p className="text-center text-gray-600 mb-12">We'd love to hear from you</p>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="w-6 h-6" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-600">hello@faryallibass.com</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Phone className="w-6 h-6" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-600">+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <MapPin className="w-6 h-6" />
              <div>
                <h3 className="font-semibold">Address</h3>
                <p className="text-gray-600">
                  123 Fashion Street<br />
                  New York, NY 10001
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Clock className="w-6 h-6" />
              <div>
                <h3 className="font-semibold">Hours</h3>
                <p className="text-gray-600">
                  Mon-Fri: 9am - 6pm<br />
                  Sat-Sun: 10am - 4pm
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            required
            className="w-full border rounded-md px-4 py-2"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            className="w-full border rounded-md px-4 py-2"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input
            type="text"
            placeholder="Subject"
            required
            className="w-full border rounded-md px-4 py-2"
            value={formData.subject}
            onChange={(e) => setFormData({...formData, subject: e.target.value})}
          />
          <textarea
            placeholder="Your Message"
            required
            rows={5}
            className="w-full border rounded-md px-4 py-2"
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
          />
          <button type="submit" className="w-full bg-black text-white py-3 rounded-md">
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}