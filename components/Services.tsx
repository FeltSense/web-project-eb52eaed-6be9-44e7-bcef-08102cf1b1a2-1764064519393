'use client'

import { Upload, ThumbsUp, User, TrendingUp } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Upload,
      title: 'Photo Upload',
      description: 'Seamlessly upload and share your photos with our intuitive interface. Support for multiple formats and instant processing.',
      color: 'from-slate-600 to-slate-700'
    },
    {
      icon: ThumbsUp,
      title: 'Voting System',
      description: 'Engage with our dynamic hot-or-not voting mechanism. Simple, fast, and designed for maximum user interaction.',
      color: 'from-amber-500 to-amber-600'
    },
    {
      icon: User,
      title: 'User Profiles',
      description: 'Create personalized profiles to showcase your content. Track your submissions and build your reputation within the community.',
      color: 'from-slate-700 to-gray-900'
    },
    {
      icon: TrendingUp,
      title: 'Real-Time Results',
      description: 'Watch ratings update live as votes come in. Advanced analytics and trending insights keep you informed of your performance.',
      color: 'from-slate-600 to-slate-800'
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-6">
            Powerful Features for Maximum Engagement
          </h2>
          <p className="font-normal leading-relaxed text-gray-600 text-lg">
            Everything you need to create, share, and compete in the ultimate photo rating experience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="rounded-2xl bg-white shadow-lg border border-gray-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
              >
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="font-normal leading-relaxed text-gray-600 mb-6">
                  {service.description}
                </p>

                {/* CTA Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center text-slate-600 font-semibold hover:text-slate-700 transition-colors duration-300 group"
                >
                  Get Started
                  <svg
                    className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-block bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start Your Journey Today
          </a>
        </div>
      </div>
    </section>
  );
}