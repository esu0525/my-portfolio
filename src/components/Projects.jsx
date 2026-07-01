import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2 } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 60, damping: 20 }
  }
};

const Projects = () => {
  const projects = [
    {
      title: 'VIAHALE: TNVS Financial System',
      description: 'TNVS Financial System with Smart Disbursement & Payout Tracking. Developed an intelligent financial system using PHP and MySQL for secure transactional tracking. Utilized TensorFlow and FastAI to build modules for automated driver payout monitoring. Implemented AI-driven error detection to identify and flag transactional anomalies.',
      date: 'Aug 2025 – Apr 2026',
      image: '/viahale.png',
      tags: ['PHP', 'MySQL', 'TensorFlow', 'FastAI'],
      link: 'https://financials.viahale.com',
      github: 'https://github.com/esu0525'
    },
    {
      title: 'Leave Card Management System',
      description: 'A full-stack web application developed using Laravel to automate manual encoding processes of employee leave card records. Includes system modules to improve office efficiency and managed MySQL database architecture for secure storage.',
      date: 'Dec 2025 – Apr 2026',
      image: '/leave-card.png',
      tags: ['Laravel', 'PHP', 'MySQL', 'HTML/CSS'],
      link: 'https://hrntp-leave.depedqc.com',
      github: 'https://github.com/esu0525'
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Selected work
        </motion.h2>
        <motion.div 
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {projects.map((project, index) => (
            <motion.div key={index} className="glass-card project-card" variants={cardVariants} style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ width: '100%', height: '260px', background: 'var(--glass-bg)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, transparent, rgba(10,15,30,0.5))', zIndex: 1 }}></div>
                <motion.img 
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 0 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  onError={(e) => { e.target.src = `https://via.placeholder.com/600x400?text=${encodeURIComponent(project.title)}` }}
                />
              </div>
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1, position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-0.01em' }}>{project.title}</h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flex: 1, lineHeight: 1.6 }}>
                  {project.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.75rem' }}>
                  {project.tags.map(tag => (
                    <span key={tag} className="badge">{tag}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}>
                    <Code2 size={16} /> Code
                  </a>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}>
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
