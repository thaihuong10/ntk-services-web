"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#020420] text-white py-8 sm:py-12 overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Company Info */}
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">NTK SERVICES</h3>
            <p className="text-white mb-3 sm:mb-4">
              Marketing and Advertising
            </p>
            <p className="text-slate-300 text-sm">
              Chuyên cung cấp giải pháp quảng cáo và tiếp thị số hàng đầu
            </p>
          </div>

          {/* Contact */}
          <div className="text-center md:text-left">
            <h4 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Liên hệ</h4>
            <div className="space-y-2 sm:space-y-3">
              <a
                href="tel:0907485555"
                className="flex items-center justify-center md:justify-start gap-3 text-slate-300 hover:text-blue-500 transition-colors"
              >
                <Phone size={20} className="text-blue-500 flex-shrink-0" />
                <span className="text-sm sm:text-base">Hotline & Zalo: 0907 48 5555 - 033 502 2272</span>
              </a>
              <a
                href="https://zalo.me/0907485555"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-3 text-slate-300 hover:text-blue-500 transition-colors"
              >
                <MessageCircle size={20} className="text-blue-500 flex-shrink-0" />
                <span className="text-sm sm:text-base">Zalo: 0907 48 5555</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 sm:pt-8 text-center text-slate-300 text-xs sm:text-sm">
          <p>&copy; {new Date().getFullYear()} NTK SERVICES. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
}
