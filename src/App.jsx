import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Code2, 
  Database, 
  Server, 
  Layout, 
  Terminal,
  ChevronDown,
  ExternalLink,
  MapPin,
  Phone
} from 'lucide-react';

const Github = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

const Linkedin = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [githubProjects, setGithubProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchGithubProjects = async () => {
      try {
        const response = await fetch('https://api.github.com/users/Amarpreet-singh07/repos?sort=updated&per_page=6');
        if (response.ok) {
          const data = await response.json();
          const repos = data.filter(repo => !repo.fork).slice(0, 6);
          setGithubProjects(repos);
        }
      } catch (error) {
        console.error("Error fetching GitHub projects:", error);
      } finally {
        setLoadingProjects(false);
      }
    };
    
    fetchGithubProjects();
  }, []);

  const [lcSubmissions, setLcSubmissions] = useState([]);
  const [lcCalendar, setLcCalendar] = useState({});
  const [lcContest, setLcContest] = useState(null);
  const [loadingLc, setLoadingLc] = useState(true);

  useEffect(() => {
    const fetchLeetcode = async () => {
      try {
        const [subRes, calRes, contestRes] = await Promise.all([
          fetch('https://alfa-leetcode-api.onrender.com/resilient_amar07/acSubmission'),
          fetch('https://alfa-leetcode-api.onrender.com/resilient_amar07/calendar'),
          fetch('https://alfa-leetcode-api.onrender.com/resilient_amar07/contest')
        ]);
        
        if (subRes.ok && calRes.ok && contestRes.ok) {
          const subData = await subRes.json();
          const calData = await calRes.json();
          const contestData = await contestRes.json();
          
          setLcSubmissions(subData.submission ? subData.submission.slice(0, 5) : []);
          setLcCalendar(calData.submissionCalendar ? JSON.parse(calData.submissionCalendar) : {});
          setLcContest(contestData);
        }
      } catch (error) {
        console.error("Error fetching Leetcode data:", error);
      } finally {
        setLoadingLc(false);
      }
    };
    
    fetchLeetcode();
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      <div className="bg-glow">
        <div className="bg-glow-extra" style={{ top: '20%', left: '20%', background: 'radial-gradient(circle, rgba(0, 242, 254, 0.2) 0%, transparent 70%)', animationDelay: '-3s' }}></div>
      </div>
      
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="nav-logo">Amarpreet<span>.</span></div>
          <div className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="hero container" id="home">
          <motion.div 
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={fadeIn} className="hero-greeting">Hi, I'm Amarpreet Singh</motion.span>
            <motion.h1 variants={fadeIn} className="hero-title">
              Crafting <span className="hero-title-gradient">digital experiences</span><br/>
              as a Software Developer.
            </motion.h1>
            <motion.p variants={fadeIn} className="hero-subtitle">
              I am an experienced Software Developer passionate about building robust, scalable, and visually stunning applications. From pixel-perfect frontends to powerful backends, I bring ideas to life.
            </motion.p>
            <motion.div variants={fadeIn} className="hero-buttons">
              <a href="#contact" className="btn btn-primary">Let's Talk</a>
              <a href="#projects" className="btn btn-outline">View Work</a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)' }}
          >
            <a href="#about" className="text-muted" style={{ animation: 'bounce 2s infinite' }}>
              <ChevronDown size={32} />
            </a>
          </motion.div>
        </section>

        {/* About & Skills Section */}
        <section className="section container" id="about">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">My <span>Expertise</span></h2>
            
            <div className="glass-card" style={{ marginBottom: '4rem' }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                I am a passionate Software Developer with a strong foundation in Computer Science Engineering (CGPA 8.17 from Chandigarh University). I thrive on solving complex problems and turning innovative concepts into reality using modern web technologies.
              </p>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
                With a robust background encompassing both frontend and backend development, I specialize in modern software architectures, ensuring seamless integration and high performance across all layers of the application.
              </p>
            </div>

            <div id="skills" style={{ marginTop: '4rem' }}>
              <h3 style={{ fontSize: '1.8rem', textAlign: 'center', marginBottom: '2rem' }}>Technical Skills</h3>
              <div className="marquee-container">
                <div className="marquee-content">
                  {["C", "C++", "Java", "Python", "C#", "HTML", "CSS", "JavaScript", "React", "SpringBoot", "Spring AI", "System Designing", "Unity", "AWS", "GitHub", "C", "C++", "Java", "Python", "C#", "HTML", "CSS", "JavaScript", "React", "SpringBoot", "Spring AI", "System Designing", "Unity", "AWS", "GitHub"].map((skill, index) => (
                    <div key={index} className="skill-pill">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section className="section container" id="experience">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeIn} className="section-title">Journey & <span>Education</span></motion.h2>
            
            <div className="timeline">
              {/* Job */}
              <motion.div variants={fadeIn} className="timeline-item glass-card" style={{ paddingLeft: '2rem', marginLeft: '30px' }}>
                <div className="timeline-dot" style={{ left: '-40px' }}></div>
                <span className="timeline-date">April 2024 – Present</span>
                <h3 className="timeline-role">Software Developer</h3>
                <div className="timeline-company">Virtualize Technologies Private Limited</div>
                <ul className="timeline-list">
                  <li>Developed and maintained complex logic ensuring high system reliability and immersive user experiences.</li>
                  <li>Collaborated with cross-functional teams to design and fine-tune innovative features, driving seamless integration.</li>
                  <li>Applied SOLID design principles to write scalable, maintainable code and robust architecture.</li>
                  <li>Enhanced overall performance through rigorous testing and incorporating direct user feedback.</li>
                </ul>
              </motion.div>

              {/* Graduation */}
              <motion.div variants={fadeIn} className="timeline-item glass-card" style={{ paddingLeft: '2rem', marginLeft: '30px' }}>
                <div className="timeline-dot" style={{ left: '-40px' }}></div>
                <span className="timeline-date">2020 – 2024</span>
                <h3 className="timeline-role">B.E in CSE (Big Data Analytics)</h3>
                <div className="timeline-company">Chandigarh University</div>
                <ul className="timeline-list">
                  <li>Graduated with an excellent CGPA of 8.17.</li>
                  <li>Specialized in Big Data Analytics, building strong foundations in software architecture, databases, and algorithms.</li>
                </ul>
              </motion.div>

              {/* 12th Grade */}
              <motion.div variants={fadeIn} className="timeline-item glass-card" style={{ paddingLeft: '2rem', marginLeft: '30px' }}>
                <div className="timeline-dot" style={{ left: '-40px' }}></div>
                <span className="timeline-date">2020</span>
                <h3 className="timeline-role">12th Grade (PCM)</h3>
                <div className="timeline-company">Green Wood Public School</div>
                <ul className="timeline-list">
                  <li>Scored 92.6% in Physics, Chemistry, and Mathematics.</li>
                </ul>
              </motion.div>

              {/* 10th Grade */}
              <motion.div variants={fadeIn} className="timeline-item glass-card" style={{ paddingLeft: '2rem', marginLeft: '30px' }}>
                <div className="timeline-dot" style={{ left: '-40px' }}></div>
                <span className="timeline-date">2018</span>
                <h3 className="timeline-role">10th Grade</h3>
                <div className="timeline-company">Green Wood Public School</div>
                <ul className="timeline-list">
                  <li>Scored 79.6% with a strong foundation in science and mathematics.</li>
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section className="section container" id="projects">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">Featured <span>Projects</span></h2>
            
            <div className="projects-grid">
              {loadingProjects ? (
                <p style={{ textAlign: 'center', width: '100%', gridColumn: '1 / -1', color: 'var(--text-muted)' }}>Loading projects from GitHub...</p>
              ) : githubProjects.length > 0 ? (
                githubProjects.map(repo => (
                  <div className="glass-card project-card" key={repo.id}>
                    <div className="project-content">
                      <h3 className="project-title" style={{ textTransform: 'capitalize' }}>{repo.name.replace(/[-_]/g, ' ')}</h3>
                      <p className="project-desc">
                        {repo.description || "A project from my GitHub portfolio. Click the links below to explore the code."}
                      </p>
                      <div className="project-tech">
                        {repo.language && <span className="tech-tag">{repo.language}</span>}
                        {repo.topics && repo.topics.slice(0, 4).map(topic => (
                          <span key={topic} className="tech-tag">{topic}</span>
                        ))}
                      </div>
                    </div>
                    <div className="project-links">
                      <a href={repo.html_url} target="_blank" rel="noreferrer" className="project-link" title="View Source"><Github size={20} /></a>
                      {repo.homepage && (
                        <a href={repo.homepage} target="_blank" rel="noreferrer" className="project-link" title="Live Demo"><ExternalLink size={20} /></a>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: 'center', width: '100%', gridColumn: '1 / -1', color: 'var(--text-muted)' }}>No public repositories found.</p>
              )}
            </div>
          </motion.div>
        </section>

        {/* LeetCode Section */}
        <section className="section container" id="leetcode">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">LeetCode <span>Activity</span></h2>
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {loadingLc ? (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading LeetCode stats...</p>
              ) : (
                <>
                  {/* Contest Stats */}
                  {lcContest && lcContest.contestParticipation && lcContest.contestParticipation.length > 0 && (
                    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', padding: '1.5rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '0.5rem', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      {(() => {
                        const history = lcContest.contestParticipation;
                        const latest = history[history.length - 1];
                        const previous = history.length > 1 ? history[history.length - 2] : null;
                        const diff = previous ? (latest.rating - previous.rating).toFixed(1) : 0;
                        const highest = Math.max(...history.map(c => c.rating)).toFixed(1);
                        
                        return (
                          <>
                            <div style={{ flex: 1, minWidth: '150px' }}>
                              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Contest Rating</p>
                              <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent-primary)' }}>
                                {Math.round(lcContest.contestRating)}
                              </div>
                            </div>
                            <div style={{ flex: 1, minWidth: '150px' }}>
                              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Highest Rating</p>
                              <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--text-light)', marginTop: '0.5rem' }}>
                                {Math.round(highest)}
                              </div>
                            </div>
                            <div style={{ flex: 1, minWidth: '150px' }}>
                              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Recent Change</p>
                              <div style={{ fontSize: '1.5rem', fontWeight: '600', color: diff > 0 ? '#10b981' : diff < 0 ? '#ef4444' : 'var(--text-light)', marginTop: '0.5rem' }}>
                                {diff > 0 ? '+' : ''}{diff}
                              </div>
                            </div>
                            <div style={{ flex: 1, minWidth: '150px' }}>
                              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Global Rank</p>
                              <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--text-light)', marginTop: '0.5rem' }}>
                                #{lcContest.contestGlobalRanking.toLocaleString()}
                              </div>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  )}

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                  
                  {/* Recent Submissions */}
                  <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Recent Submissions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {lcSubmissions.map((sub, idx) => (
                        <div key={idx} style={{ 
                          padding: '1rem', 
                          background: 'rgba(255, 255, 255, 0.02)', 
                          border: '1px solid rgba(255, 255, 255, 0.05)', 
                          borderRadius: '0.5rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}>
                          <div>
                            <div style={{ fontWeight: '500', color: 'var(--text-light)', marginBottom: '0.25rem' }}>{sub.title}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                              {new Date(sub.timestamp * 1000).toLocaleDateString()} • {sub.lang}
                            </div>
                          </div>
                          <div style={{ 
                            fontSize: '0.85rem', 
                            fontWeight: '600', 
                            color: sub.statusDisplay === 'Accepted' ? '#10b981' : '#ef4444',
                            background: sub.statusDisplay === 'Accepted' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px'
                          }}>
                            {sub.statusDisplay}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: '1.5rem' }}>
                      <a href="https://leetcode.com/u/resilient_amar07/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                        <ExternalLink size={16} /> View Profile
                      </a>
                    </div>
                  </div>

                  {/* Activity Graph */}
                  <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>30-Day Activity Graph</h3>
                    <div style={{ 
                      display: 'flex', 
                      gap: '8px', 
                      flexWrap: 'wrap',
                      background: 'rgba(255, 255, 255, 0.02)',
                      padding: '1.5rem',
                      borderRadius: '0.5rem',
                      border: '1px solid rgba(255, 255, 255, 0.05)'
                    }}>
                      {(() => {
                        const calByDate = {};
                        if (lcCalendar) {
                          Object.entries(lcCalendar).forEach(([ts, count]) => {
                            const d = new Date(parseInt(ts) * 1000);
                            calByDate[d.toISOString().split('T')[0]] = count;
                          });
                        }

                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        const days = [];
                        for (let i = 29; i >= 0; i--) {
                          const d = new Date(today);
                          d.setDate(d.getDate() - i);
                          days.push(d);
                        }

                        return days.map((day, idx) => {
                          const dateStr = day.toISOString().split('T')[0];
                          const count = calByDate[dateStr] || 0;
                          
                          let bg = 'rgba(255, 255, 255, 0.05)';
                          if (count > 0) bg = 'rgba(0, 242, 254, 0.3)';
                          if (count > 2) bg = 'rgba(0, 242, 254, 0.6)';
                          if (count > 4) bg = 'rgba(0, 242, 254, 1)';

                          return (
                            <div 
                              key={idx}
                              title={`${count} submissions on ${dateStr}`}
                              style={{
                                width: '22px',
                                height: '22px',
                                backgroundColor: bg,
                                borderRadius: '4px',
                                transition: 'transform 0.2s ease',
                                cursor: 'pointer'
                              }}
                              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            />
                          );
                        });
                      })()}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <span>Less</span>
                      <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(255, 255, 255, 0.05)' }}></div>
                      <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(0, 242, 254, 0.3)' }}></div>
                      <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(0, 242, 254, 0.6)' }}></div>
                      <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(0, 242, 254, 1)' }}></div>
                      <span>More</span>
                    </div>
                  </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section className="section container" id="contact">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="glass-card">
              <div className="contact-grid">
                <div className="contact-info">
                  <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Get In <span>Touch</span></h2>
                  <p>
                    I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions. Feel free to reach out!
                  </p>
                  <div className="contact-links" style={{ marginTop: '2rem' }}>
                    <a href="mailto:amar007sandhu@gmail.com" className="contact-link-item">
                      <Mail className="contact-icon" /> amar007sandhu@gmail.com
                    </a>
                    <div className="contact-link-item">
                      <Phone className="contact-icon" /> +91-6398513203
                    </div>
                    <div className="contact-link-item">
                      <MapPin className="contact-icon" /> U.S.Nagar, Uttarakhand
                    </div>
                  </div>
                </div>
                
                <div className="contact-socials" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', justifyContent: 'center' }}>
                  <a href="https://www.linkedin.com/in/amarpreet-singh-5229521bb/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                    <Linkedin size={20} /> Connect on LinkedIn
                  </a>
                  <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                    <Github size={20} /> View GitHub Profile
                  </a>
                  <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <p>Competitive Programming:</p>
                    <p style={{ marginTop: '0.5rem' }}>450+ LeetCode (1600+ rating)</p>
                    <p>4★ SQL & CPP on HackerRank</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer style={{ padding: '2rem 0', textAlign: 'center', borderTop: '1px solid var(--card-border)', marginTop: '4rem' }}>
        <p style={{ color: 'var(--text-muted)' }}>© {new Date().getFullYear()} Amarpreet Singh. All rights reserved.</p>
      </footer>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-20px); }
          60% { transform: translateY(-10px); }
        }
      `}} />
    </>
  );
}

export default App;
