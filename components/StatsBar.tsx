"use client";

export default function StatsBar() {
  const stats = [
    { number: "200+", label: "Khách hàng" },
    { number: "5000+", label: "Dự án" },
    { number: "8+", label: "Năm kinh nghiệm" },
  ];

  return (
    <div className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold">{stat.number}</div>
              <div className="text-lg text-gray-300 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
