'use client';

import { useState } from "react";
import { 
  Wrench, 
  FlaskRound, 
  Layers, 
  Settings,
  CheckCircle,
  ArrowRight,
  Award,
  Shield,
  Zap,
  Beaker,
  Filter,
  Gauge,
  TrendingUp,
  Users,
  Clock,
  Factory,
  Wind,
  Flame,
  Droplet,
  Building2,
  Thermometer,
  Eye,
  Microscope,
  HardHat,
  ChevronDown,
  Star,
  Globe,
  Target,
  CheckSquare
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Enhanced Hero Section
function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg px-6 py-3 rounded-full border border-white/20 mb-8">
            <Award className="w-5 h-5 text-yellow-400" />
            <span className="text-sm font-medium">15+ Years of Excellence</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Iconic Solutions
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Comprehensive industrial solutions spanning fabrication, MEP projects, HVAC systems, 
            water treatment, cleanroom technology, and fire safety solutions
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-4">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm text-gray-300">Projects Completed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-4">
              <div className="text-2xl font-bold">98%</div>
              <div className="text-sm text-gray-300">Client Satisfaction</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-4">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm text-gray-300">Support Available</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}

// Enhanced Service Card Component
function ServiceCard({ service, index }: { service: any, index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200 transform hover:-translate-y-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={`h-3 bg-gradient-to-r ${service.gradient}`}></div>
      
      <div className="p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={`w-20 h-20 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center transition-all duration-300 ${
              isHovered ? 'scale-110 rotate-3' : ''
            }`}>
              <service.icon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm text-gray-600">Premium Service</span>
              </div>
            </div>
          </div>
        </div>
        
        <p className="text-gray-600 leading-relaxed mb-6 text-lg">{service.description}</p>
        
        <div className={`grid gap-4 transition-all duration-500 ${
          isExpanded ? 'max-h-none' : 'max-h-80 overflow-hidden'
        }`}>
          {service.features.slice(0, isExpanded ? service.features.length : 4).map((feature: string, idx: number) => (
            <div key={idx} className="flex items-start gap-3 group p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-gray-700 leading-relaxed font-medium">{feature}</span>
            </div>
          ))}
        </div>
        
        {service.features.length > 4 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`mt-6 w-full bg-gradient-to-r ${service.gradient} text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2`}
          >
            {isExpanded ? 'Show Less' : `View All ${service.features.length} Features`}
            <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
    </div>
  );
}

// Supply Category Component
function SupplyCategory({ category }: { category: any }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 overflow-hidden">
      <div className={`p-6 bg-gradient-to-r ${category.gradient}`}>
        <div className="flex items-center gap-3 text-white">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center">
            <category.icon className="w-6 h-6" />
          </div>
          <h4 className="text-xl font-bold">{category.title}</h4>
        </div>
      </div>
      
      <div className="p-6">
        <div className={`grid gap-3 transition-all duration-300 ${
          isExpanded ? 'max-h-none' : 'max-h-48 overflow-hidden'
        }`}>
          {category.products.slice(0, isExpanded ? category.products.length : 6).map((product: string, idx: number) => (
            <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient}`}></div>
              <span className="text-gray-700 font-medium">{product}</span>
            </div>
          ))}
        </div>
        
        {category.products.length > 6 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-4 text-blue-600 hover:text-blue-800 font-semibold text-sm flex items-center gap-2 transition-colors"
          >
            {isExpanded ? 'Show Less' : `View All ${category.products.length} Products`}
            <ArrowRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
    </div>
  );
}

// Key Stats Component
function KeyStats() {
  const stats = [
    { icon: TrendingUp, number: "98%", label: "Success Rate", color: "text-green-400" },
    { icon: Users, number: "200+", label: "Global Clients", color: "text-blue-400" },
    { icon: Award, number: "15+", label: "Years Experience", color: "text-yellow-400" },
    { icon: Globe, number: "24/7", label: "Support", color: "text-purple-400" },
  ];

  return (
    <section className="bg-gradient-to-r from-blue-900 to-indigo-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Trusted by Industry Leaders</h2>
          <p className="text-xl text-gray-300">Delivering excellence across multiple sectors</p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105">
              <stat.icon className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
              <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ProjectPage() {
  const services = [
    {
      icon: Factory,
      title: "Fabrication & Maintenance",
      gradient: "from-blue-600 to-cyan-600",
      description: "Specialized in design, fabrication & erection of all kinds of steel and metal works as required by project specifications.",
      features: [
        "Structural Steel Fabrication & Erection with precision engineering",
        "Fabrication of Cleanrooms fire rated steel doors (ANSI A115 compliant)",
        "Professional Fabrication & Erection of Industrial Ducts",
        "Complete Pipeline Fabrication & Erection Services",
        "Custom storage tanks, platforms, trolley, and grills fabrication",
        "Plant and Equipment Fabrication, Erection & Maintenance",
        "Specialized Steel Vessels Fabrication",
        "Expert Die Repair & Maintenance Services"
      ]
    },
    {
      icon: Building2,
      title: "MEP Turnkey Projects",
      gradient: "from-purple-600 to-pink-600",
      description: "Complete MEP solutions for Pharma, Hospitals, Electronic and Automobile Industries with advanced cleanroom technology.",
      features: [
        "Pharmaceutical, Hospital, Electronic & Automobile Industry Solutions",
        "Clean rooms with modular Laboratory setup (all classifications)",
        "State-of-the-art Modular Operation Theatre and equipment",
        "Comprehensive Clean room Accessories, Doors & Furniture",
        "Pass box, Laminar Air flow, Bio Safety Cabinets supply",
        "Dispensing Booth, Air showers, and Modular systems",
        "AHU's, Garment Cabinets, and Modular Clean Room Panels",
        "Professional Instrument Tables & Cabinet installations"
      ]
    },
    {
      icon: Wind,
      title: "HVAC Systems Solutions",
      gradient: "from-green-600 to-emerald-600",
      description: "Advanced Heating, Ventilating and Air Conditioning solutions with complete installation, testing, and maintenance services.",
      features: [
        "Complete HVAC Installation, Testing & Commissioning",
        "HVAC project validation and Temperature Mapping services",
        "Custom cleanroom classification design and duct flow optimization",
        "Dust collectors & Scrubbers supply and maintenance",
        "Water cooled coils/DX coils AHUs/Chillers services",
        "Comprehensive Air Filters (Pre, Fine, HEPA, ULPA, Bag filters)",
        "Cooling tower spares and specialized chemicals",
        "24/7 HVAC system monitoring and support"
      ]
    },
    {
      icon: Droplet,
      title: "Water Treatment Solutions",
      gradient: "from-indigo-600 to-blue-600",
      description: "Comprehensive water treatment systems including RO, ETP, STP, and demineralization plants with complete chemical supply.",
      features: [
        "Complete RO system design, installation & maintenance",
        "Raw water Pretreatment and Brackish Water RO Systems",
        "Advanced Sea Water RO systems and Water Softening Plants",
        "Effluent Treatment Plant (ETP) and Sewage Treatment Plant (STP)",
        "Professional De-mineralization Plants installation",
        "Complete range of treatment chemicals and boiler water chemicals",
        "RO Anti-scalant, pH Booster, and Membrane Cleaners",
        "24/7 troubleshooting and technical support services"
      ]
    },
    {
      icon: Shield,
      title: "Fire & Safety Solutions",
      gradient: "from-red-600 to-orange-600",
      description: "Comprehensive fire safety and occupational health solutions with emergency planning and industrial protection systems.",
      features: [
        "Professional OHS Hazard Identification services",
        "Comprehensive Risk Assessment & Control planning",
        "On-Site Emergency Plan development and implementation",
        "Fire hydrant systems testing, inspection & maintenance",
        "Complete PPE supply and Industrial Fire protection systems",
        "All types of Fire extinguisher HP testing and refilling",
        "Emergency response training and safety consultancy",
        "Compliance with international safety standards"
      ]
    },
    {
      icon: Microscope,
      title: "Cleanroom Solutions",
      gradient: "from-teal-600 to-cyan-600",
      description: "Advanced cleanroom facilities for pharmaceutical, industrial production, and scientific research with precise contamination control.",
      features: [
        "Pharmaceutical cleanrooms (FDA validation & CGMP compliant)",
        "Modular cleanroom optimization for sterile manufacturing",
        "ISO5 class 100 filling rooms and controlled environments",
        "FRP modular cleanroom walls for chemical resistance",
        "Complete turnkey cleanroom solutions (design to certification)",
        "HVAC, electrical, and specialized flooring systems",
        "Precise particle control (ISO 1 to ISO 9 classifications)",
        "Professional cleanroom certification and validation"
      ]
    }
  ];

  const supplies = [
    {
      title: "Pressure Systems & Vessels",
      icon: Gauge,
      gradient: "from-red-600 to-orange-600",
      products: [
        "FRP/MS/MSRL Pressure Vessels (all specifications)",
        "RO Pressure Vessels and comprehensive accessories",
        "Multiport Valves for water treatment applications",
        "Precision Chemical Dosing Pumps",
        "High-pressure system components",
        "Custom pressure vessel fabrication",
        "Pressure system maintenance and repair"
      ]
    },
    {
      title: "Membranes & Filtration Systems",
      icon: Filter,
      gradient: "from-blue-600 to-indigo-600",
      products: [
        "Premium RO/UF/NF Membranes (Filmtech, Hydranautics, Suez)",
        "Advanced MBR Membranes for wastewater treatment",
        "MGF Filter Media - Sand, Activated Carbon",
        "Anthracite, Pebbles, Silex (various sizes)",
        "HEPA and ULPA filters for cleanroom applications",
        "Membrane cleaning and maintenance chemicals",
        "Custom filtration system design"
      ]
    },
    {
      title: "Water Treatment Chemicals",
      icon: Beaker,
      gradient: "from-green-600 to-teal-600",
      products: [
        "Specialized cooling tower chemicals",
        "ETP & STP treatment chemicals",
        "Hydrated Lime and Polyelectrolyte (Anionic & Cationic)",
        "Sodium hypochlorite and Bio-Culture solutions",
        "Ferric & Non-Ferric Alum",
        "RO Anti-scalant and pH Booster chemicals",
        "Microbiological cleaning liquids"
      ]
    },
    {
      title: "Resins & System Components",
      icon: Settings,
      gradient: "from-purple-600 to-violet-600",
      products: [
        "DM Plant Resins (Ion Exchange, Thermax, Polymax)",
        "Softener Resins (Ion Exchange, Thermax, Polymax)",
        "All types of valves for water applications",
        "Industrial-grade system components",
        "Resin regeneration chemicals",
        "Custom resin bed design and installation"
      ]
    }
  ];

  return (
    <>
      <Navbar />
      <div className="bg-gray-50 min-h-screen">
        <HeroSection />

        {/* Services Section */}
        <section className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-6 py-3 rounded-full font-semibold mb-6">
              <Target className="w-5 h-5" />
              Our Core Services
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Industrial Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From fabrication to cleanroom technology, we deliver excellence across all industrial sectors
              with 15+ years of proven expertise and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, idx) => (
              <ServiceCard key={service.title} service={service} index={idx} />
            ))}
          </div>
        </section>

        <KeyStats />

        {/* Supplies Section */}
        <section className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-6 py-3 rounded-full font-semibold mb-6">
              <CheckSquare className="w-5 h-5" />
              Premium Supplies
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Quality Components & Chemicals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Premium quality supplies and components sourced from leading manufacturers
              to ensure optimal performance and longevity of your systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {supplies.map((category) => (
              <SupplyCategory key={category.title} category={category} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-900 to-indigo-900 py-20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Contact our expert team today for professional consultation and customized solutions
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Get Quote Now
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-900 transition-colors flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Visit Website
              </button>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}