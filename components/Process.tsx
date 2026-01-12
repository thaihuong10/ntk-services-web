"use client";

import { Lightbulb, FileText, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    title: "Business Planning",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.",
  },
  {
    icon: FileText,
    title: "Design Strategy",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.",
  },
];

export default function Process() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-16 h-16 bg-secondary/30 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            PROCESS
          </h2>
          <h3 className="text-3xl sm:text-4xl font-semibold text-gray-800">
            My Working Process.
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Arrow connector - hidden on mobile, shown on desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-6 lg:-right-12 z-0">
                    <ArrowRight
                      className="text-primary"
                      size={48}
                      strokeWidth={1.5}
                    />
                  </div>
                )}

                <div className="relative z-10 bg-white border-2 border-gray-100 rounded-xl p-8 hover:shadow-lg transition-shadow">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="text-primary" size={32} />
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
