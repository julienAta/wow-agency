export default function Footer() {
  return (
    <footer className="relative py-16 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <span className="text-2xl font-black tracking-tighter text-white">W</span>
              <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">O</span>
              <span className="text-2xl font-black tracking-tighter text-white">W</span>
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 ml-0.5"></span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              We make the web say WOW.<br />Digital agency crafting extraordinary experiences since 2014.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {['Web Design', 'Development', 'Mobile Apps', 'SEO & Growth', 'Branding'].map(s => (
                <li key={s}><a href="#services" className="text-gray-500 hover:text-purple-400 transition-colors text-sm">{s}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {['About Us', 'Our Work', 'Careers', 'Blog', 'Contact'].map(s => (
                <li key={s}><a href="#" className="text-gray-500 hover:text-purple-400 transition-colors text-sm">{s}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Connect</h4>
            <ul className="space-y-2.5">
              {['Twitter / X', 'LinkedIn', 'Dribbble', 'Instagram', 'GitHub'].map(s => (
                <li key={s}><a href="#" className="text-gray-500 hover:text-purple-400 transition-colors text-sm">{s}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">© 2026 WOW Agency. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-600 hover:text-gray-400 transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-gray-400 transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
