import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Database, Code, ShieldCheck, Clock, FileSpreadsheet } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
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

const Services = () => {
  const services = [
    {
      title: 'Office & Admin',
      description: 'Microsoft Word, Excel, Google Sheets & Docs, Office Administration, Data Encoding, Manual Records Management.',
      icon: <FileSpreadsheet size={26} color="var(--accent-color)" />
    },
    {
      title: 'Databases',
      description: 'MySQL, SQL Database Management, XAMPP setup and optimization.',
      icon: <Database size={26} color="var(--accent-secondary)" />
    },
    {
      title: 'Programming',
      description: 'PHP, Python, Java, JavaScript, C++, C#, HTML, CSS, Laravel (basic knowledge).',
      icon: <Code size={26} color="var(--accent-tertiary)" />
    },
    {
      title: 'System Automation',
      description: 'Automating manual encoding processes and records digitization.',
      icon: <Monitor size={26} color="var(--accent-color)" />
    },
    {
      title: 'High Accuracy',
      description: 'Strict attention to detail and error detection in transactional data.',
      icon: <ShieldCheck size={26} color="var(--accent-secondary)" />
    },
    {
      title: 'Workplace Efficiency',
      description: 'Designing system modules to improve office efficiency and reduce data retrieval time.',
      icon: <Clock size={26} color="var(--accent-tertiary)" />
    }
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          What I can do for you
        </motion.h2>
        <motion.div 
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => (
            <motion.div key={index} className="glass-card" variants={cardVariants} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ 
                padding: '1.25rem', 
                background: 'var(--glass-bg)', 
                width: 'fit-content', 
                borderRadius: '16px',
                border: '1px solid var(--glass-border)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
              }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', letterSpacing: '-0.01em' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
