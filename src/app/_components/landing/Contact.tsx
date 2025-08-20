'use client';

import { useState } from 'react';
import { Instagram, Youtube, Mail, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <section className="relative py-10 sm:py-10 overflow-hidden" style={{
    }}>
      {/* Left Side Chart Placeholder */}
      <div className="absolute left-8 top-1/2 transform -translate-y-1/2 w-48 h-64 opacity-30">
        <div className="relative w-full h-full">
          {/* Chart bars */}
         
        </div>
      </div>

      <div className="mx-auto max-w-8xl px-6 lg:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">
            Contact us
          </h2>
        </div>

        {/* Contact Card */}
        <div className="relative max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600/20 via-indigo-600/20 to-purple-500/20 rounded-3xl p-[2px] backdrop-blur-md border border-purple-400/30 shadow-2xl">
            <div className="bg-gradient-to-br from-indigo-900/40 via-purple-900/30 to-indigo-800/40 rounded-3xl backdrop-blur-md">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                
                {/* Left Column - Contact Information */}
                <div className="relative p-8 flex flex-col justify-between min-h-[500px]">
                  {/* Contact Heading and Info */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Contact Information
                    </h3>
                    <p className="text-white/70 mb-12">
                      Say something to start a live chat!
                    </p>
                    
                    {/* Contact Details - Centered */}
                    <div className="space-y-8 flex flex-col items-center text-center">
                      <div className="flex flex-col items-center space-y-2">
                        <Instagram className="h-6 w-6 text-white/80" />
                        <span className="text-white/90">@pipstheory</span>
                      </div>
                      <div className="flex flex-col items-center space-y-2">
                        <Youtube className="h-6 w-6 text-white/80" />
                        <span className="text-white/90">Pips Theory Official</span>
                      </div>
                      <div className="flex flex-col items-center space-y-2">
                        <Mail className="h-6 w-6 text-white/80" />
                        <span className="text-white/90">support@pipstheory.com</span>
                      </div>
                    </div>
                  </div>

                  {/* Social Icons at Bottom */}
                  <div className="flex justify-center space-x-4 mt-8">
                    <button className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                      <Instagram className="h-5 w-5 text-white" />
                    </button>
                    <button className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                      <Youtube className="h-5 w-5 text-white" />
                    </button>
                    <button className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                      <Mail className="h-5 w-5 text-white" />
                    </button>
                  </div>

                  {/* Decorative Circles */}
                  <div className="absolute bottom-16 right-8">
                    <div className="relative">
                      <div className="w-20 h-20 bg-purple-500/20 rounded-full"></div>
                      <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-purple-400/15 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Contact Form */}
                <div className="bg-white/95 rounded-r-3xl p-8 relative">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors text-gray-900"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Doe"
                          className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors text-gray-900"
                          required
                        />
                      </div>
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors text-gray-900"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+1 012 3456 789"
                          className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors text-gray-900"
                        />
                      </div>
                    </div>

                    {/* Subject Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-4">
                        Select Subject?
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        {['General Inquiry', 'General Inquiry', 'General Inquiry', 'General Inquiry'].map((option, index) => (
                          <label key={index} className="flex items-center">
                            <input
                              type="radio"
                              name="subject"
                              value={option}
                              checked={formData.subject === option && index === 0}
                              onChange={handleInputChange}
                              className="mr-3 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                            />
                            <span className="text-sm text-gray-700">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Write your message.."
                        className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors resize-none text-gray-900"
                        required
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end pt-4">
                      <button
                        type="submit"
                        className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-full flex items-center space-x-2 transition-all duration-200 transform hover:scale-105 font-medium"
                      >
                        <span>SEND MESSAGE</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}