"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroModern() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 sm:pt-20 overflow-x-hidden bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-10 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Image Column - Top on Mobile, Right on Desktop */}
          <motion.div
            className="relative w-full max-w-[500px] mx-auto order-1 lg:order-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative z-10">
              {/* Background Blob */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100 rounded-full blur-3xl opacity-50 transform scale-150"></div>
              
              {/* Floating Hero Image */}
              <motion.div
                className="relative z-20"
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/images/img.png"
                  alt="NTK Services - Digital Marketing"
                  width={500}
                  height={500}
                  className="object-contain drop-shadow-xl w-full h-auto"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content Column - Bottom on Mobile, Left on Desktop */}
          <motion.div
            className="space-y-6 sm:space-y-8 order-2 lg:order-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-700 to-blue-500 text-white px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <span>NTK SERVICES</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-gray-900 uppercase tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              K SERVICES LUÔN CỐ GẮNG NỖ LỰC{" "}
              <span className="gradient-text">TẬN TÂM</span> VỚI QUÝ SHOP
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Chuyên cung cấp giải pháp quảng cáo và tiếp thị số hàng đầu. 
              Tối ưu hóa chiến dịch, tăng doanh số với đội ngũ chuyên nghiệp.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.button
                className="gradient-bg text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-lg hover:from-blue-600 hover:to-blue-400 transition-all w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                Gói thành viên
              </motion.button>
              <motion.button
                className="border-2 border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-md transition-all w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                Liên hệ
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Bar - Bottom of Hero */}
        <motion.div
          className="mt-8 sm:mt-12 lg:mt-16 bg-gray-900 text-white py-6 sm:py-8 rounded-2xl sm:rounded-3xl shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center">
              {[
                { number: "200+", label: "Khách hàng" },
                { number: "5000+", label: "Dự án" },
                { number: "8+", label: "Năm kinh nghiệm" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="space-y-2"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                >
                  <div className="text-3xl sm:text-4xl md:text-5xl font-black">{stat.number}</div>
                  <div className="text-sm sm:text-base lg:text-lg text-gray-300 uppercase tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
