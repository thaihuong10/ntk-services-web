"use client";

import { Monitor, Code, Pencil } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "UI UX Design",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  },
  {
    icon: Code,
    title: "Webflow Develop",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  },
  {
    icon: Pencil,
    title: "Product Design",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-secondary/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            SERVICES
          </h2>
          <h3 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4">
            Expertise Service! Let&apos;s check it out.
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white border-2 border-gray-100 rounded-xl p-8 hover:bg-primary hover:border-primary transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gray-100 group-hover:bg-white rounded-lg flex items-center justify-center transition-colors">
                    <Icon
                      className="text-gray-700 group-hover:text-primary"
                      size={32}
                    />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 group-hover:text-white mb-3 transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-600 group-hover:text-white/90 transition-colors">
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
