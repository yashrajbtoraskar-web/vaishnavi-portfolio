import React from 'react';

const Projects = () => {
  return (
    <section id="projects" className="bg-white pt-24 pb-24 px-6 md:px-12 w-full font-sans">
      <div className="max-w-6xl mx-auto">
        <div data-aos="fade-up" className="mb-16">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6">
            Personal Project
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-[1.1] tracking-tight">
            Vaishnavi Pharma
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-md font-medium mt-4 leading-relaxed">
            Online pharmacy web application — bridging pharmaceutical knowledge with digital healthcare.
          </p>
        </div>

        <div
          data-aos="fade-up"
          className="bg-gray-50 border border-gray-200 rounded-[2rem] overflow-hidden grid grid-cols-1 md:grid-cols-2"
        >
          {/* Left info */}
          <div className="p-8 md:p-12 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold tracking-[0.2em] uppercase text-[#2E7D6B] mb-3">Jan 2026 – Feb 2026</div>
              <h3 className="text-3xl font-black text-gray-900 mb-4">Online Pharmacy<br/>Web App</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-medium">
                A fully responsive online pharmacy prototype simulating real-world medicine dispensing — built independently, demonstrating initiative and self-directed learning.
              </p>

              <ul className="flex flex-col gap-3 mb-8">
                {[
                  'Medicine inventory: Tablets, Capsules, Syrups, Vitamins, First Aid, Medical Devices',
                  'Prescription (Rx) upload — Schedule H/H1 drug compliance simulation',
                  'Functional shopping cart and real-time medicine search',
                  'Benchmarked against Netmeds & PharmEasy workflows',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-600 font-medium">
                    <span className="text-[#2E7D6B] mt-1 text-xs">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="https://yashrajbtoraskar-web.github.io/Vaishnavi-Pharma"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#2E7D6B] text-white font-bold text-sm hover:bg-[#4FA893] transition-all duration-300 self-start"
            >
              View Live Project
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* Right visual */}
          <div className="bg-gradient-to-br from-[#e8f4f0] to-[#d0ebe4] p-8 md:p-12 flex flex-col gap-4 justify-center">
            {[
              { color: '#2E7D6B', emoji: '💊', label: 'Tablets & Capsules' },
              { color: '#4FA893', emoji: '🧴', label: 'Syrups & Vitamins' },
              { color: '#C8483A', emoji: '🩹', label: 'First Aid & Devices' },
              { color: '#7C3AED', emoji: '📄', label: 'Rx Upload — Schedule H/H1' },
              { color: '#D97706', emoji: '🛒', label: 'Cart & Live Search' },
            ].map(({ color, emoji, label }) => (
              <div key={label} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm border border-white/60">
                <span style={{ background: color }} className="w-3 h-3 rounded-full flex-shrink-0"></span>
                <span className="text-base">{emoji}</span>
                <span className="text-sm font-semibold text-gray-700">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Education timeline card */}
        <div data-aos="fade-up" data-aos-delay="200" className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { year: '2026', degree: 'B.Pharm', school: "Women's College of Pharmacy, Peth Vadgaon", score: 'CGPA 8.33' },
            { year: '2022', degree: 'HSC', school: 'Sec. School & Jr. College, Bhilawadi', score: '63.50%' },
            { year: '2020', degree: 'SSC', school: 'Sec. School & Jr. College, Bhilawadi', score: '81.40%' },
          ].map(({ year, degree, school, score }) => (
            <div key={year} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-[#2E7D6B]/50 transition-colors">
              <div className="font-mono text-xs text-[#2E7D6B] font-bold mb-2">{year}</div>
              <div className="text-xl font-black text-gray-900 mb-1">{degree}</div>
              <div className="text-sm text-gray-500 font-medium mb-3">{school}</div>
              <span className="bg-[#e8f4f0] text-[#2E7D6B] text-xs font-bold px-3 py-1 rounded-full">{score}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
