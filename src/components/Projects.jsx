import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { projects } from '../data/projects'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import GLBViewer from './GLBViewer'
import './Projects.css'

function ProjectPlate({ project, index, isGithub = false }) {
  const [zoomed, setZoomed] = useState(false)
  const plateRef = useRef(null)
  const inView = useInView(plateRef, { once: true, margin: '-50px' })

  const handleInspect = () => {
    setZoomed(!zoomed)
  }

  return (
    <motion.div 
      ref={plateRef}
      className={`project-plate ${zoomed ? 'project-plate--zoomed' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onClick={handleInspect}
    >
      <div className="plate-content">
        <div className="plate-header">
          {isGithub && <FaGithub className="plate-icon" />}
          <h3 className="headline-md">{project.name.replace(/_/g, ' ').replace(/-/g, ' ')}</h3>
        </div>
        <p className="body-md plate-desc">{project.description}</p>
        
        <div className="plate-footer">
          <div className="plate-tags">
            {(project.tags || []).slice(0, 3).map(tag => (
              <span key={tag} className="plate-tag label-sm">{tag}</span>
            ))}
            {isGithub && project.language && (
              <span className="plate-tag label-sm">{project.language}</span>
            )}
          </div>
          <a 
            href={project.html_url || project.link} 
            target="_blank" 
            rel="noreferrer" 
            className="plate-link"
            onClick={(e) => e.stopPropagation()} 
          >
            <FaExternalLinkAlt size={14} />
          </a>
        </div>
      </div>
      {zoomed && <div className="plate-overlay" onClick={handleInspect} />}
    </motion.div>
  )
}

export default function Projects() {
  const { repos, loading } = useGitHubRepos()
  const displayRepos = repos.filter(r => r.name !== 'masterharry9889').slice(0, 6)

  return (
    <section id="projects" className="projects-section">
      <div className="projects-model-container">
        <GLBViewer url="/old_computers.glb" scale={0.8} position={[0, -1, 0]} preset="apartment" ambientIntensity={0.5} dirIntensity={1.5} />
      </div>

      <div className="section-container">
        <div className="projects-header">
          <span className="section-tag label-sm">01 // PROJECT ARCHIVE</span>
          <h2 className="display-xl">Selected Works</h2>
        </div>

        <div className="plates-grid">
          {projects.map((proj, i) => (
            <ProjectPlate key={proj.id} project={proj} index={i} />
          ))}
        </div>

        <div className="projects-header" style={{ marginTop: '120px' }}>
          <span className="section-tag label-sm">02 // OPEN SOURCE</span>
          <h2 className="headline-lg">GitHub Experiments</h2>
        </div>

        <div className="plates-grid plates-grid--secondary">
          {loading ? (
            <p>Loading repositories...</p>
          ) : (
            displayRepos.map((repo, i) => (
              <ProjectPlate key={repo.id} project={{...repo, tags: []}} index={i} isGithub={true} />
            ))
          )}
        </div>
      </div>
    </section>
  )
}
