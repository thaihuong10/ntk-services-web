"use client";

import Image from "next/image";
import { Check, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-brand-blue">
              K SERVICES LUÔN CỐ GẮNG NỖ LỰC TẬN TÂM VỚI QUÝ SHOP
            </h1>
            
            {/* Service List with Checkmarks */}
            <div className="space-y-4 mt-8">
              <div className="flex items-start gap-3">
                <Check className="text-brand-gradient-start flex-shrink-0 mt-1" size={24} />
                <p className="text-lg text-gray-700">
                  Chạy quảng cáo tối ưu ngân sách chỉ từ 2 triệu
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="text-brand-gradient-start flex-shrink-0 mt-1" size={24} />
                <p className="text-lg text-gray-700">
                  Cho thuê page Livestream tương tác tốt
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="text-brand-gradient-start flex-shrink-0 mt-1" size={24} />
                <p className="text-lg text-gray-700">
                  Cung cấp Fanpage thường, Page tích xanh, Page ADS Livestream
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="text-brand-gradient-start flex-shrink-0 mt-1" size={24} />
                <p className="text-lg text-gray-700">
                  Dịch vụ Facebook: Tăng like bài viết, tăng theo dõi
                </p>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button className="gradient-bg hover:opacity-90 text-white px-8 py-4 rounded-full font-semibold text-lg transition-opacity shadow-lg">
                Liên hệ ngay
              </button>
              <a
                href="tel:0907485555"
                className="flex items-center justify-center gap-2 border-2 border-gray-300 hover:border-brand-dark text-gray-700 hover:text-brand-dark px-8 py-4 rounded-full font-semibold text-lg transition-colors"
              >
                <Phone size={20} />
                Hotline: 0907 48 5555
              </a>
            </div>
          </div>

          {/* Right Side - Large Illustration/Image */}
          <div className="relative">
            <div className="relative z-10">
              <Image
                src="https://placehold.co/600x600"
                alt="NTK Services - Marketing and Advertising"
                width={600}
                height={600}
                className="rounded-lg shadow-2xl w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
