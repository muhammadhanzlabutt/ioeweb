import Link from "next/link";
import { MapPin, Phone, Mail, Landmark, Globe, Camera, Briefcase } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* School Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Landmark className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-white tracking-widest leading-none">IOE</span>
            </div>
            <p className="text-blue-100/80 leading-relaxed max-w-xs">
              Institute of Education (IOE) is dedicated to nurturing excellence in education and character building in Bhimber, AJK.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-primary transition-colors text-white/50 hover:text-white">
                <Globe size={24} />
              </Link>
              <Link href="#" className="hover:text-primary transition-colors text-white/50 hover:text-white">
                <Camera size={24} />
              </Link>
              <Link href="#" className="hover:text-primary transition-colors text-white/50 hover:text-white">
                <Briefcase size={24} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-blue-100/80 hover:text-white transition-colors">Our History</Link></li>
              <li><Link href="/admissions" className="text-blue-100/80 hover:text-white transition-colors">Admission Process</Link></li>
              <li><Link href="/academics" className="text-blue-100/80 hover:text-white transition-colors">Curriculum</Link></li>
              <li><Link href="/contact" className="text-blue-100/80 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Academics */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-6">Academics</h3>
            <ul className="space-y-3">
              <li><Link href="/academics" className="text-blue-100/80 hover:text-white transition-colors">Primary School</Link></li>
              <li><Link href="/academics" className="text-blue-100/80 hover:text-white transition-colors">Secondary School</Link></li>
              <li><Link href="/academics" className="text-blue-100/80 hover:text-white transition-colors">Higher Secondary</Link></li>
              <li><Link href="/academics" className="text-blue-100/80 hover:text-white transition-colors">School Calendar</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-6 w-6 text-primary shrink-0" />
                <span className="text-blue-100/80">Mirpur Chowk, Bhimber, Azad Jammu & Kashmir (AJK)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-6 w-6 text-primary shrink-0" />
                <span className="text-blue-100/80">+92 5828 123456</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-6 w-6 text-primary shrink-0" />
                <span className="text-blue-100/80">info@ioe.edu.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-100/10 pt-8 mt-12 text-center text-blue-100/40 text-sm">
          <p>© {new Date().getFullYear()} Institute of Education (IOE). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
