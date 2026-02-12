const projects = [
  {
    title: 'Luxe Fashion',
    category: 'E-Commerce',
    color: 'from-purple-600 to-blue-600',
    desc: 'A premium fashion e-commerce platform with immersive 3D product views.',
    year: '2025',
  },
  {
    title: 'FinFlow',
    category: 'SaaS Platform',
    color: 'from-pink-600 to-rose-600',
    desc: 'Fintech dashboard redesign that increased user engagement by 340%.',
    year: '2025',
  },
  {
    title: 'Nomad Travel',
    category: 'Web App',
    color: 'from-orange-500 to-yellow-500',
    desc: 'AI-powered travel planning app with real-time itinerary generation.',
    year: '2024',
  },
  {
    title: 'Verde Health',
    category: 'Brand + Web',
    color: 'from-emerald-500 to-teal-500',
    desc: 'Complete rebrand and website for a health-tech startup. Series A followed.',
    year: '2024',
  },
  {
    title: 'SoundWave',
    category: 'Mobile App',
    color: 'from-violet-600 to-purple-600',
    desc: 'Music streaming app with social features and AI-curated playlists.',
    year: '2024',
  },
  {
    title: 'Atlas Realty',
    category: 'Web Platform',
    color: 'from-cyan-500 to-blue-500',
    desc: 'Real estate platform with virtual tours and smart property matching.',
    year: '2023',
  },
]

export default function Portfolio() {
  return (
    <section id="work" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <div>
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest">Our Work</span>
            <h2 className="text-4xl md:text-6xl font-black text-white mt-4 tracking-tight">
              Selected<br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">projects</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-lg leading-relaxed">
            Every project is a new opportunity to push boundaries and create something remarkable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div key={i} className="group relative rounded-3xl overflow-hidden cursor-pointer">
              <div className={`aspect-[4/3] bg-gradient-to-br ${project.color} p-8 flex flex-col justify-between transition-all duration-500 group-hover:scale-[1.02]`}>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-black/20 backdrop-blur-sm rounded-full text-white/80 text-xs font-medium">
                    {project.category}
                  </span>
                  <span className="text-white/50 text-sm">{project.year}</span>
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{project.desc}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/0 group-hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
                  <svg className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" /></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
