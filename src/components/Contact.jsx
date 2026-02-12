export default function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-black overflow-hidden">
      {/* Background accents */}
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-3xl"></div>
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-pink-600/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest">Get in Touch</span>
            <h2 className="text-4xl md:text-6xl font-black text-white mt-4 tracking-tight leading-tight">
              Let's create<br />
              something <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">extraordinary</span>
            </h2>
            <p className="text-gray-400 mt-6 text-lg leading-relaxed">
              Have a project in mind? We'd love to hear about it. Drop us a message and we'll get back to you within 24 hours.
            </p>

            <div className="mt-10 space-y-6">
              {[
                { icon: '📧', label: 'Email', value: 'hello@wow.agency' },
                { icon: '📱', label: 'Phone', value: '+1 (555) 123-4567' },
                { icon: '📍', label: 'Office', value: 'Worldwide (Remote-First)' },
              ].map(info => (
                <div key={info.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-xl">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">{info.label}</div>
                    <div className="text-white font-medium">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 md:p-10 rounded-3xl border border-white/5 bg-white/[0.02]">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all" />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Email</label>
                  <input type="email" placeholder="john@company.com" className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all" />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Project Type</label>
                <select className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-gray-400 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all appearance-none">
                  <option>Website Design & Development</option>
                  <option>Mobile App</option>
                  <option>Brand Identity</option>
                  <option>E-Commerce</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Budget Range</label>
                <select className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-gray-400 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all appearance-none">
                  <option>$5k - $15k</option>
                  <option>$15k - $50k</option>
                  <option>$50k - $100k</option>
                  <option>$100k+</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Tell us about your project</label>
                <textarea rows="4" placeholder="Describe your vision..." className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all resize-none"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl text-lg hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-0.5">
                Send Message ✨
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
