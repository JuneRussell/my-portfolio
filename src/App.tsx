import { useState, useEffect } from 'react'

// Import profile image
import patrisImg from './assets/432daec1-fa9c-4b20-b818-d4a0c71610d0.png'

// Import EcoSort project images
import eco1 from './assets/EcoSort/294d91d9-6fa5-46e9-8230-9fcc21fd97c0.jpg'
import eco2 from './assets/EcoSort/Screenshot 2026-07-11 165240.png'
import eco3 from './assets/EcoSort/Screenshot 2026-07-11 165250.png'
import eco4 from './assets/EcoSort/Screenshot 2026-07-11 165300.png'
import eco5 from './assets/EcoSort/Screenshot 2026-07-11 165309.png'
import eco6 from './assets/EcoSort/Screenshot 2026-07-11 165318.png'

// Import Pharmacy Management project images
import pharm1 from './assets/Pharmacy Management/Screenshot 2026-07-11 170213.png'
import pharm2 from './assets/Pharmacy Management/Screenshot 2026-07-11 170226.png'
import pharm3 from './assets/Pharmacy Management/Screenshot 2026-07-11 170234.png'
import pharm4 from './assets/Pharmacy Management/Screenshot 2026-07-11 170243.png'
import pharm5 from './assets/Pharmacy Management/Screenshot 2026-07-11 170330.png'
import pharm6 from './assets/Pharmacy Management/Screenshot 2026-07-11 170344.png'
import pharm7 from './assets/Pharmacy Management/Screenshot 2026-07-11 170402.png'
import pharm8 from './assets/Pharmacy Management/Screenshot 2026-07-11 170413.png'

// Import RoomLink project images
import room1 from './assets/RoomLink/Screenshot 2026-07-11 165744.png'
import room2 from './assets/RoomLink/Screenshot 2026-07-11 165755.png'
import room3 from './assets/RoomLink/Screenshot 2026-07-11 165804.png'
import room4 from './assets/RoomLink/Screenshot 2026-07-11 165813.png'
import room5 from './assets/RoomLink/Screenshot 2026-07-11 165822.png'
import room6 from './assets/RoomLink/Screenshot 2026-07-11 165831.png'
import room7 from './assets/RoomLink/Screenshot 2026-07-11 165847.png'
import room8 from './assets/RoomLink/Screenshot 2026-07-11 165856.png'
import room9 from './assets/RoomLink/Screenshot 2026-07-11 165905.png'
import room10 from './assets/RoomLink/Screenshot 2026-07-11 165915.png'
import room11 from './assets/RoomLink/Screenshot 2026-07-11 165925.png'
import room12 from './assets/RoomLink/Screenshot 2026-07-11 165936.png'
import room13 from './assets/RoomLink/Screenshot 2026-07-11 165944.png'
import ciscoCertImg from './assets/Screenshot 2026-07-17 114746.png'

import './App.css'

interface Slide {
  image: string;
  caption: string;
}

interface Project {
  id: number;
  title: string;
  category: string;
  desc: string;
  longDesc: string;
  tech: string[];
  features: string[];
  insights: string;
  slides: Slide[];
}

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0)
  const [activeCertImage, setActiveCertImage] = useState<string | null>(null)
  
  // Contact Form State
  const [formName, setFormName] = useState('')
  const [formEmail, setFormEmail] = useState('')
  const [formMessage, setFormMessage] = useState('')
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Actual projects data
  const projects: Project[] = [
    {
      id: 1,
      title: "EcoSort - Waste Segregation Companion",
      category: "React Native Mobile App",
      desc: "An interactive mobile helper classifying materials and mapping segregation practices for communities.",
      longDesc: "EcoSort is a mobile application developed in React Native designed to assist individuals and local communities in practicing correct waste segregation. The application provides instant classification guides for biodegradable, recyclable, and hazardous garbage materials, aiming to raise environmental awareness and streamline waste disposal protocols.",
      tech: ["React Native", "Expo", "JavaScript (ES6)", "AsyncStorage", "Vector Icons"],
      features: [
        "Interactive waste category encyclopedia (Biodegradable, Non-biodegradable, Recyclable, Special Waste)",
        "Step-by-step segregation and cleaning guides for glass, paper, and metal",
        "Disposal schedule checker and custom trash pickup reminders",
        "User profile tracker showing eco-points and community recycling status logs"
      ],
      insights: "Organized a lightweight database catalog matching common household products to segregation bins. Used React Native's AsyncStorage to enable offline access to material guides, ensuring usability even without internet connections.",
      slides: [
        { image: eco1, caption: "User onboarding screen presenting the EcoSort application vision." },
        { image: eco2, caption: "Main dashboard menu featuring waste category tiles and community statistics." },
        { image: eco3, caption: "Detailed waste segregation guidelines explaining biodegradable recycling codes." },
        { image: eco4, caption: "Visual instructions for cleaning and prep steps prior to recyclable waste disposals." },
        { image: eco5, caption: "Collection schedule calendar highlighting local garbage truck routes." },
        { image: eco6, caption: "User eco-profile summary listing logged sorting activities and local scores." }
      ]
    },
    {
      id: 2,
      title: "Pharmacy Management & POS System",
      category: "Laravel & PHP Web App",
      desc: "A comprehensive point-of-sale and database stock tracking panel auditing drug batches and sales logs.",
      longDesc: "A complete business platform designed for local pharmacy stores. It integrates inventory audits, batch tracking (with expiration warning flags), supplier tracking, and a Point of Sale (POS) checkout terminal. This system ensures pharmacy administrators maintain full oversight of shelf stocks and daily sales records.",
      tech: ["Laravel Framework", "PHP 8.x", "MySQL Database", "Blade Templates", "Session Storage"],
      features: [
        "POS checkout cart system dynamically generating print-ready sale transactions",
        "Low-stock audits flagging medicines that need urgent vendor restocks",
        "Batch and expiry checker highlighting drugs nearing expiration thresholds",
        "Comprehensive sales analytics reporting daily margins, profits, and fast-moving stocks"
      ],
      insights: "Designed relation databases using primary key linkages and custom indexing to accelerate monthly transactions search queries. Built event observers to automatically reduce batch quantity states upon successful POS customer checkouts.",
      slides: [
        { image: pharm1, caption: "Executive dashboard displaying daily revenue charts and inventory warnings." },
        { image: pharm2, caption: "Inventory list database outlining product stocks, pricing, and active status." },
        { image: pharm3, caption: "Medicine batch entry interface configuring drug formulas and supplier links." },
        { image: pharm4, caption: "Point of Sale checkout counter with item sliders, calculations, and submit triggers." },
        { image: pharm5, caption: "Sales invoice ledger detailing individual transactions and discount summaries." },
        { image: pharm6, caption: "Supplier profiles tracker detailing vendor credentials and procurement histories." },
        { image: pharm7, caption: "Low-stock indicator panel suggesting reorder quantities and auto-generating lists." },
        { image: pharm8, caption: "Drug expiry analytics presenting critical warning schedules for specific batches." }
      ]
    },
    {
      id: 3,
      title: "RoomLink - Boarding House & Bed Finder",
      category: "React Native & Laravel Full-Stack",
      desc: "A locator and booking platform connecting boarding house owners with students seeking rooms.",
      longDesc: "RoomLink is a full-stack project built to coordinate room rentals for college students in Davao del Norte. It combines a mobile locator app for renters to browse and reserve boarding rooms with a web administrative panel for property owners to audit bed occupancies, upload rooms, and register monthly rent payments.",
      tech: ["React Native", "Laravel API", "PHP", "MySQL", "Interactive Maps", "File Storage"],
      features: [
        "Location-focused search filter mapping rooms, amenities, prices, and room capacities",
        "Online booking reservation flow registering student tenancy requests",
        "Landlord room-listing manager with price, room description, and photo editors",
        "Tenant payment logging ledger managing monthly rents, water, and power dues"
      ],
      insights: "Mapped rental states using state tables to prevent booking collisions on room slots. Constructed API layers utilizing JSON response formats to synchronize student reservations instantly with the landlord's desktop panel.",
      slides: [
        { image: room1, caption: "Student search landing page displaying available boarding houses near the college." },
        { image: room2, caption: "Advanced search panel filtering by price ranges, occupant rules, and amenities." },
        { image: room3, caption: "Room layout view highlighting current bed vacancies, price cards, and guidelines." },
        { image: room4, caption: "Interactive locator map showing coordinates and distances to campus departments." },
        { image: room5, caption: "Property owner admin center summarizing total occupants and pending rent receipts." },
        { image: room6, caption: "Room configuration template allowing landlords to upload photos and modify details." },
        { image: room7, caption: "Student reservation summary details screen preparing check-in agreements." },
        { image: room8, caption: "Tenant roster database logging active contracts, contact details, and dates." },
        { image: room9, caption: "Utility logging ledger calculating active electricity and water consumption fees." },
        { image: room10, caption: "Direct messaging thread allowing communication between boarders and house owners." },
        { image: room11, caption: "Notification alerts feed notifying occupants of upcoming rent deadlines." },
        { image: room12, caption: "User profile settings screen managing verified IDs and login credentials." },
        { image: room13, caption: "Frequently Asked Questions (FAQ) support panel explaining locator features." }
      ]
    }
  ]

  interface Certification {
    id: number;
    title: string;
    issuer: string;
    date: string;
    skills: string[];
    image?: string;
  }

  const certifications: Certification[] = [
    {
      id: 1,
      title: "CCNA: Switching, Routing, and Wireless Essentials",
      issuer: "Cisco Networking Academy • Davao del Norte State College",
      date: "November 21, 2025",
      skills: ["Routing & Switching", "Wireless Networks", "VLANs & Security"],
      image: ciscoCertImg
    }
  ]

  const openModal = (project: Project) => {
    setSelectedProject(project)
    setCurrentSlideIndex(0)
  }

  const closeModal = () => {
    setSelectedProject(null)
  }

  const nextSlide = () => {
    if (!selectedProject) return
    setCurrentSlideIndex((prev) => (prev + 1) % selectedProject.slides.length)
  }

  const prevSlide = () => {
    if (!selectedProject) return
    setCurrentSlideIndex((prev) => (prev - 1 + selectedProject.slides.length) % selectedProject.slides.length)
  }

  // Keyboard navigation & modal close
  useEffect(() => {
    if (!selectedProject) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
      } else if (e.key === 'ArrowRight') {
        setCurrentSlideIndex((prev) => (prev + 1) % selectedProject.slides.length)
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlideIndex((prev) => (prev - 1 + selectedProject.slides.length) % selectedProject.slides.length)
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject])

  // Manage background scroll lock
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
      closeModal()
    }
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formName || !formEmail || !formMessage) return
    
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setFormSubmitted(true)
      setFormName('')
      setFormEmail('')
      setFormMessage('')
      
      // Auto-dismiss success notification
      setTimeout(() => {
        setFormSubmitted(false)
      }, 5000)
    }, 1200)
  }

  return (
    <>
      {/* Navigation Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            J R N P<span>.</span>
          </div>
          <nav>
            <ul className="nav-links">
              <li><a href="#work">Work</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#certifications">Certifications</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <div className="header-right">
            <a href="#contact" className="btn-talk">Let's Talk</a>
            <a href="https://github.com/JuneRussell" target="_blank" rel="noopener noreferrer" className="github-header-link">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
              <span>JuneRussell</span>
            </a>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section" id="about">
          <div className="hero-content">
            <div className="badge">
              DNSC BSIT-4D • Undergraduate & System Analyst
            </div>
            <h1 className="hero-title">
              Designing systems with technical precision.
            </h1>
            <p className="hero-bio">
              June Russell N. Patris is a builder, experience earner, and systems analyst currently in his 4th year (BSIT-4D) at <strong>Davao del Norte State College</strong>. Focused on crafting clean database schemas and seamless mobile designs using PHP/Laravel and React Native.
            </p>
            <div className="hero-actions">
              <a href="#work" className="btn-primary">
                View Work 
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
              </a>
              <a href="#contact" className="btn-secondary">
                Get in touch <span>→</span>
              </a>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="image-frame-decoration"></div>
            <div className="hero-image-wrapper">
              <img 
                src={patrisImg} 
                alt="June Russell N. Patris" 
                className="hero-photo"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-value">DNSC<span>.</span></div>
              <div className="stat-label">4th Year Student (BSIT-4D)</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">Laravel<span>+</span></div>
              <div className="stat-label">PHP MVC & Backend API</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">Native<span>.</span></div>
              <div className="stat-label">React Native Client Apps</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">Analyst<span>.</span></div>
              <div className="stat-label">UML, ERD & System Flows</div>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section className="projects-section" id="work">
          <div className="section-header">
            <div>
              <div className="section-subtitle">Selected Work</div>
              <h2 className="section-title">Practical Project Portfolios</h2>
            </div>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="project-card"
                onClick={() => openModal(project)}
              >
                <div className="project-card-image">
                  <img src={project.slides[0].image} alt={project.title} />
                </div>
                <div className="project-card-content">
                  <div className="project-card-tech">{project.category}</div>
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">{project.desc}</p>
                  <div className="project-card-link">
                    Explore Details <span>→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Design & Tech Synergy */}
        <section className="synergy-section" id="services">
          <div className="synergy-container">
            <div className="synergy-header">
              <div className="section-subtitle">Core Expertise</div>
              <h2 className="section-title">Design & Tech Synergy</h2>
            </div>

            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>
                </div>
                <h3 className="service-title">Systems Analysis</h3>
                <p className="service-desc">
                  Structuring entity designs, data flows, and workflow diagrams. Mapping user requirements into solid data pipelines.
                </p>
              </div>

              <div className="service-card">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                </div>
                <h3 className="service-title">Laravel & PHP Dev</h3>
                <p className="service-desc">
                  Building backend endpoints and secure admin control templates with Laravel frameworks, custom middlewares, and ORMs.
                </p>
              </div>

              <div className="service-card">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
                </div>
                <h3 className="service-title">React Native Apps</h3>
                <p className="service-desc">
                  Creating responsive, hybrid applications. Structuring clean layouts and state components with async data storage.
                </p>
              </div>

              <div className="service-card">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6"/></svg>
                </div>
                <h3 className="service-title">Database Design</h3>
                <p className="service-desc">
                  Designing relational layouts (MySQL/PostgreSQL), schema optimization, relational integrity, and index structures.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="certifications-section" id="certifications">
          <div className="section-header">
            <div>
              <div className="section-subtitle">Credentials & Achievements</div>
              <h2 className="section-title">Professional Certifications</h2>
            </div>
          </div>

          <div className="certifications-grid">
            {certifications.map((cert) => (
              <div 
                key={cert.id} 
                className={`cert-card ${cert.image ? 'has-image' : ''}`}
                onClick={() => cert.image && setActiveCertImage(cert.image)}
                style={cert.image ? { cursor: 'pointer' } : undefined}
              >
                <div className="cert-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                </div>
                <div className="cert-content">
                  <span className="cert-date">{cert.date}</span>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  
                  {cert.image && (
                    <div className="cert-view-badge">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '0.25rem' }}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                      View Certificate
                    </div>
                  )}
                  
                  <div className="cert-skills">
                    {cert.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section" id="contact">
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Let's build something together.</h3>
              <p>
                Interested in collaboration or project building? I am actively taking on projects to build professional experience. Reach out, and let's turn designs into functional code.
              </p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <div className="detail-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </div>
                  <div className="detail-content">
                    <h5>Email</h5>
                    <p>junerussellpatris@gmail.com</p>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="detail-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div className="detail-content">
                    <h5>Location</h5>
                    <p>Davao del Norte, Philippines</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Container */}
            <div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <input 
                    type="text" 
                    id="name" 
                    className="form-input" 
                    placeholder=" " 
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                  />
                  <label htmlFor="name" className="form-label">Your Name</label>
                </div>

                <div className="form-group">
                  <input 
                    type="email" 
                    id="email" 
                    className="form-input" 
                    placeholder=" " 
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                  />
                  <label htmlFor="email" className="form-label">Email Address</label>
                </div>

                <div className="form-group">
                  <textarea 
                    id="message" 
                    className="form-input" 
                    rows={4} 
                    placeholder=" " 
                    required
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                  ></textarea>
                  <label htmlFor="message" className="form-label">Project Details / Message</label>
                </div>

                <button 
                  type="submit" 
                  className="btn-primary" 
                  disabled={isSubmitting}
                  style={{ alignSelf: 'flex-start' }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
              
              {formSubmitted && (
                <div className="success-toast">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            J R N P<span>.</span>
          </div>
          <div className="footer-copy">
            © {new Date().getFullYear()} June Russell N. Patris. All rights reserved.
          </div>
          <div className="footer-socials">
            <a href="https://github.com/JuneRussell" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal Overlay */}
      {selectedProject && (
        <div className="modal-overlay" onClick={handleBackdropClick}>
          <div className="modal-container">
            <button className="modal-close-btn" onClick={closeModal}>✕</button>
            
            {/* Left Side: Image Carousel */}
            <div className="modal-carousel">
              <div className="carousel-slide">
                <img 
                  src={selectedProject.slides[currentSlideIndex].image} 
                  alt={selectedProject.slides[currentSlideIndex].caption} 
                />
                <div className="carousel-overlay-title">
                  <h4>View {currentSlideIndex + 1} of {selectedProject.slides.length}</h4>
                  <p>{selectedProject.slides[currentSlideIndex].caption}</p>
                </div>
              </div>
              
              {/* Carousel navigation arrows */}
              {selectedProject.slides.length > 1 && (
                <>
                  <button className="carousel-arrow prev" onClick={prevSlide}>
                    ‹
                  </button>
                  <button className="carousel-arrow next" onClick={nextSlide}>
                    ›
                  </button>
                </>
              )}
              
              {/* Indicator dots */}
              <div className="carousel-indicators">
                {selectedProject.slides.map((_, index) => (
                  <span 
                    key={index} 
                    className={`carousel-dot ${index === currentSlideIndex ? 'active' : ''}`}
                    onClick={() => setCurrentSlideIndex(index)}
                    style={{ cursor: 'pointer' }}
                  ></span>
                ))}
              </div>
            </div>

            {/* Right Side: Information Panel */}
            <div className="modal-info">
              <h3 className="modal-project-title">{selectedProject.title}</h3>
              <div className="modal-project-tech-list">
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className="tech-badge">{t}</span>
                ))}
              </div>
              
              <p className="modal-project-desc">{selectedProject.longDesc}</p>
              
              <h4 className="modal-section-title">Core Features</h4>
              <ul className="features-list">
                {selectedProject.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              
              <div className="analyst-insights">
                <h4 className="analyst-title">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '0.25rem' }}><polygon points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                  System Analyst Insights
                </h4>
                <p className="analyst-desc">{selectedProject.insights}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeCertImage && (
        <div className="modal-overlay" onClick={() => setActiveCertImage(null)}>
          <div className="cert-modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveCertImage(null)}>✕</button>
            <img src={activeCertImage} alt="Certificate" className="cert-modal-image" />
          </div>
        </div>
      )}
    </>
  )
}

export default App
