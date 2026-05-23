export default function ArindamDebWebsite() {
  return (
    <div className="min-h-screen bg-[#050816] text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/10 to-black" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm tracking-wide text-blue-300 mb-6">
              Enterprise Growth & Transformation Leader
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
              Arindam <span className="text-blue-400">Deb</span>
            </h1>

            <p className="mt-6 text-xl text-gray-300 leading-relaxed max-w-2xl">
              Driving scalable growth through Vertical Sales Strategy, Business Development,
              AI & Automation, and GCC transformation.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://www.linkedin.com/in/arindamdeb2610"
                target="_blank"
                className="rounded-2xl bg-blue-500 px-6 py-3 text-lg font-semibold hover:bg-blue-400 transition"
              >
                View LinkedIn
              </a>

              <a
                href="#expertise"
                className="rounded-2xl border border-white/20 px-6 py-3 text-lg hover:bg-white/10 transition"
              >
                Explore Expertise
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full" />

            <img
              src="/mnt/data/WhatsApp Image 2026-02-25 at 9.39.09 PM.jpeg"
              alt="Arindam Deb"
              className="relative w-[360px] lg:w-[460px] rounded-[32px] border border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">Core Strategic Pillars</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Building future-ready enterprises through strategy, transformation, and innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Vertical Sales Strategy",
              desc: "Designing growth-focused go-to-market models that accelerate revenue expansion and market penetration.",
            },
            {
              title: "Business Development",
              desc: "Creating strategic partnerships and scalable ecosystems that drive sustainable enterprise growth.",
            },
            {
              title: "AI & Automation",
              desc: "Leveraging AI-driven transformation to optimize operations, productivity, and innovation at scale.",
            },
            {
              title: "GCC Transformation",
              desc: "Building high-performing Global Capability Centers aligned with strategic business objectives.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 hover:border-blue-500/40 hover:bg-white/10 transition"
            >
              <h3 className="text-2xl font-semibold text-blue-300 mb-4">
                {item.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-gradient-to-r from-blue-950 via-black to-purple-950 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight max-w-4xl mx-auto">
            Scaling enterprises through strategic innovation and measurable impact.
          </h2>

          <p className="mt-8 text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Focused on enabling organizations to unlock growth opportunities through technology-led transformation,
            intelligent automation, strategic sales alignment, and globally scalable operational models.
          </p>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="rounded-[40px] border border-white/10 bg-white/5 p-10 lg:p-16 text-center">
          <div className="text-blue-400 text-6xl mb-6">“</div>

          <p className="text-2xl lg:text-3xl font-light leading-relaxed text-gray-200 max-w-4xl mx-auto">
            Technology is not just about building systems — it is about creating scalable growth,
            enabling transformation, and driving sustainable business impact.
          </p>

          <div className="mt-10 text-blue-300 font-semibold tracking-widest uppercase text-sm">
            Arindam Deb
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-gray-500">
        <p>
          © 2026 Arindam Deb • Enterprise Growth • AI Transformation • GCC Strategy
        </p>
      </footer>
    </div>
  );
}
