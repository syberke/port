import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.projects-title', {
        scrollTrigger: {
          trigger: '.projects-title',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
      });

      cardsRef.current.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          y: 80,
          opacity: 0,
          duration: 1,
          delay: index * 0.2,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      title: 'Sesama Bazma x Pertamina',
      description:
        'A social and donation management platform developed for Bazma x Pertamina. This system streamlines donation tracking, volunteer registration, and program reporting with a responsive admin dashboard built using Laravel and MySQL.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Laravel', 'Node.js', 'MySQL'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      title: 'Dormitory Attendance',
      description:
        'A digital attendance system for dormitory management, allowing real-time check-ins, attendance history, and supervisor notifications. Built with React Native and Supabase for smooth cross-platform accessibility.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React Native', 'Cloudinary', 'Supabase'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      title: 'IQRA',
      description:
        'An interactive Qur’an learning and memorization app designed for students, teachers, and parents. Key features include memorization tracking, teacher assessments, and parent monitoring. Built using React Native, Supabase, and Cloudinary.',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React Native', 'Cloudinary', 'Supabase'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      title: 'Pertamina Anniversary',
      description:
        'An internal event management system for Pertamina’s anniversary celebration. Features include digital invitations, RSVP tracking, and a shared photo gallery for employees. Developed with Laravel and MySQL to simplify event coordination.',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Laravel', 'MySQL'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      title: 'Exion',
      description:
        'An extracurricular management application that helps schools organize student activities, training schedules, attendance, and achievements. Exion enables teachers to easily monitor and report student progress in extracurricular programs.',
      image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Next.js', 'Firebase', 'React', 'Cloudinary'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
  ];


  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="projects-container">
        <h2 className="projects-title section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card"
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label="View GitHub"
                    >
                      <Github size={24} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label="View Live Demo"
                    >
                      <ExternalLink size={24} />
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
