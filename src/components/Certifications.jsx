import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { type: 'spring', stiffness: 100, damping: 20 }
  }
};

const Certifications = () => {
  const certs = [
    { title: 'Internship Certificate – DepEd SDO Quezon City', year: '2026' },
    { title: 'Information Management in the Digital Age – Virtual OJT', year: '2025' },
    { title: 'Empowering the Future through Research: Local Solutions for Global Challenges', year: '2025' },
    { title: 'Assent to Innovation: Where Technology Meets Tomorrow', year: '2024' },
    { title: 'Boosting Research Awareness and Integration of AI', year: '2024' },
    { title: 'BITZ 2023: Accelerating Digital Transformation', year: '2023' }
  ];

  return (
    <section id="certifications" className="section" style={{ position: 'relative', background: 'transparent' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Continued learning
        </motion.h2>
        <motion.div 
          style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {certs.map((cert, index) => (
            <motion.div 
              key={index} 
              className="glass-card" 
              variants={itemVariants}
              style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <h3 style={{ fontSize: '1.1rem', fontWeight: '500', color: 'var(--text-primary)' }}>{cert.title}</h3>
              <span className="badge">{cert.year}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
