import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FaGithub, FaLinkedin, FaInstagram, FaEnvelope
} from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { profile } from '../data/profile'
import './Contact.css'

const socialLinks = [
  {
    name: 'GitHub',
    handle: '@masterharry9889',
    href: profile.socials.github,
    icon: FaGithub,
    color: 'var(--text-primary)',
    desc: 'Check out my code & open-source projects',
  },
  {
    name: 'LinkedIn',
    handle: 'Aniket Verma',
    href: profile.socials.linkedin,
    icon: FaLinkedin,
    color: '#0a66c2',
    desc: 'Connect professionally & see my resume',
  },
  {
    name: 'X (Twitter)',
    handle: '@HniketVerm1408',
    href: profile.socials.twitter,
    icon: FaXTwitter,
    color: 'var(--text-primary)',
    desc: 'Follow my tech thoughts & updates',
  },
  {
    name: 'Instagram',
    handle: '@tanoshi_harsh',
    href: profile.socials.instagram,
    icon: FaInstagram,
    color: '#e1306c',
    desc: 'See my life beyond the code',
  },
  {
    name: 'Email',
    handle: 'aniketverma1408@gmail.com',
    href: profile.socials.email,
    icon: FaEnvelope,
    color: '#EA4335',
    desc: 'Drop me a message — always open to collaborate',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" ref={ref} className="contact-section">
      <div className="section-container">
        <div className="contact-header">
          <motion.span
            className="section-tag label-sm"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >
            04 // CONTACT
          </motion.span>
          <motion.h2
            className="headline-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Let&apos;s Connect
          </motion.h2>
          <motion.p
            className="contact-subtitle body-lg"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Whether it&apos;s a project, collaboration, or just a hello — I&apos;m always excited to connect with fellow creators and engineers.
          </motion.p>
        </div>

        <div className="contact-grid">
          {socialLinks.map((link, i) => {
            const Icon = link.icon
            return (
              <motion.a
                key={link.name}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                className="contact-card glass"
                style={{ '--icon-color': link.color }}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              >
                <div className="contact-card-icon">
                  <Icon size={24} />
                </div>
                <div className="contact-card-body">
                  <h3 className="label-md">{link.name}</h3>
                  <span className="contact-card-handle label-sm">{link.handle}</span>
                  <p className="contact-card-desc">{link.desc}</p>
                </div>
              </motion.a>
            )
          })}
        </div>

        <motion.footer
          className="site-footer"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="label-sm">Designed & Built by Aniket Verma · 2026</p>
        </motion.footer>
      </div>
    </section>
  )
}
