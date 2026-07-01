import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Where I've worked
        </motion.h2>
        
        <motion.div 
          className="glass-card" 
          style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 50 }}
        >
          {/* Timeline line */}
          <div style={{ position: 'absolute', left: '2rem', top: '2.5rem', bottom: '2.5rem', width: '2px', background: 'linear-gradient(to bottom, var(--accent-color), transparent)' }}></div>
          
          <div style={{ paddingLeft: '3rem', position: 'relative' }}>
            {/* Timeline dot */}
            <div style={{ position: 'absolute', left: '-5px', top: '8px', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-color)', boxShadow: '0 0 15px var(--accent-glow)' }}></div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Programmer (OJT)</h3>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--accent-tertiary)', marginTop: '0.25rem', fontWeight: 500 }}>Department of Education (DepEd)</h4>
              </div>
              <span className="badge">Dec 2025 – Apr 2026</span>
            </div>
            
            <ul style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyleType: 'disc', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
              <li>Managed daily handling and processing of manual employee leave card records.</li>
              <li>Performed accurate data encoding and migration of manual records into digital spreadsheet formats.</li>
              <li>Developed and deployed a full-stack Leave Card Management System using Laravel to automate manual encoding processes.</li>
              <li>Designed system modules to improve office efficiency and reduce data retrieval time for employee profiles.</li>
              <li>Managed MySQL database architecture to ensure secure storage and optimized tracking of digitized records.</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
