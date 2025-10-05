"use client";
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone, 
  Twitter, 
  Shield,
  Award,
  Clock,
  ArrowRight,
  Send
} from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setIsSubscribed(true);
    setEmail("");
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  const services = [
    "AI & Machine Learning",
    "IoT Solutions", 
    "Data Analytics",
    "Cloud Computing",
    "Cybersecurity",
    "Digital Transformation"
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" }
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
    { name: "Sitemap", href: "/sitemap" }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0 bg-[url(data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E)] bg-repeat"
        />
        </div>
    
        {/* Overlay */}

      {/* Top Section */}
      <div className="relative border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <img
                    src="/logos/logo.png"
                    alt="Iconic Indus Tech Logo"
                    className="w-12 h-12 object-contain transition-transform"
                    style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.10))' }}
                  />
                  <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-md"></div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    ICONIC INDUS
                  </h2>
                  <span className="text-sm text-blue-400 font-medium tracking-wide">
                    TECH SOLUTIONS
                  </span>
                </div>
              </div>
              
              <p className="text-gray-400 leading-relaxed mb-6">
                Leading technology innovation with AI-driven solutions, IoT integration, 
                and advanced analytics. Transforming industries through cutting-edge technology.
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <Award className="w-4 h-4 text-yellow-400" />
                  <span>ISO 9001 Certified</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <img
                    src="/logos/logo.png"
                    alt="Enterprise Security Logo"
                    className="w-5 h-5 object-contain"
                  />
                  <span>Enterprise Security</span>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex space-x-4">
                {[
                  { icon: Facebook, href: "#", color: "hover:text-blue-500" },
                  { icon: Twitter, href: "#", color: "hover:text-sky-400" },
                  { icon: Instagram, href: "#", color: "hover:text-pink-500" },
                  { icon: Linkedin, href: "#", color: "hover:text-blue-600" }
                ].map(({ icon: Icon, href, color }) => (
                  <a
                    key={href}
                    href={href}
                    className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 ${color} hover:bg-gray-700 transition-all duration-300 hover:scale-110`}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6 relative">
                Our Services
                <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-blue-500"></div>
              </h3>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <a 
                      href="/services" 
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200 flex items-center group"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-200" />
                      <span className="group-hover:translate-x-2 transition-transform duration-200">{service}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6 relative">
                Quick Links
                <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-blue-500"></div>
              </h3>
              <ul className="space-y-3">
                {quickLinks.map(({ name, href }) => (
                  <li key={name}>
                    <a 
                      href={href} 
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200 flex items-center group"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-200" />
                      <span className="group-hover:translate-x-2 transition-transform duration-200">{name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6 relative">
                Get In Touch
                <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-blue-500"></div>
              </h3>
              
              {/* Contact Info */}
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 group">
                  <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600/30 transition-colors">
                    <MapPin className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-sm">
                    <div className="text-white font-medium">Regd. Office</div>
                    <div className="text-gray-400"># 50, RK Township 1st main 3rd cross, Bommasandra Bangalore-560099  </div>
                  </div>
                  <div className="text-sm">
                    <div className="text-white font-medium">Production Office: </div>
                    <div className="text-gray-400">Plot No. B11-B, SIDCO Industrial Estate, Phase-1, Hosur-635126 </div>
                  </div>
                </li>
                <li className="flex items-start gap-3 group">
                  <div className="w-10 h-10 bg-green-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-600/30 transition-colors">
                    <Phone className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="text-sm">
                    <div className="text-white font-medium">24/7 Support</div>
                    <div className="text-gray-400"> 9789756826 / 8056554761 </div>
                  </div>
                </li>
                <li className="flex items-start gap-3 group">
                  <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-purple-600/30 transition-colors">
                    <Mail className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-sm">
                    <div className="text-white font-medium">Email Us</div>
                    <div className="text-gray-400"> iconictechsolns@gmail.com </div>
                  </div>
                </li>
              </ul>

              {/* Newsletter Signup */}
              <div className="bg-gray-800/50 rounded-xl p-4 backdrop-blur-sm border border-gray-700">
                <h4 className="text-white font-medium mb-3">Stay Updated</h4>
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubscribed}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-green-600 text-white py-2.5 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    {isSubscribed ? (
                      <>
                        <span>Subscribed!</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Subscribe</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            
            {/* Copyright */}
            <div className="flex items-center space-x-6">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} ICONIC INDUS TECH SOLUTIONS. All rights reserved.
              </p>
              <div className="hidden lg:flex items-center space-x-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Last updated: {new Date().toLocaleDateString()}</span>
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center space-x-6">
              {legalLinks.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}