"use client";

import { useState } from "react";
import { 
  Wrench, Wind, Droplet, Shield, Sparkles, DoorOpen,
  ArrowRight, CheckCircle, Star, Award, Clock, Users, 
  Phone, Mail, MapPin, Factory, Flame, Zap, Settings,
  Beaker, FlaskConical, Building2, Gauge
} from "lucide-react";
import React from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ServiceCard Component
type ServiceCardProps = {
  title: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  description: string;
  items: string[];
  gradient: string;
  isExpanded: boolean;
  onToggle: () => void;
};

function ServiceCard({ title, icon: Icon, description, items, gradient, isExpanded, onToggle }: ServiceCardProps) {
  return (
    <div 
      className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200 ${
        isExpanded ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
      
      <div className="relative p-8">
        <div className="flex items-start justify-between mb-6">
          <div className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
            <Icon className="w-8 h-8 text-white" />
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
            ))}
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-800 transition-colors">
          {title}
        </h3>
        
        <p className="text-gray-600 leading-relaxed mb-6">{description}</p>
        
        <div className={`space-y-3 transition-all duration-300 ${isExpanded ? 'block' : 'max-h-32 overflow-hidden'}`}>
          {items.slice(0, isExpanded ? items.length : 3).map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>
        
        {items.length > 3 && (
          <button
            onClick={onToggle}
            className="mt-4 flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors group/btn"
          >
            {isExpanded ? 'Show Less' : `View All ${items.length} Services`}
            <ArrowRight className={`w-4 h-4 transition-transform group-hover/btn:translate-x-1 ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        )}
        
        <div className="mt-6 pt-6 border-t border-gray-100">
          <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const [expandedCards, setExpandedCards] = useState(new Set());
  const [activeFilter, setActiveFilter] = useState('all');

  const services = [
    {
      id: 'fabrication',
      title: "Fabrication & Maintenance",
      icon: Wrench,
      gradient: "from-blue-600 to-cyan-600",
      category: "fabrication",
      description: "Specialized in design, fabrication, and erection of steel & metal works for all industrial requirements.",
      items: [
        "Structural Steel Fabrication & Erection",
        "Cleanroom Fire Rated Steel Doors (ANSI A115)",
        "Fabrication & Erection of Ducts",
        "Fabrication & Erection of Pipelines",
        "Storage tanks, platforms, trolley, grills fabrication",
        "Plant & Equipment Fabrication, Erection & Maintenance",
        "Steel Vessels Fabrication",
        "Die Repair & Maintenance",
      ],
    },
    {
      id: 'mep',
      title: "MEP Turnkey Projects",
      icon: Factory,
      gradient: "from-purple-600 to-pink-600",
      category: "mep",
      description: "Complete MEP solutions for Pharmaceutical, Hospital, Electronic and Automobile industries.",
      items: [
        "Pharma, Hospitals, Electronic and Automobile Industries",
        "Clean rooms with modular Laboratory setup",
        "Modular Operation Theatre and equipment's",
        "Clean room Accessories, Doors, Furniture's & Equipment's",
        "Pass box, Laminar Air flow, Bio Safety Cabinets",
        "Dispensing Booth, Air showers, Modules",
        "AHU's, Garment Cabinet, Modular Clean Room Panels",
        "Instrument Table & Cabinet's",
      ],
    },
    {
      id: 'hvac',
      title: "HVAC Solutions",
      icon: Wind,
      gradient: "from-green-600 to-emerald-600",
      category: "hvac",
      description: "Comprehensive heating, ventilation, and air conditioning systems with advanced controls.",
      items: [
        "Supply, Installation, Testing, Commissioning & Maintenance",
        "HVAC project validation and Temperature Mapping",
        "Designing clean room classification and duct flow",
        "Dust Collectors & Scrubbers installation",
        "Water-cooled coils, DX coils, AHUs, Chillers maintenance",
        "Air Filters (Pre, Fine, HEPA, ULPA, Bag filters)",
        "Cooling tower spares & chemicals",
        "Fins cleaning and coil descaling services",
      ],
    },
    {
      id: 'water-treatment',
      title: "Water Treatment Solutions",
      icon: Droplet,
      gradient: "from-cyan-600 to-blue-600",
      category: "water-treatment",
      description: "Complete water treatment systems for industrial and commercial applications.",
      items: [
        "Raw water Pretreatment Systems",
        "Brackish Water RO Systems",
        "Sea Water RO systems",
        "Water Softening Plants",
        "Effluent Treatment Plant (ETP)",
        "Sewage Treatment Plant (STP)",
        "De-mineralization Plants",
        "RO Treatment Chemicals & Membranes",
        "Boiler water chemicals",
        "Installation, Maintenance & Troubleshooting",
      ],
    },
    {
      id: 'fire-safety',
      title: "Fire & Safety Solutions",
      icon: Shield,
      gradient: "from-red-600 to-orange-600",
      category: "fire-safety",
      description: "Comprehensive fire protection and industrial safety solutions for all sectors.",
      items: [
        "OHS Hazard Identification",
        "Risk Assessment & Control",
        "On-Site Emergency Plan development",
        "Fire hydrant systems - testing, inspection, maintenance",
        "Industrial Fire protection systems supply",
        "PPE (Personal Protective Equipment) supply",
        "All types of Fire extinguishers HP test and refilling",
        "Fire safety consultancy services",
      ],
    },
    {
      id: 'cleanroom',
      title: "Clean Room Solutions",
      icon: Sparkles,
      gradient: "from-indigo-600 to-purple-600",
      category: "cleanroom",
      description: "Complete cleanroom solutions for pharmaceutical, scientific research and specialized manufacturing.",
      items: [
        "Pharmaceutical cleanrooms (FDA validation & CGMP)",
        "Modular cleanroom design & manufacturing",
        "ISO 1 to ISO 9 classification cleanrooms",
        "Sterile manufacturing environment setup",
        "FRP modular cleanroom walls (chemical resistant)",
        "Filling rooms (ISO5 class 100)",
        "Turnkey Complete Cleanroom projects",
        "Certification of modular cleanrooms",
        "HVAC, electrical, and flooring integration",
      ],
    },
    {
      id: 'fire-doors',
      title: "Fire Rated Steel Doors",
      icon: DoorOpen,
      gradient: "from-slate-600 to-gray-600",
      category: "fire-safety",
      description: "Quality fire rated steel doors manufactured according to ANSI A115 standards.",
      items: [
        "ANSI A115 compliant fire rated doors",
        "Core filling with advanced materials",
        "Honeycomb core construction",
        "Steel Stiffener reinforcement",
        "Polyurethane Foam insulation",
        "Custom sizing and configurations",
        "Professional installation services",
        "Quality assurance and testing",
      ],
    },
    {
      id: 'ro-systems',
      title: "RO Water Systems",
      icon: Gauge,
      gradient: "from-teal-600 to-cyan-600",
      category: "water-treatment",
      description: "Advanced Reverse Osmosis systems with complete chemical treatment solutions.",
      items: [
        "RO Anti-scalant (Food Grade NTC certified)",
        "High Silica Anti-scalant for high silica content",
        "pH Booster (liquid & powder form)",
        "Membrane Cleaner LPH / HPH",
        "Microbiological Cleaning Liquid",
        "RO Membranes 80*40 / 40*40 (Filmtech, Hydranautics, Suez)",
        "FRP/MS/MSRL Pressure Vessels",
        "Complete system installation & maintenance",
      ],
    },
    {
      id: 'chemicals-supplies',
      title: "Water Treatment Chemicals & Supplies",
      icon: FlaskConical,
      gradient: "from-amber-600 to-yellow-600",
      category: "water-treatment",
      description: "Comprehensive range of water treatment chemicals and equipment supplies.",
      items: [
        "Multiport Valves & RO system accessories",
        "MBR Membranes & UF/NF Membranes",
        "Cooling tower chemicals & ETP/STP Chemicals",
        "Hydrated Lime & Polyelectrolyte (Anionic & Cationic)",
        "Sodium hypochlorite & Bio-Culture",
        "Ferric & Non-Ferric Alum",
        "DM Plant Resins (Ion Exchange, Thermax, Polymax)",
        "MGF Filter Media (Sand, Carbon, Anthracite, Pebbles)",
        "Chemical Dosing pumps & Water application valves",
      ],
    },
  ];

  const categories = [
    { id: 'all', label: 'All Services', count: services.length },
    { id: 'fabrication', label: 'Fabrication', count: services.filter(s => s.category === 'fabrication').length },
    { id: 'mep', label: 'MEP Projects', count: services.filter(s => s.category === 'mep').length },
    { id: 'hvac', label: 'HVAC', count: services.filter(s => s.category === 'hvac').length },
    { id: 'water-treatment', label: 'Water Treatment', count: services.filter(s => s.category === 'water-treatment').length },
    { id: 'fire-safety', label: 'Fire & Safety', count: services.filter(s => s.category === 'fire-safety').length },
    { id: 'cleanroom', label: 'Clean Room', count: services.filter(s => s.category === 'cleanroom').length },
  ];

  const filteredServices = activeFilter === 'all' 
    ? services 
    : services.filter(service => service.category === activeFilter);

  const toggleExpanded = (serviceId: string) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(serviceId)) {
      newExpanded.delete(serviceId);
    } else {
      newExpanded.add(serviceId);
    }
    setExpandedCards(newExpanded);
};

return (
  <>
  <Navbar />
    <main className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(120,119,198,0.4), transparent 70%)'
        }}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full text-blue-300 text-sm font-medium mb-6">
            <Award className="w-4 h-4 mr-2" />
            Comprehensive Industrial Solutions
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Our <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Services</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
            From steel fabrication to advanced cleanroom solutions, we deliver comprehensive 
            industrial services with top quality and reliability.
          </p>
         </div> 
        <>
          
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <Clock className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
              <div className="text-2xl font-bold mb-1">24/7</div>
              <div className="text-gray-300 text-sm">Support Available</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <Users className="w-8 h-8 text-green-400 mx-auto mb-3" />
              <div className="text-2xl font-bold mb-1">500+</div>
              <div className="text-gray-300 text-sm">Projects Completed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <Award className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
              <div className="text-2xl font-bold mb-1">15+</div>
              <div className="text-gray-300 text-sm">Years Experience</div>
            </div>
          </div>
        </>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category.label}
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  activeFilter === category.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
  
          {/* Services Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                {...service}
                isExpanded={expandedCards.has(service.id)}
                onToggle={() => toggleExpanded(service.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Get in touch with our experts to discuss your requirements and receive a customized solution.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Request Quote
            </button>
            <button className="px-8 py-4 border-2 border-white/30 hover:border-white/60 backdrop-blur-sm rounded-full font-semibold transition-all duration-300 hover:bg-white/10">
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>
    <Footer />
  </main>
  </>
);
}