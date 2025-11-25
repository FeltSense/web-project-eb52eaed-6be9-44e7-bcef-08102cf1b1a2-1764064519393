'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-gray-50">
      {/* Animated Background Video Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-600/5 via-transparent to-amber-500/5"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-slate-200/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 md:py-32 pt-32 md:pt-40">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-full px-5 py-2 mb-8 shadow-lg hover:shadow-xl transition-all duration-500">
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-semibold text-slate-600 tracking-wide">Trusted by 10,000+ Companies</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
            Transform Your Business
            <br />
            <span className="bg-gradient-to-r from-slate-600 via-slate-700 to-slate-900 bg-clip-text text-transparent">
              Into Something Extraordinary
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl font-normal leading-relaxed text-gray-600 mb-12 max-w-3xl mx-auto">
            Unlock unprecedented growth with our innovative solutions. 
            Built for ambitious teams who refuse to settle for ordinary.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="#contact"
              className="w-full sm:w-auto bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Get Started Free
            </Link>
            <Link
              href="#services"
              className="w-full sm:w-auto border-2 border-slate-600 text-slate-600 hover:bg-slate-600 hover:text-white rounded-xl px-8 py-4 transition-all duration-300 font-semibold"
            >
              Learn More
            </Link>
          </div>

          {/* Video/Image Mockup */}
          <div className="relative max-w-5xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white p-2">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-slate-100 to-gray-100">
                <Image
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=80"
                  alt="Team collaboration"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm group hover:bg-slate-900/30 transition-all duration-500 cursor-pointer">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300">
                    <div className="w-0 h-0 border-l-[20px] border-l-slate-600 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Stats Cards */}
            <div className="hidden lg:block">
              <div className="absolute -left-12 top-1/4 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 transform hover:-translate-y-2 transition-all duration-500">
                <div className="text-3xl font-bold tracking-tight text-slate-600 mb-1">250%</div>
                <div className="text-sm text-gray-600 font-normal">Growth Rate</div>
              </div>
              <div className="absolute -right-12 top-1/3 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 transform hover:-translate-y-2 transition-all duration-500">
                <div className="text-3xl font-bold tracking-tight text-slate-600 mb-1">99.9%</div>
                <div className="text-sm text-gray-600 font-normal">Uptime SLA</div>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-20 pt-12 border-t border-gray-200">
            <p className="text-sm text-gray-500 font-normal mb-8 tracking-wide uppercase">Trusted by Industry Leaders</p>
            <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
              <div className="text-2xl font-bold text-gray-400">STRIPE</div>
              <div className="text-2xl font-bold text-gray-400">NOTION</div>
              <div className="text-2xl font-bold text-gray-400">FIGMA</div>
              <div className="text-2xl font-bold text-gray-400">LINEAR</div>
              <div className="text-2xl font-bold text-gray-400">VERCEL</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-20"></div>
    </section>
  )
}