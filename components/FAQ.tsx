"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Dịch vụ quảng cáo Facebook có hiệu quả không?",
    answer: "Chúng tôi cam kết tối ưu hóa chiến dịch quảng cáo Facebook để đạt hiệu quả cao nhất. Với đội ngũ chuyên nghiệp và công nghệ tiên tiến, chúng tôi sẽ giúp bạn tăng doanh số và mở rộng thị trường.",
  },
  {
    question: "Chi phí cho thuê Page Livestream là bao nhiêu?",
    answer: "Chi phí cho thuê Page Livestream phụ thuộc vào gói dịch vụ bạn chọn. Chúng tôi có nhiều gói phù hợp với nhu cầu và ngân sách khác nhau. Liên hệ ngay để được tư vấn chi tiết.",
  },
  {
    question: "Thời gian cung cấp Fanpage tích xanh là bao lâu?",
    answer: "Thời gian cung cấp Fanpage tích xanh thường từ 7-14 ngày làm việc, tùy thuộc vào yêu cầu cụ thể của bạn. Chúng tôi đảm bảo chất lượng và uy tín trong từng sản phẩm.",
  },
  {
    question: "Dịch vụ Seeding có an toàn không?",
    answer: "Dịch vụ Seeding của chúng tôi hoàn toàn an toàn và tuân thủ các quy định của Facebook. Chúng tôi sử dụng phương pháp tự nhiên để tăng tương tác, đảm bảo không ảnh hưởng đến tài khoản của bạn.",
  },
  {
    question: "Có hỗ trợ khách hàng 24/7 không?",
    answer: "Có, chúng tôi có đội ngũ hỗ trợ khách hàng 24/7 sẵn sàng giải đáp mọi thắc mắc và hỗ trợ bạn bất cứ lúc nào. Liên hệ qua Hotline: 0907 48 5555 hoặc Zalo để được hỗ trợ ngay.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50 relative overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-3 sm:mb-4 uppercase tracking-tight">
              Câu hỏi{" "}
              <span className="gradient-text">thường gặp</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 px-4">
              Tìm câu trả lời cho những thắc mắc phổ biến về dịch vụ của chúng tôi
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl"
              >
                <button
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-800 transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="text-white font-bold text-base sm:text-lg pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`text-white flex-shrink-0 transition-transform ${
                      openIndex === index ? "transform rotate-180" : ""
                    }`}
                    size={24}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-5">
                    <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
