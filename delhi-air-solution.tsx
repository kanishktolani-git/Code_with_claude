import React, { useState, useEffect } from 'react';
import { Wind, Leaf, Factory, Users, TrendingDown, CheckCircle, Mail, Phone, MapPin, Menu, X } from 'lucide-react';

export default function AirClearDelhi() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentAQI, setCurrentAQI] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAQI(prev => {
        const target = 152;
        const diff = target - prev;
        return prev + Math.sign(diff) * Math.min(Math.abs(diff), 3);
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const solutions = [
    {
      icon: <Wind className="w-12 h-12" />,
      title: "Air Purification Towers",
      description: "Industrial-scale air purifiers strategically placed across Delhi, capable of cleaning 600,000 cubic meters of air per hour."
    },
    {
      icon: <Leaf className="w-12 h-12" />,
      title: "Green Belt Expansion",
      description: "Creating 50+ urban forests and vertical gardens using native species that naturally filter pollutants."
    },
    {
      icon: <Factory className="w-12 h-12" />,
      title: "Industrial Monitoring",
      description: "Real-time emission tracking and AI-powered compliance systems for factories and construction sites."
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Community Engagement",
      description: "Empowering residents with pollution alerts, clean transport incentives, and educational programs."
    }
  ];

  const stats = [
    { label: "Air Quality Improvement", value: "35%", icon: <TrendingDown /> },
    { label: "Purification Towers", value: "28", icon: <Wind /> },
    { label: "Trees Planted", value: "50K+", icon: <Leaf /> },
    { label: "Lives Impacted", value: "2M+", icon: <Users /> }
  ];

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <nav className="fixed w-full bg-slate-900/90 backdrop-blur-lg z-50 border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                AirClear Delhi
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="hover:text-green-400 transition">Home</button>
              <button onClick={() => scrollToSection('solutions')} className="hover:text-green-400 transition">Solutions</button>
              <button onClick={() => scrollToSection('impact')} className="hover:text-green-400 transition">Impact</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-green-400 transition">Contact</button>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-blue-500/20">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left hover:text-green-400 transition">Home</button>
              <button onClick={() => scrollToSection('solutions')} className="block w-full text-left hover:text-green-400 transition">Solutions</button>
              <button onClick={() => scrollToSection('impact')} className="block w-full text-left hover:text-green-400 transition">Impact</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left hover:text-green-400 transition">Contact</button>
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Breathing Life Into
                <span className="block bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                  Delhi's Air
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Combining cutting-edge technology with nature-based solutions to combat air pollution and create a healthier Delhi for future generations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => scrollToSection('solutions')} className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/50 transition transform hover:scale-105">
                  Our Solutions
                </button>
                <button onClick={() => scrollToSection('contact')} className="px-8 py-4 border-2 border-green-400 rounded-lg font-semibold hover:bg-green-400/10 transition">
                  Get Involved
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-3xl p-8 backdrop-blur-lg border border-green-500/30">
                <div className="text-center mb-4">
                  <div className="text-7xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                    {currentAQI}
                  </div>
                  <div className="text-sm text-gray-400 mt-2">Current AQI (Live)</div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-slate-800/50 rounded-lg p-3">
                    <span>PM 2.5</span>
                    <span className="text-green-400">↓ 42%</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-800/50 rounded-lg p-3">
                    <span>PM 10</span>
                    <span className="text-green-400">↓ 38%</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-800/50 rounded-lg p-3">
                    <span>NO₂</span>
                    <span className="text-green-400">↓ 29%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="impact" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mb-4">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-green-400 mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Solutions</h2>
            <p className="text-xl text-gray-400">Multi-faceted approach to cleaner air</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, idx) => (
              <div 
                key={idx}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-blue-500/20 hover:border-green-500/50 transition transform hover:scale-105 hover:shadow-xl hover:shadow-green-500/20"
              >
                <div className="text-green-400 mb-4">{solution.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{solution.title}</h3>
                <p className="text-gray-400">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Technology Meets Nature</h2>
              <div className="space-y-4">
                {[
                  "AI-powered pollution prediction models",
                  "IoT sensor network across 100+ locations",
                  "Real-time data analytics dashboard",
                  "Mobile app for citizen engagement",
                  "Blockchain-verified carbon credits"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-2xl p-8 border border-green-500/30">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop" 
                alt="Delhi skyline"
                className="rounded-xl w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-400">Join us in our mission to clean Delhi's air</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Address</div>
                  <div className="text-gray-400">Green Tech Park, Sector 18<br />Gurugram, Haryana 122015</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Phone</div>
                  <div className="text-gray-400">+91 11 4567 8900</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Email</div>
                  <div className="text-gray-400">contact@aircleardelhi.org</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 bg-slate-800 border border-blue-500/30 rounded-lg focus:outline-none focus:border-green-400 transition"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 bg-slate-800 border border-blue-500/30 rounded-lg focus:outline-none focus:border-green-400 transition"
              />
              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="4"
                className="w-full px-4 py-3 bg-slate-800 border border-blue-500/30 rounded-lg focus:outline-none focus:border-green-400 transition"
              ></textarea>
              <button
                onClick={handleSubmit}
                className="w-full px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/50 transition transform hover:scale-105"
              >
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 border-t border-blue-500/20 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 AirClear Delhi. Making Delhi breathe easier, one innovation at a time.</p>
        </div>
      </footer>
    </div>
  );
}