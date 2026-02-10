"use client";

import Image from "next/image";
import { Facebook, Video, Package, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Facebook,
    title: "Quảng cáo Facebook",
    description: "Tối ưu hóa chiến dịch, tăng doanh số với chiến lược quảng cáo hiệu quả",
    iconColor: "text-blue-500",
    bgColor: "bg-blue-500/20",
  },
  {
    icon: Video,
    title: "Cho thuê Page Livestream",
    description: "Page khỏe, tương tác cao, bao kháng. Hỗ trợ livestream chuyên nghiệp",
    iconColor: "text-blue-500",
    bgColor: "bg-blue-500/20",
  },
  {
    icon: Package,
    title: "Cung cấp Nguyên liệu",
    description: "Fanpage tích xanh, Via, Clone chất lượng cao. Đảm bảo uy tín",
    iconColor: "text-blue-500",
    bgColor: "bg-blue-500/20",
  },
  {
    icon: TrendingUp,
    title: "Dịch vụ Seeding",
    description: "Tăng like, comment, share, mắt xem livestream. Tăng tương tác tự nhiên",
    iconColor: "text-blue-500",
    bgColor: "bg-blue-500/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function ServicesGrid() {
  return (
    <section id="services" className="py-12 sm:py-16 lg:py-24 bg-secondary relative overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Image - Top on Mobile, Left on Desktop */}
          <motion.div
            className="relative w-full max-w-2xl mx-auto order-1 lg:order-1 flex flex-col justify-center h-full"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative z-10 w-full flex justify-center">
              <Image
                src="/images/img2.jpg"
                alt="NTK Services - Digital Marketing Interface"
                width={800}
                height={900}
                className="rounded-2xl sm:rounded-3xl shadow-2xl drop-shadow-2xl border border-white/10 w-full h-auto object-cover"
                style={{
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(37, 99, 235, 0.3)",
                }}
              />
            </div>
          </motion.div>

          {/* Services Grid - Bottom on Mobile, Right on Desktop */}
          <motion.div
            className="order-2 lg:order-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="mb-6 sm:mb-8 text-center lg:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3 sm:mb-4 uppercase tracking-tight">
                TẠI SAO CHỌN{" "}
                <span className="gradient-text">CHÚNG TÔI</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Đội ngũ chuyên nghiệp với nhiều năm kinh nghiệm trong lĩnh vực 
                quảng cáo và tiếp thị số. Cam kết mang lại kết quả tốt nhất cho khách hàng.
              </p>
            </motion.div>

            {/* 2x2 Grid - Single column on mobile, 2 columns on tablet+ */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={index}
                    className="bg-slate-900 rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-xl border border-slate-700/50 backdrop-blur-sm"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 ${service.bgColor} rounded-xl flex items-center justify-center mb-3 sm:mb-4`}>
                      <Icon className={service.iconColor} size={24} />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
