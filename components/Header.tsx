"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ContactForm from "@/components/ContactForm";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-gray-100 overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo - Left */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <Image
              src="/images/Avatar-01.png"
              alt="NTK SERVICES"
              width={40}
              height={40}
              className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
            />
            <span className="text-lg sm:text-xl md:text-2xl font-bold text-blue-900 uppercase">
              NTK SERVICES
            </span>
          </Link>

          {/* Navigation - Center (Desktop Only) */}
          <nav className="hidden lg:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
            <Link
              href="#home"
              className="text-gray-700 hover:text-gray-900 transition-colors font-semibold text-sm uppercase tracking-wide"
            >
              Trang chủ
            </Link>
            <Link
              href="#services"
              className="text-gray-700 hover:text-gray-900 transition-colors font-semibold text-sm uppercase tracking-wide"
            >
              Dịch vụ
            </Link>
            <Link
              href="#pricing"
              className="text-gray-700 hover:text-gray-900 transition-colors font-semibold text-sm uppercase tracking-wide"
            >
              Bảng giá
            </Link>
            <Link
              href="#contact"
              className="text-gray-700 hover:text-gray-900 transition-colors font-semibold text-sm uppercase tracking-wide"
            >
              Liên hệ
            </Link>
          </nav>

          {/* CTA Button - Right (Desktop Only) */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowContactForm(true)}
              className="hidden lg:flex items-center bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-600 hover:to-blue-400 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-xl"
            >
              Đăng ký tư vấn
            </button>
            
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-gray-700 hover:text-gray-900 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <nav className="lg:hidden pb-4 border-t border-gray-100 mt-2 pt-4 animate-in slide-in-from-top-2">
            <div className="flex flex-col space-y-4">
              <Link
                href="#home"
                className="text-gray-700 hover:text-gray-900 transition-colors font-semibold py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Trang chủ
              </Link>
              <Link
                href="#services"
                className="text-gray-700 hover:text-gray-900 transition-colors font-semibold py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Dịch vụ
              </Link>
              <Link
                href="#pricing"
                className="text-gray-700 hover:text-gray-900 transition-colors font-semibold py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Bảng giá
              </Link>
              <Link
                href="#contact"
                className="text-gray-700 hover:text-gray-900 transition-colors font-semibold py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Liên hệ
              </Link>
              <button
                type="button"
                onClick={() => { setIsMenuOpen(false); setShowContactForm(true); }}
                className="flex items-center justify-center bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-600 hover:to-blue-400 text-white px-6 py-3 rounded-full font-bold transition-all w-full shadow-lg mt-2"
              >
                Đăng ký tư vấn
              </button>
            </div>
          </nav>
        )}

        {showContactForm && (
          <ContactForm onClose={() => setShowContactForm(false)} />
        )}
      </div>
    </header>
  );
}
