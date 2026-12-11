import { useState } from 'react';
import emailjs from '@emailjs/browser';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import Button from '../components/Button';
import Card from '../components/Card';
import Modal from '../components/Modal';
import Form, { FormInput, FormTextArea } from '../components/Form';
import ResumeSection from '../components/ResumeSection';
import aboutImage from '../assets/about.png';

/**
 * Core portfolio page container.
 * Combines layout regions, interactive states, custom observers, and premium bento structures.
 */
const Home = () => {
  // Activate Intersection Observer Hook for dynamic scroll entries
  useIntersectionObserver();

  // Contact Form States
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // Form Validation
  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email address';
    }
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Send the email using EmailJS
      const response = await emailjs.send(
        'service_wuz3otp', // Replace with your EmailJS Service ID
        'template_al4vzwq', // Replace with your EmailJS Template ID
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        'DCsf8UgLy-_4hgWJG' // Replace with your EmailJS Public Key
      );
      
      if (response.status === 200) {
        // Success - Open premium confirmation modal
        setIsSubmitModalOpen(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        alert("There was an issue sending your message. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Static Data Arrays
  const techStack = [
    { name: 'Python', delay: 100 },
    { name: 'Django & DRF', delay: 150 },
    { name: 'FastAPI', delay: 200 },
    { name: 'React.js', delay: 250 },
    { name: 'Generative AI', delay: 300 },
    { name: 'Google ADK', delay: 350 },
    { name: 'Gemini', delay: 400 },
    { name: 'RAG & Qdrant', delay: 450 },
    { name: 'PostgreSQL', delay: 500 },
    { name: 'MySQL', delay: 550 },
  ];

  const experience = [
    {
      role: 'AI Developer',
      company: 'Proglabs',
      location: 'Coimbatore, Tamil Nadu',
      project: 'AI Market Intelligence & Research Platform',
      domain: 'Artificial Intelligence / Generative AI',
      period: 'DEC 2025 – PRESENT',
      technologies: ['Python', 'FastAPI', 'Google ADK', 'Gemini', 'RAG', 'PostgreSQL', 'Qdrant'],
      highlights: [
        'Contributed to an AI-powered market intelligence platform automating research workflows and evidence-backed report generation.',
        'Built multi-agent orchestration using Google ADK to coordinate specialized AI agents for planning, source discovery, and analysis.',
        'Developed FastAPI backend APIs and automated source extraction pipelines across websites, PDFs, and structured data.',
        'Implemented RAG-based hybrid retrieval (Qdrant vector search + BM25), Reciprocal Rank Fusion (RRF), and document reranking.',
        'Worked on evidence validation, citation mapping, conflict detection, and automated research reports using Gemini.',
      ],
      delay: 0,
      active: true,
    },
    {
      role: 'Backend Developer',
      company: 'Tecnospice',
      location: 'Coimbatore, Tamil Nadu',
      project: 'eMedHub – Hospital Management System',
      domain: 'Healthcare / Hospital Management',
      period: 'JUL 2025 – NOV 2025',
      technologies: ['Python', 'Django REST Framework', 'React.js', 'MySQL'],
      highlights: [
        'Developed and maintained RESTful APIs using Python and Django REST Framework for hospital operations.',
        'Implemented CRUD workflows, serializers, and data validation for patient records and appointment management.',
        'Built backend business logic with Django models, views, and ORM, integrated with React.js frontend components.',
        'Performed API testing with Postman, debugging, and MySQL database query optimization.',
      ],
      delay: 100,
      active: false,
    },
    {
      role: 'Junior Full Stack Developer',
      company: 'Hi Exceed',
      location: 'Chennai, Tamil Nadu',
      project: 'MedRecord Pro – Healthcare Management System',
      domain: 'Healthcare Technology',
      period: 'MAY 2024 – JUL 2025',
      technologies: ['Python', 'Django', 'Django REST Framework', 'React.js', 'MySQL'],
      highlights: [
        'Built backend functionalities for telehealth integration, online consultations, video sessions, and secure patient-provider messaging.',
        'Implemented appointment scheduling, rescheduling, cancellation, and provider availability management.',
        'Worked on Electronic Health Record (EHR) integration for medical records, consultation history, and treatment documentation.',
        'Contributed to healthcare analytics dashboards, patient risk assessment, predictive insights, and role-based access control.',
      ],
      delay: 200,
      active: false,
    },
  ];

  const benefits = [
    {
      icon: 'local_hospital',
      title: 'Healthcare Technology',
      desc: 'Experience building Hospital & Healthcare Management Systems, EHR integrations, telehealth, appointment scheduling, and analytics.',
      delay: 0,
    },
    {
      icon: 'auto_awesome',
      title: 'Generative AI & Agents',
      desc: 'Hands-on with Google ADK, Gemini, and multi-agent orchestration to automate complex research workflows and report generation.',
      delay: 100,
    },
    {
      icon: 'manage_search',
      title: 'RAG & Hybrid Retrieval',
      desc: 'Designing RAG pipelines with Qdrant vector search, BM25 keyword search, Reciprocal Rank Fusion (RRF), and reranking.',
      delay: 200,
    },
    {
      icon: 'api',
      title: 'Backend & REST APIs',
      desc: 'Engineering scalable backends in Python, Django, DRF, and FastAPI with JWT authentication, RBAC, and optimized SQL queries.',
      delay: 300,
    },
    {
      icon: 'layers',
      title: 'Full Stack Delivery',
      desc: 'Connecting React.js interfaces with relational databases (PostgreSQL, MySQL) and clean MVC / RESTful architectures.',
      delay: 400,
    },
    {
      icon: 'verified',
      title: 'Evidence & Reliability',
      desc: 'Focused on citation mapping, conflict detection, evidence validation, and thorough API testing using Postman.',
      delay: 500,
    },
  ];

  const projects = [
    {
      title: 'AI Market Intelligence & Research Platform',
      company: 'Proglabs',
      icon: 'psychology',
      description: 'AI-powered research platform orchestrating multi-agent workflows with Google ADK, hybrid RAG retrieval (Qdrant + BM25 + RRF), citation mapping, and Gemini report generation.',
      tags: ['PYTHON', 'FASTAPI', 'GOOGLE ADK', 'GEMINI', 'QDRANT', 'RAG'],
      delay: 0,
      link: '#experience',
    },
    {
      title: 'eMedHub – Hospital Management System',
      company: 'Tecnospice',
      icon: 'medical_services',
      description: 'Hospital management platform for patient records, appointment operations, and clinical workflows backed by Django REST Framework APIs, React.js, and optimized MySQL queries.',
      tags: ['PYTHON', 'DJANGO REST', 'REACT.JS', 'MYSQL'],
      delay: 150,
      link: '#experience',
    },
    {
      title: 'MedRecord Pro – Healthcare Management System',
      company: 'Hi Exceed',
      icon: 'monitor_heart',
      description: 'Digital healthcare platform supporting telehealth video consultations, Electronic Health Record (EHR) integration, scheduling, predictive analytics dashboards, and RBAC.',
      tags: ['DJANGO', 'DRF', 'REACT.JS', 'MYSQL', 'EHR'],
      delay: 300,
      link: '#experience',
    },
  ];

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[550px] flex flex-col justify-center items-center text-center px-gutter py-16">
        <h1 className="font-headline-xl text-headline-xl mb-6 tracking-tighter reveal active">
          SARANYA S.
        </h1>
        <p 
          className="text-label-md font-label-md text-outline tracking-widest mb-4 reveal active" 
          style={{ transitionDelay: '200ms' }}
        >
          PYTHON FULL STACK DEVELOPER · HEALTHCARE AI · GENERATIVE AI
        </p>
        <p 
          className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant mb-12 reveal active" 
          style={{ transitionDelay: '400ms' }}
        >
          Python Full Stack &amp; AI Application Developer with 2+ years of experience building scalable healthcare management platforms, RESTful backends, and multi-agent Generative AI research systems.
        </p>
        <div 
          className="flex flex-col sm:flex-row gap-6 reveal active" 
          style={{ transitionDelay: '600ms' }}
        >
          <Button variant="heroPrimary" href="#work">
            View Projects 
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Button>
          <Button variant="glass" href="#contact">
            Contact Me
          </Button>
        </div>
      </section>

      {/* Tech Stack Badges */}
      <section className="max-w-container-max mx-auto px-gutter mb-24 reveal">
        <div className="flex flex-wrap justify-center gap-4">
          {techStack.map((tech, idx) => (
            <div 
              key={idx}
              className="bg-surface-container-high border border-outline-variant/20 px-6 py-3 rounded-full font-label-md text-label-md text-on-surface flex items-center gap-2 stagger-item" 
              style={{ animationDelay: `${tech.delay}ms` }}
            >
              <span className="w-2 h-2 rounded-full bg-primary" /> 
              {tech.name}
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-section-padding px-gutter bg-surface-container-lowest" id="about">
        <div className="max-w-container-max mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="reveal">
            <h2 className="font-headline-lg text-headline-lg mb-8 text-left">About Me</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 text-left">
              I am a Python Full Stack Developer and AI Application Developer with 2+ years of experience building web applications and AI-powered solutions across Healthcare Technology and Artificial Intelligence domains.
            </p>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 text-left">
              My work spans Django, Django REST Framework, FastAPI, React.js, MySQL, and PostgreSQL—alongside Generative AI systems using Google ADK, Gemini, multi-agent orchestration, and hybrid RAG pipelines with Qdrant and BM25.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6">
                <h4 className="text-headline-md font-headline-md mb-2 text-left">2+ Years</h4>
                <p className="text-on-surface-variant text-body-md font-body-md text-left">
                  Production experience in Healthcare Tech &amp; AI platforms.
                </p>
              </Card>
              <Card className="p-6">
                <h4 className="text-headline-md font-headline-md mb-2 text-left">B.Tech IT</h4>
                <p className="text-on-surface-variant text-body-md font-body-md text-left">
                  Mahendra Institute of Technology (CGPA: 8.54).
                </p>
              </Card>
            </div>
          </div>
          
          <div className="relative reveal">
            <div className="aspect-square bg-surface-container-high rounded-2xl overflow-hidden group">
              <img 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                alt="Saranya S portrait" 
                src={aboutImage}
              />
            </div>
            <Card className="absolute -bottom-10 -left-10 px-6 py-5 rounded-xl w-[280px]">
              <p className="text-headline-md font-headline-md mb-1 text-left">AI &amp; Full Stack</p>
              <p className="text-on-surface-variant text-label-md font-label-md text-left leading-[1.6]">
                Building scalable APIs,<br />RAG pipelines &amp; health tech.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience & Education Timeline */}
      <section className="py-section-padding px-gutter" id="experience">
        <div className="max-w-container-max mx-auto">
          <div className="mb-16 reveal text-left">
            <p className="text-label-md font-label-md text-outline tracking-widest mb-2">CAREER &amp; EDUCATION</p>
            <h2 className="font-headline-lg text-headline-lg">Professional Experience</h2>
          </div>
          
          <div className="space-y-12">
            {experience.map((exp, idx) => (
              <div 
                key={idx}
                className="relative pl-12 border-l border-outline-variant/20 reveal"
                style={{ transitionDelay: `${exp.delay}ms` }}
              >
                <div 
                  className={`absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full ${
                    exp.active ? 'bg-primary' : 'bg-primary/40'
                  }`} 
                />
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4 text-left">
                  <div>
                    <h3 className="font-headline-md text-headline-md">{exp.role}</h3>
                    <p className="text-on-surface font-body-md text-body-md font-medium">
                      {exp.company} · <span className="text-on-surface-variant font-normal">{exp.location}</span>
                    </p>
                    <p className="text-label-md font-label-md text-outline mt-1">
                      PROJECT: {exp.project} ({exp.domain})
                    </p>
                  </div>
                  <span className="text-label-md font-label-md text-outline shrink-0">{exp.period}</span>
                </div>

                <ul className="space-y-2 mb-4 text-left list-disc list-inside text-on-surface-variant text-body-md font-body-md">
                  {exp.highlights.map((item, hIdx) => (
                    <li key={hIdx}>{item}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="bg-surface-container-high border border-outline-variant/20 px-3 py-1 rounded-full text-[12px] font-label-md text-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Education Entry */}
            <div 
              className="relative pl-12 border-l border-outline-variant/20 reveal"
              style={{ transitionDelay: '300ms' }}
            >
              <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-primary/40" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 text-left">
                <div>
                  <h3 className="font-headline-md text-headline-md">Bachelor of Technology in Information Technology</h3>
                  <p className="text-on-surface font-body-md text-body-md font-medium">
                    Mahendra Institute of Technology · <span className="text-on-surface-variant font-normal">Namakkal, Tamil Nadu</span>
                  </p>
                  <p className="text-label-md font-label-md text-outline mt-1">CGPA: 8.54</p>
                </div>
                <span className="text-label-md font-label-md text-outline shrink-0">2020 – 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Domain Expertise (Bento Style) */}
      <section className="py-section-padding px-gutter bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto">
          <div className="mb-16 text-center reveal">
            <p className="text-label-md font-label-md text-outline tracking-widest mb-2">CORE CAPABILITIES</p>
            <h2 className="font-headline-lg text-headline-lg">Domain Expertise</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <Card 
                key={idx} 
                className="p-card-padding rounded-2xl text-left" 
                reveal 
                revealDelay={benefit.delay}
              >
                <span className="material-symbols-outlined text-4xl mb-6">{benefit.icon}</span>
                <h4 className="font-headline-md text-headline-md mb-4">{benefit.title}</h4>
                <p className="text-on-surface-variant text-body-md">{benefit.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-section-padding px-gutter" id="work">
        <div className="max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-16 reveal text-left">
            <div>
              <p className="text-label-md font-label-md text-outline tracking-widest mb-2">SELECTED WORKS</p>
              <h2 className="font-headline-lg text-headline-lg">Crafting Digital Solutions</h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <Card 
                key={idx}
                noBackdrop
                className="group flex flex-col p-6 rounded-3xl bg-surface-container-lowest border border-outline-variant/20"
                reveal
                revealDelay={project.delay}
              >
                <div className="aspect-[16/10] bg-gradient-to-br from-surface-container-high to-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/20 mb-6 p-6 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.02]">
                  <div className="flex items-center justify-between">
                    <span className="text-label-md font-label-md text-outline tracking-widest uppercase">
                      {project.company}
                    </span>
                    <span className="material-symbols-outlined text-3xl text-primary/80 group-hover:text-primary transition-colors">
                      {project.icon}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="h-1 w-12 bg-primary/40 rounded-full mb-2 group-hover:w-20 transition-all duration-500" />
                    <p className="text-label-md font-label-md text-on-surface-variant">
                      PRODUCTION ARCHITECTURE
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIdx) => (
                    <span 
                      key={tagIdx}
                      className="bg-surface-container-highest/50 px-3 py-1 rounded-full text-[12px] font-label-md text-outline"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="font-headline-md text-headline-md mb-2 group-hover:text-primary transition-colors text-left">
                  {project.title}
                </h3>
                <p className="text-on-surface-variant text-body-md font-body-md mb-6 text-left">
                  {project.description}
                </p>
                <a 
                  className="mt-auto flex items-center gap-2 text-label-md font-label-md hover:underline underline-offset-8 transition-all text-left" 
                  href={project.link}
                >
                  VIEW EXPERIENCE DETAILS 
                  <span className="material-symbols-outlined text-sm">arrow_downward</span>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <ResumeSection />

      {/* Contact Section */}
      <section className="py-section-padding px-gutter" id="contact">
        <div className="max-w-container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="reveal text-left">
              <h2 className="font-headline-lg text-headline-lg mb-8">Let's build something exceptional.</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">
                I'm currently looking for new opportunities and collaborations. Feel free to reach out.
              </p>
              
              <div className="space-y-8">
                <a className="flex items-center gap-6 group" href="mailto:saranya06072003@gmail.com">
                  <div className="w-16 h-16 rounded-full border border-outline-variant/20 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <p className="text-label-md font-label-md text-outline">EMAIL</p>
                    <p className="text-headline-md font-headline-md group-hover:text-primary transition-colors break-all">
                      saranya06072003@gmail.com
                    </p>
                  </div>
                </a>

                <a className="flex items-center gap-6 group" href="tel:+919363083010">
                  <div className="w-16 h-16 rounded-full border border-outline-variant/20 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <p className="text-label-md font-label-md text-outline">PHONE</p>
                    <p className="text-headline-md font-headline-md group-hover:text-primary transition-colors">
                      +91 9363083010
                    </p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4">
                  <Button variant="icon" href="https://github.com/codebysaya/" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    GH
                  </Button>
                  <Button variant="icon" href="#" aria-label="LinkedIn">
                    LI
                  </Button>
                  <Button variant="icon" href="#" aria-label="Twitter">
                    TW
                  </Button>
                </div>
              </div>
            </div>
            
            <Card className="p-10 rounded-2xl reveal">
              <Form onSubmit={handleFormSubmit}>
                <FormInput
                  label="Name"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  error={formErrors.name}
                  placeholder="Your Name"
                />
                
                <FormInput
                  label="Email"
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  error={formErrors.email}
                  placeholder="email@address.com"
                />
                
                <FormTextArea
                  label="Message"
                  id="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  error={formErrors.message}
                  placeholder="How can I help?"
                  rows={4}
                />
                
                <Button variant="submit" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                </Button>
              </Form>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      <Modal 
        isOpen={isSubmitModalOpen} 
        onClose={() => setIsSubmitModalOpen(false)}
        title="Message Sent Successfully!"
      >
        <div className="space-y-4 text-left">
          <p className="text-body-md text-on-surface">
            Thank you for reaching out! Your message has been received, and I will get back to you as soon as possible.
          </p>
          <div className="pt-4 flex justify-end">
            <Button variant="primary" onClick={() => setIsSubmitModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </main>
  );
};

export default Home;
