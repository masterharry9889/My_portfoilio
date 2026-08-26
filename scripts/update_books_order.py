import re

jsx_path = 'd:/My Portfolio/My_portfoilio/src/components/BestsellersBookShowcase.jsx'

with open(jsx_path, 'r', encoding='utf-8') as f:
    jsx = f.read()

# Reorder the books array
# The old order was: bio, skills, contact
# New order: skills, bio, contact

books_replacement = """  const books = [
    {
      id: 'skills',
      kicker: 'Volume I',
      title: 'Skills',
      subtitle: 'Tools & Technologies',
      footer: 'Capabilities',
      theme: '#4b281a',
      cover: '#a96346',
      style: { '--x': '23.2%', '--y': '40.5%', '--w': 'min(30.5vw, 435px)', '--r': '-8deg', '--yaw': '-7deg', zIndex: 1 },
      content: (
        <div className="bb-doc-section">
          <h4 className="bb-doc-label">Technical Skills</h4>
          <ul className="bb-doc-steps">
            {profile.skills.map((skill, i) => (
              <li key={i}>
                <div className="bb-doc-step-copy">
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
      id: 'bio',
      kicker: 'Volume II',
      title: 'Biography',
      subtitle: 'The Story So Far',
      footer: 'Origin',
      theme: '#31291e',
      cover: '#cfb584',
      style: { '--x': '50%', '--y': '32.2%', '--w': 'min(33vw, 470px)', '--r': '0.8deg', '--yaw': '-3deg', zIndex: 3 },
      content: (
        <div className="bb-doc-section">
          <p className="bb-detail-description">{profile.bio}</p>
          <br/>
          <p className="bb-detail-description">{profile.bio2}</p>
        </div>
      )
    },
    {
      id: 'contact',
      kicker: 'Volume III',
      title: 'Contact',
      subtitle: 'Get in Touch',
      footer: 'Connect',
      theme: '#293024',
      cover: '#5f684f',
      style: { '--x': '77%', '--y': '42%', '--w': 'min(30.5vw, 435px)', '--r': '8deg', '--yaw': '7deg', zIndex: 2 },
      content: (
        <div className="bb-doc-section">
          <h4 className="bb-doc-label">Reach Out</h4>
          <div className="prompt-block" style={{ marginTop: '16px', padding: '16px', background: 'rgba(0,0,0,0.1)', borderRadius: '8px' }}>
            <p><strong>Email:</strong> <a href={profile.socials.email} style={{ color: 'var(--text)' }}>{profile.socials.email.replace('mailto:', '')}</a></p>
          </div>
          
          <h4 className="bb-doc-label" style={{ marginTop: '32px' }}>Social Profiles</h4>
          <ul className="bb-doc-steps">
            <li><div className="bb-doc-step-copy"><a href={profile.socials.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text)', textDecoration: 'none' }}><strong>GitHub</strong> - @masterharry9889</a></div></li>
            <li><div className="bb-doc-step-copy"><a href={profile.socials.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text)', textDecoration: 'none' }}><strong>LinkedIn</strong> - Aniket Verma</a></div></li>
            <li><div className="bb-doc-step-copy"><a href={profile.socials.twitter} target="_blank" rel="noreferrer" style={{ color: 'var(--text)', textDecoration: 'none' }}><strong>Twitter/X</strong></a></div></li>
          </ul>
        </div>
      )
    }
  ];"""

jsx = re.sub(r'const books = \[.*?\];', books_replacement, jsx, flags=re.DOTALL)

with open(jsx_path, 'w', encoding='utf-8') as f:
    f.write(jsx)

print("Updated book order.")
