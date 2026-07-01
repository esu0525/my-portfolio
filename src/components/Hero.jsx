import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import './Hero.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 20 }
  }
};

const Hero = () => {
  return (
    <section id="top" className="section hero-section">
      <div className="container hero-content">
        <motion.div 
          className="hero-text"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="badge hero-badge">
            Available for work
          </motion.div>
          <motion.h1 variants={itemVariants} className="hero-title">
            <span className="glow-text">AXCEL V. LUCINICIO</span>
          </motion.h1>
          <motion.h2 variants={itemVariants} className="hero-subtitle">
            Virtual Assistant • Data Entry Specialist • Web Developer
          </motion.h2>
          <motion.p variants={itemVariants} className="hero-description">
            I help businesses stay organized through accurate data management while building modern, responsive websites.
          </motion.p>
          <motion.div variants={itemVariants} className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Hire Me <ArrowRight size={18} />
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
            <a href="/resume.pdf" download="Axcel_Lucinicio_Resume.pdf" className="btn btn-outline">
              <Download size={18} /> Resume
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 50 }}
        >
          <div className="image-glow"></div>
          <img 
            src="/profile.jpg" 
            alt="Axcel V. Lucinicio" 
            className="hero-image glass"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500?text=Profile+Picture' }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
