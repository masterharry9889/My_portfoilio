import React, { useState, useEffect, useRef } from 'react';
import { profile } from '../data/profile';
import './BestsellersBookShowcase.css';

export default function BestsellersBookShowcase() {
  const [activeBook, setActiveBook] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current || activeBook) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate relative position (-1 to 1) based on container
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMousePos({ x: x * 20, y: y * 20 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [activeBook]);

  // Book Data
  const books = [
    {
      id: 'bio',
      kicker: 'Volume I',
      title: 'Biography',
      subtitle: 'The Story So Far',
      footer: 'Origin',
      theme: '#31291e',
      cover: '#cfb584',
      style: { '--x': '23.2%', '--y': '40.5%', '--w': 'min(30.5vw, 435px)', '--r': '-8deg', '--yaw': '-7deg', zIndex: 1 },
      content: (
        <div className="doc-section">
          <p className="detail-description">{profile.bio}</p>
          <br/>
          <p className="detail-description">{profile.bio2}</p>
        </div>
      )
    },
    {
      id: 'skills',
      kicker: 'Volume II',
      title: 'Expertise',
      subtitle: 'Tools & Technologies',
      footer: 'Capabilities',
      theme: '#4b281a',
      cover: '#a96346',
      style: { '--x': '50%', '--y': '32.2%', '--w': 'min(33vw, 470px)', '--r': '0.8deg', '--yaw': '-3deg', zIndex: 3 },
      content: (
        <div className="doc-section">
          <h4 className="doc-label">Technical Skills</h4>
          <ul className="doc-steps">
            {profile.skills.map((skill, i) => (
              <li key={i}>
                <div className="doc-step-copy">
                  <strong>{skill.name}</strong>
                  <div className="skill-bar-container">
                    <div className="skill-bar-fill" style={{ width: `${skill.level}%`, background: skill.color }}></div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: 'edu',
      kicker: 'Volume III',
      title: 'Journey',
      subtitle: 'Education & Interests',
      footer: 'Growth',
      theme: '#293024',
      cover: '#5f684f',
      style: { '--x': '77%', '--y': '42%', '--w': 'min(30.5vw, 435px)', '--r': '8deg', '--yaw': '7deg', zIndex: 2 },
      content: (
        <div className="doc-section">
          <h4 className="doc-label">Education</h4>
          <div className="prompt-block">
            <code>
              {profile.education.degree}<br/>
              {profile.education.field}<br/>
              {profile.education.institution}<br/>
              {profile.education.year}
            </code>
          </div>
          
          <h4 className="doc-label" style={{ marginTop: '32px' }}>Interests</h4>
          <ul className="doc-steps">
            {profile.interests.map((interest, i) => (
              <li key={i}>
                <div className="doc-step-copy">
                  <span>{interest}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )
    }
  ];

  const activeData = books.find(b => b.id === activeBook);

  return (
    <div 
      className={`bestsellers-showcase ${activeBook ? 'mode-detail' : ''}`} 
      ref={containerRef}
      style={{ '--mx': `${mousePos.x}px`, '--my': `${mousePos.y}px` }}
    >
      <div className="stage">
        
        <h2 className="hero-word">Field Manuals</h2>

        <div className="gallery">
          {books.map((book) => (
            <button 
              key={book.id}
              className="book-card" 
              style={book.style}
              data-hovered={activeBook === book.id}
              onClick={() => setActiveBook(book.id)}
            >
              <span className="book">
                <span className="book-shadow"></span>
                <span className="book-back" style={{ backgroundColor: book.cover }}></span>
                <span className="page-block"></span>
                <span className="page-fan"><i></i><i></i><i></i><i></i></span>
                <span className="front-cover" style={{ backgroundColor: book.cover }}>
                  <span className="cover-copy" style={{ '--cover-ink': book.theme }}>
                    <span className="cover-kicker">{book.kicker}</span>
                    <span className="cover-title">{book.title}</span>
                    <span className="cover-subtitle">{book.subtitle}</span>
                    <span className="cover-footer">{book.footer}</span>
                  </span>
                </span>
              </span>
              <span className="open-badge">Open</span>
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        <aside className="detail-panel" aria-hidden={!activeBook} inert={activeBook ? undefined : "true"}>
          {activeData && (
            <div className="detail-scroll">
              <h3 className="detail-title">{activeData.title}</h3>
              {activeData.content}
            </div>
          )}
        </aside>

        {/* Close Button */}
        <button 
          className="close-button" 
          onClick={() => setActiveBook(null)}
          aria-label="Close detail view"
          inert={activeBook ? undefined : "true"}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"></path></svg>
        </button>

      </div>
    </div>
  );
}
