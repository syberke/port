import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);
  const skillBarsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skills-title', {
        scrollTrigger: {
          trigger: '.skills-title',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
      });

      skillBarsRef.current.forEach((bar, index) => {
        gsap.from(bar, {
          scrollTrigger: {
            trigger: bar,
            start: 'top 85%',
          },
          x: -50,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.1,
        });

        const progressBar = bar.querySelector('.skill-progress');
        const percentage = progressBar.dataset.percentage;

        gsap.to(progressBar, {
          scrollTrigger: {
            trigger: bar,
            start: 'top 85%',
          },
          width: `${percentage}%`,
          duration: 1.5,
          delay: 0.5 + index * 0.1,
          ease: 'power2.out',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skills = [
    { name: 'React / Next.js', percentage: 95 },
    { name: 'JavaScript / TypeScript', percentage: 90 },
    { name: 'Node.js / Express', percentage: 85 },
    { name: 'HTML / CSS / Tailwind', percentage: 95 },
    { name: 'MongoDB / PostgreSQL', percentage: 80 },
    { name: 'UI/UX Design', percentage: 85 },
    { name: 'Git / GitHub', percentage: 90 },
    { name: 'RESTful APIs', percentage: 88 },
  ];

  const categories = [
    {
      title: 'Frontend',
      items: ['React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'GSAP', 'Redux'],
    },
    {
      title: 'Backend',
      items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL'],
    },
    {
      title: 'Tools',
      items: ['Git', 'Docker', 'Figma', 'VS Code', 'Postman', 'Webpack'],
    },
  ];

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="skills-container">
        <h2 className="skills-title section-title">Skills & Expertise</h2>

        <div className="skills-content">
          <div className="skill-bars">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="skill-item"
                ref={(el) => (skillBarsRef.current[index] = el)}
              >
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.percentage}%</span>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    data-percentage={skill.percentage}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="skill-categories">
            {categories.map((category, index) => (
              <div key={index} className="category-card">
                <h3 className="category-title">{category.title}</h3>
                <div className="category-items">
                  {category.items.map((item, itemIndex) => (
                    <span key={itemIndex} className="category-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
