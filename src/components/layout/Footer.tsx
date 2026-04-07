"use client";

import Link from "next/link";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Coffee, 
  Send, 
  Globe, 
  Camera, 
  MessageCircle 
} from "lucide-react";
import Container from "./Container"; 

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-10 text-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. Brand Section */}
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="p-2 bg-yellow-500 rounded-lg group-hover:rotate-12 transition-transform">
                <Coffee size={24} className="text-black" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">
                KHAN <span className="text-yellow-500">BABA</span>
              </span>
            </Link>
            <p className="text-gray-500 leading-relaxed text-sm">
              Crafting the perfect brew since 2024. We bring the world's finest beans to your cup with an experience that transcends taste.
            </p>
            {/* Social Icons Fixed with Generic Lucide Icons */}
            <div className="flex gap-4">
              <SocialIcon icon={<MessageCircle size={18} />} href="#" label="Facebook" />
              <SocialIcon icon={<Camera size={18} />} href="#" label="Instagram" />
              <SocialIcon icon={<Globe size={18} />} href="#" label="Twitter" />
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-widest text-yellow-500">Navigation</h3>
            <ul className="space-y-4">
              <FooterLink href="/exceptional-taste" label="Our Menu" />
              <FooterLink href="/satisfactory" label="Experience" />
              <FooterLink href="/association" label="Partners" />
              <FooterLink href="/reviews" label="Wall of Fame" />
            </ul>
          </div>

          {/* 3. Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-widest text-yellow-500">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500 text-sm">
                <MapPin size={18} className="text-yellow-500 shrink-0" />
                <span>123 Coffee Blvd, Blue Area, Islamabad, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Phone size={18} className="text-yellow-500 shrink-0" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Mail size={18} className="text-yellow-500 shrink-0" />
                <span>hello@khanbaba.com</span>
              </li>
            </ul>
          </div>

          {/* 4. Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-widest text-yellow-500">Newsletter</h3>
            <p className="text-gray-500 text-sm font-medium">Join the tribe for exclusive deals and brewing tips.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-yellow-500 outline-none transition-all pr-12"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-yellow-500 hover:text-white transition-colors">
                  <Send size={18} />
                </button>
              </div>
              <button className="bg-white text-black font-black py-3 rounded-xl hover:bg-yellow-500 transition-colors text-sm uppercase tracking-widest">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-600">
          <p>© {currentYear} KHAN BABA COFFEE CAFE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/admin/login" className="text-yellow-500/50 hover:text-yellow-500 transition-colors">Admin Access</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

// --- Internal Helper Components with Proper TypeScript Types ---

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link href={href} className="text-gray-500 hover:text-yellow-500 text-sm transition-all flex items-center group">
        <span className="w-0 group-hover:w-2 h-px bg-yellow-500 mr-0 group-hover:mr-2 transition-all"></span>
        {label}
      </Link>
    </li>
  );
}

function SocialIcon({ icon, href, label }: { icon: React.ReactNode; href: string; label: string }) {
  return (
    <a 
      href={href} 
      aria-label={label}
      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-black hover:-translate-y-1 transition-all duration-300"
    >
      {icon}
    </a>
  );
}