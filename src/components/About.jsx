const team = [
  { name: 'Alex Rivera', role: 'Founder & Creative Director', emoji: '👨‍🎨' },
  { name: 'Sarah Chen', role: 'Lead Developer', emoji: '👩‍💻' },
  { name: 'Marcus Wright', role: 'UX Strategist', emoji: '🧠' },
  { name: 'Luna Park', role: 'Brand Designer', emoji: '✨' },
]

export default function About() {
  return (
    <section id="about" className="relative py-32 bg-black overflow-hidden">
      {/* Accent orb */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest">About Us</span>
            <h2 className="text-4xl md:text-6xl font-black text-white mt-4 tracking-tight leading-tight">
              We're a team of<br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">digital obsessives</span>
            </h2>
            <p className="text-gray-400 mt-6 text-lg leading-relaxed">
              Founded in 2014, WOW started with a simple belief: the web should be beautiful, fast, and meaningful. Today, we're a tight-knit team of designers, developers, and strategists who live and breathe digital craft.
            </p>
            <p className="text-gray-400 mt-4 text-lg leading-relaxed">
              We don't do cookie-cutter. Every project gets our full creative energy, technical expertise, and an unhealthy amount of attention to detail. That's why our clients keep coming back.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { num: '4', label: 'Countries' },
                { num: '24/7', label: 'Support' },
                { num: '100%', label: 'Remote Team' },
                { num: '0', label: 'Boring Projects' },
              ].map(stat => (
                <div key={stat.label} className="p-4 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <div className="text-2xl font-bold text-white">{stat.num}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {team.map((member, i) => (
              <div key={i} className="group p-6 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-purple-500/20 transition-all duration-500 text-center">
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h4 className="text-white font-semibold text-lg">{member.name}</h4>
                <p className="text-gray-500 text-sm mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
