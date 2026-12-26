import React, { useState } from 'react';
import certificate from '../assets/file_000000008ff09211979ba36bbd6169d4.png';

const experiences = [
  {
    title: 'QA/QC Intern',
    company: 'GJC Pharmaceuticals',
    period: '2 Months',
    description: 'Hands-on training in chemical analysis, microbial testing, and SOP documentation under quality management systems.',
    certificate: certificate,
  },
];

const Experience = () => {
  const [preview, setPreview] = useState(null);

  return (
    <section id="experience" className="bg-white pt-24 pb-24 px-6 md:px-12 w-full font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6">
            Experience
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-[1.1] tracking-tight">
            Work Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="bg-gray-50 border border-gray-200 rounded-[2rem] overflow-hidden flex flex-col"
            >
              <button
                onClick={() => setPreview(exp.certificate)}
                className="w-full aspect-[4/3] overflow-hidden bg-gray-100 cursor-zoom-in"
              >
                <img
                  src={exp.certificate}
                  alt={`${exp.title} certificate`}
                  className="w-full h-full object-contain"
                />
              </button>

              <div className="p-8 flex flex-col gap-3">
                <div className="text-xs font-bold tracking-[0.2em] uppercase text-[#2E7D6B]">
                  {exp.period}
                </div>
                <h3 className="text-2xl font-black text-gray-900">{exp.title}</h3>
                <p className="text-gray-700 font-semibold">{exp.company}</p>
                <p className="text-gray-500 text-sm leading-relaxed font-medium">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-size certificate preview */}
      {preview && (
        <div
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <img src={preview} alt="Certificate" className="max-w-full max-h-full rounded-lg" />
        </div>
      )}
    </section>
  );
};

export default Experience;
