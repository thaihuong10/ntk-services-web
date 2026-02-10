"use client";

import Image from "next/image";
import { Star } from "lucide-react";

type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Nguyễn Văn A",
    role: "Chủ shop thời trang",
    avatar: "/images/profile.jpg",
    content: "NTK Services hỗ trợ chạy quảng cáo rất chuyên nghiệp. Doanh số shop tăng rõ rệt sau 2 tháng.",
    rating: 5,
  },
  {
    name: "Trần Thị B",
    role: "CEO Startup",
    avatar: "/images/profile.jpg",
    content: "Page Livestream thuê từ NTK chất lượng cao, tương tác tốt. Rất đáng tin cậy.",
    rating: 5,
  },
  {
    name: "Lê Văn C",
    role: "Marketing Manager",
    avatar: "/images/profile.jpg",
    content: "Dịch vụ seeding và tăng tương tác hiệu quả. Team nhiệt tình, phản hồi nhanh.",
    rating: 5,
  },
];

export default function Feedback() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 uppercase tracking-tight">
            Khách hàng nói gì về chúng tôi
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Phản hồi thực tế từ đối tác và khách hàng đã sử dụng dịch vụ của NTK Services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow p-6 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="text-blue-500 fill-blue-500 shrink-0"
                    size={20}
                    aria-hidden
                  />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed flex-1 mb-6">
                &ldquo;{item.content}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="rounded-full object-cover w-14 h-14 border-2 border-blue-100"
                />
                <div>
                  <div className="font-bold text-gray-900">{item.name}</div>
                  <div className="text-sm text-blue-600">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
