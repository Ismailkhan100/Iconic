'use client';

import { use, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Wrench,
  Droplets,
  Flame,
  Cog,
  Factory,
  Shield,
  Leaf,
  Award,
  Users,
  TrendingUp,
  Target,
  Eye,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { u } from "framer-motion/client";

export default function AboutPage() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const stats = [
    { number: "500+", label: "Projects Completed", icon: CheckCircle },
    { number: "15+", label: "Years Experience", icon: TrendingUp },
    { number: "200+", label: "Satisfied Clients", icon: Users },
    { number: "99%", label: "Client Retention", icon: Award },
  ];

  const capabilities = [
    { 
      icon: Wrench, 
      label: "MEP Solutions",
      description: "Complete mechanical, electrical & plumbing systems"
    },
    { 
      icon: Factory, 
      label: "Clean Rooms",
      description: "Contamination-controlled environments for critical processes"
    },
    { 
      icon: Droplets, 
      label: "Water Treatment",
      description: "Advanced filtration and purification systems"
    },
    { 
      icon: Flame, 
      label: "Fire & Safety",
      description: "Comprehensive fire protection and safety solutions"
    },
    { 
      icon: Cog, 
      label: "HVAC Systems",
      description: "Climate control and air quality management"
    },
    { 
      icon: Shield, 
      label: "Safety Compliance",
      description: "Regulatory compliance and safety auditing"
    },
  ];

  const industries = [
    { name: "Pharmaceutical", icon: "💊", gradient: "from-blue-500 to-cyan-500" },
    { name: "Automobile", icon: "🚗", gradient: "from-red-500 to-orange-500" },
    { name: "Power Generation", icon: "⚡", gradient: "from-yellow-500 to-amber-500" },
    { name: "Food & Beverages", icon: "🏭", gradient: "from-green-500 to-emerald-500" },
    { name: "Medical Care", icon: "🏥", gradient: "from-pink-500 to-rose-500" },
    { name: "Semiconductor", icon: "💾", gradient: "from-purple-500 to-violet-500" },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-white text-gray-900 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(120,119,198,0.3), transparent 70%)'
          }}></div>
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(circle at 70% 70%, rgba(76,29,149,0.3), transparent 70%)'
          }}></div>
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full text-blue-300 text-sm font-medium mb-6">
                  Industrial Excellence Since 2008
                </div>
                <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                  About{" "}
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    Iconic Indus
                  </span>
                  <br />
                  Tech Solutions
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
                  Pioneering industrial innovation through cutting-edge engineering solutions, 
                  delivering excellence in Steel Fabrication, HVAC, Clean Rooms, 
                  Water Treatment, and Fire Safety systems.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105">
                  Discover Our Services
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 border-2 border-white/30 hover:border-white/60 backdrop-blur-sm rounded-full font-semibold transition-all duration-300 hover:bg-white/10">
                  View Projects
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 transform hover:scale-105"
                  >
                    <stat.icon className="w-8 h-8 text-cyan-400 mb-3" />
                    <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                    <div className="text-gray-300 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Who We Are
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              A premier industrial solutions provider transforming industries through innovative engineering excellence
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-xl p-10 h-full">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h3>
                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  Iconic Indus Tech Solutions (IITS) stands at the forefront of industrial innovation, 
                  specializing in comprehensive MEP, HVAC, Clean Room, Water Treatment, and Fire Safety solutions. 
                  Our journey began with a vision to revolutionize industrial infrastructure through 
                  cutting-edge technology and uncompromising quality standards.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  We partner with leading organizations across diverse industries, delivering tailor-made solutions 
                  that seamlessly blend technical expertise with operational excellence, ensuring optimal performance 
                  and sustained value creation.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-2xl p-8">
                <h4 className="text-xl font-bold mb-4">Core Services</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-300" />
                    <span>Turnkey Project Execution</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-300" />
                    <span>System Revamp & Retrofit</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-300" />
                    <span>Premium Quality Components</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan-300" />
                    <span>Comprehensive AMC Services</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gradient-to-br from-slate-100 to-blue-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To empower industries with efficient, safe, and sustainable solutions by integrating 
                advanced engineering practices with client-focused service delivery, creating lasting 
                value for our partners and contributing to a more sustainable industrial future.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                To be the global benchmark for industrial excellence, setting new standards in 
                safety, quality, and sustainability across all industries we serve.
              </p>
              <div className="grid grid-cols-1 gap-3">
                {[
                  "Customer-centric innovation",
                  "Global best practices",
                  "World-class service delivery",
                  "Unwavering integrity",
                  "Sustainable growth focus",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Core Capabilities
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions engineered for excellence across multiple industrial domains
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 text-center transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover:border-blue-200 cursor-pointer"
                onMouseEnter={() => setHoveredCard(`capability-${idx}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform duration-300 ${hoveredCard === `capability-${idx}` ? 'scale-110' : ''}`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{item.label}</h4>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Industries We Serve
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted partners across diverse sectors, delivering specialized solutions for unique industry challenges
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 cursor-pointer"
                onMouseEnter={() => setHoveredCard(`industry-${idx}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${industry.gradient} transition-opacity duration-500 ${hoveredCard === `industry-${idx}` ? 'opacity-10' : 'opacity-0'}`}></div>
                <div className="relative p-8 text-center">
                  <div className="text-4xl mb-4">{industry.icon}</div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{industry.name}</h4>
                  <div className={`w-12 h-1 bg-gradient-to-r ${industry.gradient} mx-auto rounded-full`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-24 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(120,119,198,0.3), transparent 70%)'
        }}></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Industrial Infrastructure?
            </h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              Partner with us to design and deliver innovative, efficient, and safe industrial solutions 
              that drive your business forward. Let's build the future together.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="group px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-full font-semibold text-lg transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105">
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 border-2 border-white/30 hover:border-white/60 backdrop-blur-sm rounded-full font-semibold text-lg transition-all duration-300 hover:bg-white/10 transform hover:scale-105">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

  {/* Footer */}
  <Footer />
      </main>
    </>
  );
}