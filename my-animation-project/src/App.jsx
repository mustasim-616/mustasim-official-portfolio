import React, { useState } from 'react';
import LiquidEther from './LiquidEther';
import PillNav from './PillNav';
import ProfileCard from './ProfileCard'; 
import MagicBento from './MagicBento';
import TargetCursor from './TargetCursor';
import ChromaGrid from './ChromaGrid'; // Import the new component

function App() {
  const [isContactHovered, setIsContactHovered] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <div style={{ width: '100vw', minHeight: '100vh', backgroundColor: '#000', color: 'white', overflowX: 'hidden' }}>
      
      {/* 1. TARGET CURSOR */}
      <TargetCursor targetSelector=".cursor-target" hideDefaultCursor={false} />

      {/* 2. THE NAV FIX */}
      <div style={{ 
        position: 'fixed', 
        top: '4px', 
        left: 0, 
        right: 0, 
        zIndex: 1000, 
        display: 'flex', 
        justifyContent: 'center',
        pointerEvents: 'none' 
      }}>
        <div style={{ pointerEvents: 'auto' }}>
          <PillNav items={navItems} logo="https://api.dicebear.com/7.x/bottts/svg?seed=Felix" />
        </div>
      </div>

      {/* 3. BACKGROUND */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 1 }}>
        <LiquidEther />
      </div>

      {/* 4. CONTENT */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        
        {/* HERO SECTION */}
        <section id="home" style={{ height: '100vh', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 10%', marginTop: '40px' }}>
          <div style={{ maxWidth: '450px' }}>
            <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '20px' }}>
              Hello, I'm <br/> Mustasim Ahmad
            </h1>
            <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>
              Creative Developer building interactive web experiences.
            </p>
          </div>
          <div style={{ transform: 'scale(0.9)', transformOrigin: 'right center' }}>
            <ProfileCard 
              name="Mustasim Ahmad"
              title="Creative Developer"
              handle="thugs_nation"
              avatarUrl="https://i.postimg.cc/FsGsMw6c/622385864-17995438523909105-8163689493927307033-n.jpg"
            />
          </div>
        </section>

        {/* PROJECTS SECTION - ChromaGrid Integrated Here */}
        <section id="projects" style={{ minHeight: '100vh', padding: '100px 10%' }}>
           <h2 style={{ fontSize: '3.5rem', marginBottom: '50px' }}>My Projects</h2>
           <div style={{ 
             border: '1px solid rgba(255,255,255,0.1)', 
             borderRadius: '24px', 
             background: 'rgba(0,0,0,0.5)',
             backdropFilter: 'blur(10px)',
             overflow: 'hidden'
           }}>
             <ChromaGrid 
               columns={3} 
               rows={2} 
               radius={350} 
               damping={0.4} 
             />
           </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" style={{ minHeight: '100vh', padding: '100px 10%' }}>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '50px' }}>Technical Skills</h2>
          <MagicBento glowColor="132, 0, 255" />
        </section>

        {/* CONTACT SECTION */}
        <section 
          id="contact" 
          onMouseEnter={() => {
            setIsContactHovered(true);
            document.body.classList.add('cursor-active');
          }}
          onMouseLeave={() => {
            setIsContactHovered(false);
            document.body.classList.remove('cursor-active');
          }}
          style={{ minHeight: '80vh', padding: '150px 10%', textAlign: 'center' }}
        >
          <h2 style={{ fontSize: '4rem', marginBottom: '20px' }}>Let's Connect</h2>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '40px' }}>
            <a href="https://instagram.com/thugs_nation" target="_blank" rel="noreferrer" className="cursor-target contact-btn">Instagram</a>
            <a href="https://wa.me/YOUR_NUMBER" target="_blank" rel="noreferrer" className="cursor-target contact-btn">WhatsApp</a>
            <a href="mailto:your@email.com" className="cursor-target contact-btn">Email</a>
            <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="cursor-target contact-btn">LinkedIn</a>
          </div>
        </section>

        <footer style={{ padding: '60px 10%', textAlign: 'center', opacity: 0.2 }}>
          <p>© {new Date().getFullYear()} Mustasim Ahmad</p>
        </footer>

      </div>
    </div>
  );
}

export default App;