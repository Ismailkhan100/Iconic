"use client";
import { motion } from "framer-motion";
import { 
  Wrench, 
  Wind, 
  Droplets, 
  Flame, 
  ArrowRight, 
  Play, 
  CheckCircle, 
  Star,
  Award,
  Users,
  Clock,
  Shield,
  Target,
  Quote,
  ChevronRight,
  Phone,
  Mail,
  MapPin
} from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  const services = [
    { name: "Steel Fabrication", icon: Wrench, description: "Custom & industrial builds", features: ["Precision Manufacturing", "Quality Assurance", "On-time Delivery"] },
    { name: "HVAC & Clean Room", icon: Wind, description: "Climate control & purification", features: ["Energy Efficient", "ISO Compliance", "24/7 Monitoring"] },
    { name: "Water Treatment", icon: Droplets, description: "Purification & filtration systems", features: ["Advanced Technology", "Sustainable Solutions", "Compliance Ready"] },
    { name: "Fire & Safety", icon: Flame, description: "Fire suppression & safety gear", features: ["Code Compliant", "Emergency Response", "Training Included"] },
  ];

  const stats = [
    { value: "500+", label: "Projects Delivered", icon: Target },
    { value: "98%", label: "Client Satisfaction", icon: Award },
    { value: "24/7", label: "Support Available", icon: Clock },
    { value: "15+", label: "Years Experience", icon: Users },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      position: "Plant Manager",
      company: "Biocon Pharmaceuticals",
      content: "ICONIC INDUS delivered our clean room HVAC system ahead of schedule with exceptional quality. Their attention to pharmaceutical compliance standards is unmatched.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Priya Sharma",
      position: "Operations Director",
      company: "Titan Industries",
      content: "The fire safety systems installed by ICONIC INDUS have given us complete peace of mind. Professional team, excellent execution, and ongoing support.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Arjun Patel",
      position: "Facility Head",
      company: "Strides Pharma",
      content: "Outstanding water treatment solution that exceeded our expectations. The system efficiency and reliability have been remarkable over the past 3 years.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    }
  ];

  const whyChooseUs = [
    {
      title: "Certified Excellence",
      description: "ISO 9001:2015 certified with industry-leading quality standards",
      icon: Award
    },
    {
      title: "Expert Team",
      description: "Skilled engineers and technicians with extensive industry experience",
      icon: Users
    },
    {
      title: "Comprehensive Solutions",
      description: "End-to-end project management from design to maintenance",
      icon: Target
    },
    {
      title: "Safety First",
      description: "Rigorous safety protocols and compliance with all regulations",
      icon: Shield
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { delayChildren: 0.3, staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: "spring" as const, damping: 12, stiffness: 100 } 
    },
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1581091870686-5b6d6b1c1b8f?auto=format&fit=crop&w=1920&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-blue-900/90 to-slate-800/95"></div>

          {/* Subtle Particles */}
          <div className="absolute inset-0">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
                style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
                animate={{ y: [0, -20, 0], opacity: [0.2, 0.8, 0.2] }}
                transition={{
                  duration: 4 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20">
          <motion.div className="text-center" variants={containerVariants} initial="hidden" animate="visible">
            {/* Professional Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center px-6 py-3 rounded-full bg-blue-600/10 backdrop-blur-sm border border-blue-400/20 text-blue-300 text-sm font-semibold mb-8"
            >
              <Award className="w-4 h-4 mr-2" />
              ISO 9001:2015 Certified • Industry Leaders Since 2009
            </motion.div>

            {/* Professional Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white mb-6"
            >
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                ICONIC INDUS
              </span>
              <br />
              <span className="text-white font-light">TECH SOLUTIONS</span>
            </motion.h1>

            {/* Professional Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed font-light"
            >
              Leading provider of comprehensive industrial solutions including{" "}
              <span className="text-blue-400 font-medium">precision steel fabrication</span>,{" "}
              <span className="text-cyan-300 font-medium">advanced HVAC systems</span>,{" "}
              <span className="text-blue-400 font-medium">water treatment technologies</span>, and{" "}
              <span className="text-orange-400 font-medium">fire safety solutions</span>.
            </motion.p>

            {/* Professional Features */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-8 mb-12 text-gray-300"
            >
              {[
                { icon: CheckCircle, text: "Certified Professionals" },
                { icon: Shield, text: "Compliance Guaranteed" },
                { icon: Clock, text: "24/7 Emergency Support" }
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center space-x-3">
                  <Icon className="w-5 h-5 text-green-400" />
                  <span className="text-sm font-medium">{text}</span>
                </div>
              ))}
            </motion.div>

            {/* Professional CTA */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
            >
              <Link
                href="/services"
                className="group inline-flex items-center justify-center px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                Request Consultation
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group inline-flex items-center justify-center px-10 py-4 bg-white/5 hover:bg-white/10 text-white rounded-lg font-semibold backdrop-blur-sm border border-white/10 hover:border-blue-400/30 transition-all duration-300">
                <Phone className="w-5 h-5 mr-2" />
                +91 98765 43210
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {stats.map(({ value, label, icon: Icon }, index) => (
                <motion.div
                  key={label}
                  className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1, type: "spring", stiffness: 200 }}
                >
                  <Icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">{value}</div>
                  <div className="text-gray-400 text-sm font-medium">{label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Our Core <span className="text-blue-600">Services</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Comprehensive industrial solutions designed to meet the highest standards of quality, safety, and efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map(({ name, icon: Icon, description, features }) => (
              <motion.div
                key={name}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-slate-200"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <Icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{name}</h3>
                    <p className="text-slate-600 mb-4">{description}</p>
                    <ul className="space-y-2">
                      {features.map((feature) => (
                        <li key={feature} className="flex items-center space-x-2 text-sm text-slate-700">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link 
                      href={`/services/${name.toLowerCase().replace(/ /g, '-')}`}
                      className="inline-flex items-center mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm group"
                    >
                      Learn More 
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose <span className="text-blue-400">ICONIC INDUS</span>
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              We combine industry expertise with cutting-edge technology to deliver solutions that exceed expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map(({ title, description, icon: Icon }) => (
              <motion.div
                key={title}
                className="text-center p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-16 h-16 bg-blue-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              What Our <span className="text-blue-600">Clients Say</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what industry leaders have to say about our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map(({ name, position, company, content, rating, image }) => (
              <motion.div
                key={name}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  <Quote className="w-8 h-8 text-blue-600 mb-4" />
                </div>
                <p className="text-slate-700 mb-6 italic leading-relaxed">"{content}"</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={image}
                      alt={name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-slate-800">{name}</h4>
                      <p className="text-sm text-slate-600">{position}</p>
                      <p className="text-sm text-blue-600 font-medium">{company}</p>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Customers Section */}
      <section className="bg-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            Trusted by Industry <span className="text-blue-600">Leaders</span>
          </h2>
          <p className="text-slate-600 mb-12 max-w-2xl mx-auto">
            We've had the privilege of working with some of the most respected companies in pharmaceuticals, manufacturing, and industrial sectors.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center">
            {[
              "Himalaya", "Omniactive", "Daffy Group", "Global Calcium", "Geltec", "Biocon", "Recipharm",
              "Maiva", "Schaeffler", "Reckitt", "Strides", "Hikal", "Ashirvad", "Titan"
            ].map((company, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-4 bg-white rounded-xl hover:bg-blue-50 transition border border-slate-200"
              >
                <span className="text-slate-600 font-semibold text-sm">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your industrial needs and create a customized solution that drives your business forward.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              <Phone className="w-5 h-5 mr-2" />
              Call +91 98765 43210
            </button>
            <button className="inline-flex items-center justify-center px-8 py-4 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors border border-blue-500">
              <Mail className="w-5 h-5 mr-2" />
              Email Us
            </button>
          </div>

          <div className="flex items-center justify-center space-x-6 text-blue-100">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span className="text-sm">Bengaluru, Karnataka</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span className="text-sm">Available 24/7</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}