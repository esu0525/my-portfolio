import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Code2 } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 20 }
  }
};

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Let's work together
        </motion.h2>
        <motion.div 
          className="glass-card" 
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 50 }}
        >
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: 1.6 }}>
            Looking for a reliable Virtual Assistant or a Web Developer to join your team? I'd love to hear what you're building.
          </p>
          
          <motion.div 
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '3.5rem' }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', padding: '1rem', borderRadius: '16px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
              <div style={{ padding: '1rem', background: 'var(--primary-gradient)', borderRadius: '50%', boxShadow: '0 0 20px var(--accent-glow)' }}>
                <Mail size={28} color="#fff" />
              </div>
              <div>
                <h4 style={{ fontWeight: '600', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>Email</h4>
                <a href="mailto:acelucinicio@gmail.com" style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', position: 'relative', zIndex: 10 }}>acelucinicio@gmail.com</a>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', padding: '1rem', borderRadius: '16px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
              <div style={{ padding: '1rem', background: 'var(--primary-gradient)', borderRadius: '50%', boxShadow: '0 0 20px var(--accent-glow)' }}>
                <Phone size={28} color="#fff" />
              </div>
              <div>
                <h4 style={{ fontWeight: '600', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>Phone</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>0993 315 7825</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', padding: '1rem', borderRadius: '16px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
              <div style={{ padding: '1rem', background: 'var(--primary-gradient)', borderRadius: '50%', boxShadow: '0 0 20px var(--accent-glow)' }}>
                <MapPin size={28} color="#fff" />
              </div>
              <div>
                <h4 style={{ fontWeight: '600', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>Location</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Bagumbong, Caloocan City</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <a href="https://github.com/esu0525" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', position: 'relative', zIndex: 10 }}>
              <Code2 size={20} /> GitHub Profile
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
