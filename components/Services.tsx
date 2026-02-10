"use client";

import { Facebook, Video, Package, TrendingUp } from "lucide-react";

const services = [
  {
    icon: Facebook,
    title: "Quảng cáo Facebook",
    description: "Tối ưu hóa chiến dịch, tăng doanh số",
    iconColor: "text-pink-500",
  },
  {
    icon: Video,
    title: "Cho thuê Page Livestream",
    description: "Page khỏe, tương tác cao, bao kháng",
    iconColor: "text-purple-500",
  },
  {
    icon: Package,
    title: "Cung cấp Nguyên liệu",
    description: "Fanpage tích xanh, Via, Clone chất lượng",
    iconColor: "text-pink-500",
  },
  {
    icon: TrendingUp,
    title: "Dịch vụ Seeding",
    description: "Tăng like, comment, share, mắt xem livestream",
    iconColor: "text-purple-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            DỊCH VỤ CỦA CHÚNG TÔI
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center">
                    <Icon className={service.iconColor} size={32} />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h4>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
