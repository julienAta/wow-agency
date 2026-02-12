const testimonials = [
  {
    quote: "WOW completely transformed our online presence. Our conversion rate tripled within the first month of launching the new site.",
    author: 'Emma Laurent',
    role: 'CEO, Luxe Fashion',
    rating: 5,
  },
  {
    quote: "The team's attention to detail is insane. They caught things we didn't even think about. Working with WOW felt like having a world-class team in-house.",
    author: 'David Kim',
    role: 'CTO, FinFlow',
    rating: 5,
  },
  {
    quote: "From strategy to execution, WOW delivered beyond our expectations. They don't just build websites — they build experiences.",
    author: 'Maria Santos',
    role: 'Founder, Verde Health',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mt-4 tracking-tight">
            Loved by <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">our clients</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="group p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-purple-500/20 transition-all duration-500 flex flex-col">
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg key={j} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-gray-300 text-lg leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>
              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="font-semibold text-white">{t.author}</div>
                <div className="text-sm text-gray-500 mt-0.5">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
