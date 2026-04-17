import React, { useState } from 'react'
import { 
  Search, 
  MapPin, 
  Mail, 
  Briefcase, 
  Calendar,
  CheckCircle2,
  ExternalLink,
  Globe
} from 'lucide-react'
import './App.css'

// Import premium portraits
import architectImg from './assets/profiles/architect.png'
import designerImg from './assets/profiles/designer.png'
import managerImg from './assets/profiles/manager.png'
import scientistImg from './assets/profiles/scientist.png'
import developerImg from './assets/profiles/developer.png'
import frontendImg from './assets/profiles/frontend.png'

function App() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Marcus Vane",
      age: 32,
      email: "marcus.v@obsidian.io",
      location: "San Francisco, CA",
      occupation: "Cloud Architect",
      avatar: architectImg,
      bio: "Engineering scalable distributed systems with 10+ years of experience in cloud infrastructure and high-availability architecture.",
      skills: ["AWS", "Kubernetes", "Rust", "Terraform"],
      status: "Available",
      socialLinks: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        twitter: "https://twitter.com/"
      }
    },
    {
      id: 2,
      name: "Elara Thorne",
      age: 26,
      email: "elara.t@creative.ux",
      location: "London, UK",
      occupation: "Senior UX Designer",
      avatar: designerImg,
      bio: "Merging psychological principles with minimalist aesthetics to create intuitive, human-centric digital experiences that convert.",
      skills: ["Figma", "Interaction", "React", "User Research"],
      status: "In a Meeting",
      socialLinks: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        twitter: "https://twitter.com/"
      }
    },
    {
      id: 3,
      name: "Julian Reed",
      age: 35,
      email: "j.reed@product.mgmt",
      location: "New York, NY",
      occupation: "Product Manager",
      avatar: managerImg,
      bio: "Bridging the gap between technical constraints and business goals to deliver products that solve real-world problems effectively.",
      skills: ["Agile", "Strategy", "SQL", "Product Discovery"],
      status: "Available",
      socialLinks: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        twitter: "https://twitter.com/"
      }
    },
    {
      id: 4,
      name: "Sofia Valenti",
      age: 30,
      email: "s.valenti@data.sci",
      location: "Milan, Italy",
      occupation: "Lead Data Scientist",
      avatar: scientistImg,
      bio: "Specializing in Natural Language Processing and predictive modeling to transform complex datasets into actionable business intelligence.",
      skills: ["Python", "PyTorch", "NLP", "BigQuery"],
      status: "Deep Work",
      socialLinks: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        twitter: "https://twitter.com/"
      }
    },
    {
      id: 5,
      name: "Kaelen Moore",
      age: 27,
      email: "k.moore@fullstack.dev",
      location: "Austin, TX",
      occupation: "Full Stack Engineer",
      avatar: developerImg,
      bio: "Passionate about the entire development lifecycle, from optimizing database queries to crafting smooth frontend interactions.",
      skills: ["Node.js", "React", "PostgreSQL", "Go"],
      status: "Available",
      socialLinks: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        twitter: "https://twitter.com/"
      }
    },
    {
      id: 6,
      name: "Aria Chen",
      age: 24,
      email: "a.chen@frontend.io",
      location: "Singapore",
      occupation: "Frontend Specialist",
      avatar: frontendImg,
      bio: "Dedicated to the art of the web. Focused on performance, accessibility, and pixel-perfect implementation of complex designs.",
      skills: ["TypeScript", "Three.js", "GSAP", "Tailwind"],
      status: "Available",
      socialLinks: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        twitter: "https://twitter.com/"
      }
    }
  ])

  const [selectedUser, setSelectedUser] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.occupation.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app">
      <header className="app-header">
        <h1>User Discovery</h1>
        <p>Connect with industry leaders and elite talent</p>
      </header>

      <div className="search-container">
        <div className="search-wrapper">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or role..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      <div className="user-grid">
        {filteredUsers.map(user => (
          <div 
            key={user.id} 
            className="user-card" 
            onClick={() => setSelectedUser(selectedUser?.id === user.id ? null : user)}
          >
            <div className="card-top">
              <div className="avatar">
                <img src={user.avatar} alt={user.name} />
              </div>
              <div className="user-info">
                <h2 className="user-name">{user.name}</h2>
                <p className="user-occupation">{user.occupation}</p>
                <p className="user-location">
                  <MapPin size={14} /> {user.location}
                </p>
              </div>
            </div>

            <div className="skill-tags">
              {user.skills.map(skill => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
            
            {selectedUser?.id === user.id && (
              <div className="user-details" onClick={(e) => e.stopPropagation()}>
                <div className="detail-row">
                  <span className="detail-label">
                    <Calendar size={14} /> Experience
                  </span>
                  <span className="detail-value">{user.age - 20} Years</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">
                    <Mail size={14} /> Email
                  </span>
                  <span className="detail-value">{user.email}</span>
                </div>
                <div className="detail-row">
                   <span className="detail-label">
                     <CheckCircle2 size={14} /> Status
                   </span>
                   <span className="detail-value" style={{color: user.status === 'Available' ? '#10b981' : '#f59e0b'}}>
                     {user.status}
                   </span>
                </div>
                
                <div className="bio-section">
                  {user.bio}
                </div>

                <div className="social-links">
                  <a href={user.socialLinks.github} target="_blank" rel="noopener noreferrer" className="social-link">
                    GitHub
                  </a>
                  <a href={user.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                    LinkedIn
                  </a>
                  <a href={user.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="social-link">
                    Twitter
                  </a>
                </div>
              </div>
            )}
            
            <button className="view-btn">
              {selectedUser?.id === user.id ? 'Hide Profile' : 'View Full Profile'}
              <ExternalLink size={14} style={{marginLeft: '8px'}} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App