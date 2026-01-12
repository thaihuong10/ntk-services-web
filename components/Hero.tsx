"use client";

import Image from "next/image";
import { Play, Users, Award } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary"
    >
      {/* Wave/Organic Shape Pattern Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-secondary/30 rounded-full blur-2xl"></div>
        
        {/* Decorative squiggly lines */}
        <svg
          className="absolute top-20 left-10 w-24 h-24 text-white/20"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M10,50 Q30,20 50,50 T90,50"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        <svg
          className="absolute bottom-20 right-20 w-32 h-32 text-white/20"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M10,30 Q40,10 70,30 T100,30"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-white space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Hello, I&apos;m James Smith
              <br />
              <span className="text-secondary">An UI UX Designer.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-secondary hover:bg-secondary/90 text-gray-900 px-8 py-4 rounded-full font-semibold text-lg transition-colors">
                Get Started
              </button>
              <button className="flex items-center gap-3 text-white hover:text-secondary transition-colors group">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Play size={20} className="ml-1" fill="white" />
                </div>
                <span className="text-lg font-medium">Watch Intro</span>
              </button>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative">
            <div className="relative z-10">
              <Image
                src="https://placehold.co/600x400"
                alt="James Smith - UI UX Designer"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
                priority
              />
              
              {/* Experience Badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-4 flex items-center gap-3">
                <Award className="text-primary" size={24} />
                <div>
                  <div className="text-2xl font-bold text-gray-900">8+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>

              {/* Real Customer Badge */}
              <div className="absolute bottom-8 -left-4 bg-white rounded-lg shadow-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="text-primary" size={20} />
                  <span className="text-sm font-semibold text-gray-900">
                    Real Customer
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"
                      ></div>
                    ))}
                  </div>
                  <span className="text-lg font-bold text-gray-900">5k</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
