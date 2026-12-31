import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";

export const Skills = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [animatedCategories, setAnimatedCategories] = useState<number[]>([]);

  useEffect(() => {
    if (inView) {
      skillCategories.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedCategories(prev => [...prev, index]);
        }, index * 120);
      });
    }
  }, [inView]);

  const skillCategories: {
    title: string;
    skills: { name: string; logo?: string }[];
  }[] = [
    {
      title: "Programming",
      skills: [
        { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      ],
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      ],
    },
    {
      title: "Backend and Database",
      skills: [
        { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
        { name: "REST APIs" },
        { name: "Supabase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
        { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
        { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      ],
    },
    {
      title: "AI and Machine Learning",
      skills: [
        { name: "Machine Learning" },
        { name: "Deep Learning" },
        { name: "Computer Vision" },
        { name: "Data Analysis" },
        { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
        { name: "TensorFlow/Keras", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
        { name: "OpenCV", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
        { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
        { name: "Visual Studio Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
        { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-4 relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">

        {/* Header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="section-label mb-3">Expertise</p>
          <h2 className="heading-lg text-white">Technical Skills</h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Five structured category cards */}
        <div className="max-w-5xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((category, catIndex) => (
            <div
              key={catIndex}
              className={`transition-all duration-500 ${
                animatedCategories.includes(catIndex)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <div
                className="h-full p-5 rounded-xl border transition-all duration-300 hover:border-white/[0.14]"
                style={{
                  background: '#0F0F0F',
                  border: '1px solid rgba(255,255,255,0.07)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                }}
              >
                <h3
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: 'rgba(103,232,249,0.8)' }}
                >
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all duration-200 hover:border-white/[0.16] hover:bg-white/[0.04]"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      {skill.logo && (
                        <img
                          src={skill.logo}
                          alt={skill.name}
                          className={`w-4 h-4 object-contain ${skill.name === "GitHub" ? "invert opacity-80" : ""}`}
                          loading="lazy"
                        />
                      )}
                      <span className="text-xs font-medium text-white/75">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Currently learning */}
        <div
          className={`mt-10 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: '600ms' }}
        >
          <p className="text-xs mb-3" style={{ color: '#8E8E8E' }}>Currently deepening</p>
          <div className="flex flex-wrap gap-2">
            {['Deep Learning', 'Backend Architecture', 'Cloud (AWS)', 'Computer Vision'].map((goal, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs rounded-full border transition-all duration-250 hover:border-white/20 hover:text-white/70"
                style={{
                  color: '#8E8E8E',
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.02)',
                }}
              >
                {goal}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
