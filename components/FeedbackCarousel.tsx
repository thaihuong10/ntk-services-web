"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const FEEDBACK_IMAGES = [
  "/images/feedback/fb-zalo-1.jpg",
  "/images/feedback/fb-zalo-2.jpg",
  "/images/feedback/fb-zalo-3.jpg",
  "/images/feedback/fb-zalo-4.jpg",
  "/images/feedback/fb-zalo-5.jpg",
  "/images/feedback/fb-zalo-6.jpg",
];

export default function FeedbackCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 uppercase tracking-tight">
            Hình ảnh phản hồi thực tế từ khách hàng
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Hình ảnh từ đối tác và khách hàng đã sử dụng dịch vụ của NTK Services.
          </p>
        </div>

        <div className="relative">
          <div
            className="overflow-hidden"
            ref={emblaRef}
          >
            <div className="flex gap-6 touch-pan-y">
              {FEEDBACK_IMAGES.map((src, index) => (
                <div
                  key={src}
                  className="flex-[0_0_85%] min-w-0 md:flex-[0_0_33.333%] lg:flex-[0_0_25%] xl:flex-[0_0_20%]"
                >
                  <div className="relative w-full h-[400px] rounded-2xl shadow-md overflow-hidden border border-gray-100 bg-white">
                    <Image
                      src={src}
                      alt={`Phản hồi khách hàng ${index + 1}`}
                      fill
                      className="object-contain p-2"
                      sizes="(max-width: 768px) 85vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Previous / Next - visible on larger screens */}
          <button
            type="button"
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 z-10 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white/95 shadow-lg border border-gray-100 text-gray-700 hover:bg-white hover:text-blue-600 transition-colors cursor-pointer"
            aria-label="Xem ảnh trước"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 z-10 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white/95 shadow-lg border border-gray-100 text-gray-700 hover:bg-white hover:text-blue-600 transition-colors cursor-pointer"
            aria-label="Xem ảnh sau"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
