import React from 'react';

const skillSets = [
  {
    icon: '🧪',
    title: 'Quality & Regulatory',
    skills: ['GMP', 'GLP', 'GDP', 'QMS', 'QA / QC', 'Regulatory Compliance'],
  },
  {
    icon: '🔬',
    title: 'Analytical & Lab',
    skills: ['Chemical Analysis', 'Microbial Testing', 'Instrument Handling', 'In-process Checks', 'Lab Safety'],
  },
  {
    icon: '📋',
    title: 'Documentation',
    skills: ['SOP Adherence', 'Data Recording', 'Data Integrity', 'Batch Records'],
  },
  {
    icon: '🤝',
    title: 'Soft Skills',
    skills: ['Team Collaboration', 'Time Management', 'Observation', 'Continuous Learning', 'Discipline'],
  },
  {
    icon: '🌐',
    title: 'Languages',
    skills: ['Hindi', 'English', 'Marathi'],
  },
  {
    icon: '💻',
    title: 'Digital',
    skills: ['MS Office', 'Documentation Systems', 'e-Pharmacy Web App'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-[#0a0a0a] pt-24 pb-24 px-6 md:px-12 w-full font-sans">
      <div className="max-w-6xl mx-auto">
        <div data-aos="fade-up" className="mb-16">
          <div className="inline-block border border-gray-700 rounded-full px-5 py-1.5 text-sm text-gray-400 font-bold mb-6">
            Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.1] tracking-tight">
            Skills & Competencies
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-md font-medium mt-4 leading-relaxed">
            Technical knowledge and professional skills developed through academics and pharmaceutical internship.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillSets.map(({ icon, title, skills }, i) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#2E7D6B]/50 hover:bg-white/8 transition-all duration-300 group"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="text-white font-bold text-lg mb-4">{title}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs bg-[#2E7D6B]/20 border border-[#2E7D6B]/30 text-[#4FA893] px-3 py-1 rounded-full font-mono group-hover:border-[#4FA893]/50 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
