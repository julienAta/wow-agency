const services = [
  {
    icon: '🎨',
    title: 'Web Design',
    desc: 'Pixel-perfect interfaces that tell your brand story. We design experiences people remember.',
    features: ['UI/UX Design', 'Design Systems', 'Prototyping', 'Brand Identity'],
  },
  {
    icon: '⚡',
    title: 'Development',
    desc: 'Lightning-fast, scalable web applications built with cutting-edge technology.',
    features: ['React / Next.js', 'Full-Stack Apps', 'E-Commerce', 'API Development'],
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    desc: 'Native-feeling mobile experiences that your users will love and keep coming back to.',
    features: ['React Native', 'iOS & Android', 'App Store Launch', 'Push Notifications'],
  },
  {
    icon: '🚀',
    title: 'Growth & SEO',
    desc: 'Data-driven strategies to boost your visibility and turn visitors into customers.',
    features: ['SEO Optimization', 'Analytics Setup', 'Performance Audit', 'Content Strategy'],
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-20">
          <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest">What We Do</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mt-4 tracking-tight leading-tight">
            Services that<br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">deliver results</span>
          </h2>
          <p className="text-gray-400 mt-6 text-lg leading-relaxed">
            From concept to launch, we handle every aspect of your digital presence with obsessive attention to detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div key={i} className="group relative p-8 md:p-10 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-purple-500/20 transition-all duration-500">
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{service.desc}</p>
              <div className="flex flex-wrap gap-2">
                {service.features.map(f => (
                  <span key={f} className="px-3 py-1 text-xs text-purple-300 bg-purple-500/10 rounded-full border border-purple-500/10">
                    {f}
                  </span>
                ))}
              </div>
              <div className="absolute top-8 right-8 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-all duration-500">
                <svg className="w-4 h-4 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" /></svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
