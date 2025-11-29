import { useState, useEffect, useRef } from "react";
import "@/App.css";
import { Menu, X, Instagram, Twitter, Linkedin, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const filmstripRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "works", "about", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
    e.target.reset();
  };

  const showcaseCards = [
    {
      title: "Urban Echoes",
      subtitle: "cinematic street mood",
      image: "https://images.unsplash.com/photo-1624537354079-5cea130cf69b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHx1cmJhbiUyMHN0cmVldCUyMHBob3RvZ3JhcGh5fGVufDB8fHx8MTc2NDM5OTQ2M3ww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "Soft Portrait Realms",
      subtitle: "warm minimal portraiture",
      image: "https://images.unsplash.com/photo-1670324382035-f9cfacc3b59b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxjaW5lbWF0aWMlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjQzOTk0NjN8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "Chromatic Nature",
      subtitle: "colourful surreal nature shots",
      image: "https://images.unsplash.com/photo-1563483698880-22d436fe9b68?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxuYXR1cmUlMjBhYnN0cmFjdCUyMGNvbG9yZnVsfGVufDB8fHx8MTc2NDM5OTQ2NHww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "Midnight Frames",
      subtitle: "dramatic black & white visuals",
      image: "https://images.pexels.com/photos/6203311/pexels-photo-6203311.jpeg"
    }
  ];

  const filmstripImages = [
    "https://images.unsplash.com/photo-1725288453683-3d3a6ec420ec?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjQzOTk0NjN8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1727188213453-838ba46a4d5b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxjaW5lbWF0aWMlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjQzOTk0NjN8MA&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1675335808318-34d89d9d8e57?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMHBob3RvZ3JhcGh5fGVufDB8fHx8MTc2NDM5OTQ2M3ww&ixlib=rb-4.1.0&q=85",
    "https://images.pexels.com/photos/34960926/pexels-photo-34960926.jpeg",
    "https://images.pexels.com/photos/34965655/pexels-photo-34965655.jpeg",
    "https://images.unsplash.com/photo-1762436933065-fe6d7f51d4f3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHx1cmJhbiUyMHN0cmVldCUyMHBob3RvZ3JhcGh5fGVufDB8fHx8MTc2NDM5OTQ2M3ww&ixlib=rb-4.1.0&q=85",
    "https://images.pexels.com/photos/34892676/pexels-photo-34892676.jpeg",
    "https://images.unsplash.com/photo-1606102980063-91e99bcfbf7e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBhYnN0cmFjdCUyMGNvbG9yZnVsfGVufDB8fHx8MTc2NDM5OTQ2NHww&ixlib=rb-4.1.0&q=85"
  ];

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar" data-testid="main-navbar">
        <div className="nav-container">
          <div className="nav-logo" data-testid="nav-logo">Lumen Frames</div>
          <div className="nav-menu-desktop" data-testid="nav-menu-desktop">
            <button onClick={() => scrollToSection("home")} className={activeSection === "home" ? "active" : ""} data-testid="nav-home">Home</button>
            <button onClick={() => scrollToSection("works")} className={activeSection === "works" ? "active" : ""} data-testid="nav-works">Works</button>
            <button onClick={() => scrollToSection("about")} className={activeSection === "about" ? "active" : ""} data-testid="nav-about">About</button>
            <button onClick={() => scrollToSection("contact")} className={activeSection === "contact" ? "active" : ""} data-testid="nav-contact">Contact</button>
          </div>
          <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} data-testid="nav-toggle">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div className="nav-menu-mobile" data-testid="nav-menu-mobile">
            <button onClick={() => scrollToSection("home")} data-testid="mobile-nav-home">Home</button>
            <button onClick={() => scrollToSection("works")} data-testid="mobile-nav-works">Works</button>
            <button onClick={() => scrollToSection("about")} data-testid="mobile-nav-about">About</button>
            <button onClick={() => scrollToSection("contact")} data-testid="mobile-nav-contact">Contact</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section" data-testid="hero-section">
        <div className="hero-container">
          <div className="hero-left" data-testid="hero-left">
            <h1 className="hero-title" data-testid="hero-title">
              timeless<br />stories.
            </h1>
            <p className="hero-subtitle" data-testid="hero-subtitle">
              A journey through frames, motion, and emotions captured in vivid detail.
            </p>
            <div className="hero-buttons" data-testid="hero-buttons">
              <Button onClick={() => scrollToSection("works")} className="btn-primary" data-testid="hero-explore-btn">
                Explore Works
              </Button>
              <Button onClick={() => scrollToSection("contact")} variant="outline" className="btn-secondary" data-testid="hero-contact-btn">
                Contact
              </Button>
            </div>
            <div className="hero-stats" data-testid="hero-stats">
              <div className="stat-item" data-testid="stat-moments">
                <div className="stat-value">+320k</div>
                <div className="stat-label">Visual Moments Shared</div>
              </div>
              <div className="stat-item" data-testid="stat-hours">
                <div className="stat-value">+1.2M</div>
                <div className="stat-label">Hours Watched</div>
              </div>
              <div className="stat-item" data-testid="stat-showcases">
                <div className="stat-value">+50</div>
                <div className="stat-label">Global Showcases</div>
              </div>
            </div>
          </div>
          <div className="hero-right" data-testid="hero-right">
            <div className="hero-image-card" data-testid="hero-image-card">
              <img src="https://images.unsplash.com/photo-1670324382035-f9cfacc3b59b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxjaW5lbWF0aWMlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjQzOTk0NjN8MA&ixlib=rb-4.1.0&q=85" alt="Portrait" />
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling Text Section */}
      <section className="scrolling-section" data-testid="scrolling-section">
        <div className="scrolling-background" data-testid="scrolling-background"></div>
        <div className="scrolling-content">
          <div className="scroll-text-container">
            <div className="scroll-text scroll-text-left" data-testid="scroll-text-left">
              <span>narrative · narrative · narrative · narrative · narrative · narrative · narrative · narrative · </span>
              <span>narrative · narrative · narrative · narrative · narrative · narrative · narrative · narrative · </span>
            </div>
          </div>
          <div className="scroll-text-container">
            <div className="scroll-text scroll-text-right" data-testid="scroll-text-right">
              <span>motion crafted · motion crafted · motion crafted · motion crafted · motion crafted · motion crafted · </span>
              <span>motion crafted · motion crafted · motion crafted · motion crafted · motion crafted · motion crafted · </span>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Series Showcase */}
      <section id="works" className="showcase-section" data-testid="showcase-section">
        <div className="showcase-container">
          <h2 className="section-title" data-testid="showcase-title">signature series</h2>
          <div className="showcase-grid" data-testid="showcase-grid">
            {showcaseCards.map((card, index) => (
              <div key={index} className="showcase-card" data-testid={`showcase-card-${index}`}>
                <div className="showcase-image" data-testid={`showcase-image-${index}`}>
                  <img src={card.image} alt={card.title} />
                </div>
                <div className="showcase-info" data-testid={`showcase-info-${index}`}>
                  <h3 className="showcase-card-title" data-testid={`showcase-card-title-${index}`}>{card.title}</h3>
                  <p className="showcase-card-subtitle" data-testid={`showcase-card-subtitle-${index}`}>{card.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Filmstrip Section */}
      <section className="filmstrip-section" data-testid="filmstrip-section">
        <div className="filmstrip-container">
          <h2 className="filmstrip-title" data-testid="filmstrip-title">crafted moments in motion.</h2>
          <div className="filmstrip-wrapper" data-testid="filmstrip-wrapper">
            <div className="filmstrip-track" ref={filmstripRef} data-testid="filmstrip-track">
              {[...filmstripImages, ...filmstripImages].map((image, index) => (
                <div key={index} className="filmstrip-item" data-testid={`filmstrip-item-${index}`}>
                  <img src={image} alt={`Frame ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section" data-testid="about-section">
        <div className="about-container">
          <div className="about-content" data-testid="about-content">
            <h2 className="section-title" data-testid="about-title">crafted visions.</h2>
            <p className="about-text" data-testid="about-text">
              Lumen Frames transforms everyday fragments into poetic visuals. Each frame is crafted with emotion, precision, and a deep sense of narrative. Every story deserves to be seen.
            </p>
            <p className="about-text" data-testid="about-text-2">
              Our approach blends cinematic storytelling with artistic minimalism, creating visual experiences that resonate on emotional and aesthetic levels. From urban landscapes to intimate portraits, we capture the essence of each moment.
            </p>
            <Button onClick={() => scrollToSection("works")} className="btn-accent" data-testid="about-view-works-btn">
              View Our Works <ArrowRight className="ml-2" size={18} />
            </Button>
          </div>
          <div className="about-image" data-testid="about-image">
            <img src="https://images.pexels.com/photos/6203311/pexels-photo-6203311.jpeg" alt="Artist Portrait" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section" data-testid="contact-section">
        <div className="contact-container">
          <h2 className="section-title" data-testid="contact-title">let's create together.</h2>
          <p className="contact-subtitle" data-testid="contact-subtitle">Have a project in mind? Let's bring your vision to life.</p>
          <form className="contact-form" onSubmit={handleContactSubmit} data-testid="contact-form">
            <div className="form-row">
              <Input type="text" placeholder="Your Name" required className="form-input" data-testid="contact-name-input" />
              <Input type="email" placeholder="Your Email" required className="form-input" data-testid="contact-email-input" />
            </div>
            <Input type="text" placeholder="Subject" required className="form-input" data-testid="contact-subject-input" />
            <Textarea placeholder="Your Message" rows={6} required className="form-textarea" data-testid="contact-message-textarea" />
            <Button type="submit" className="btn-accent btn-submit" data-testid="contact-submit-btn">
              Send Message <Mail className="ml-2" size={18} />
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" data-testid="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-brand" data-testid="footer-brand">
              <div className="footer-logo" data-testid="footer-logo">Lumen Frames</div>
              <p className="footer-tagline" data-testid="footer-tagline">Capturing timeless stories.</p>
            </div>
            <div className="footer-social" data-testid="footer-social">
              <a href="#" className="social-link" data-testid="social-instagram" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" data-testid="social-twitter" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-link" data-testid="social-linkedin" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="social-link" data-testid="social-mail" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>
          <div className="footer-bottom" data-testid="footer-bottom">
            <p>© 2025 Lumen Frames. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;