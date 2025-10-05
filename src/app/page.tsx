import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer"; 
import AboutPage from "./About/page";
import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <main className="pt-16">
        {/* Main content goes here */}
      </main>
     
      <footer className="bg-gray-800 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} ICONIC INDUS TECH SOLUTIONS All rights reserved.</p>
        </div>
      </footer>
      <Footer />
    </div>
  );
}