import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Code, 
  Globe, 
  Database, 
  Trophy, 
  Users, 
  Brain, 
  Rocket, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  ExternalLink,
  Menu,
  X,
  Award,
  Lightbulb,
  Target
} from "lucide-react";
import profileImage from "@assets/WhatsApp Image 2025-07-21 at 16.14.25_0313d6f9_1753092889242.jpg";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  // Navigation items
  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" }
  ];

  // Skills data
  const skillsData = {
    programming: [
      { name: "C", level: 85 },
      { name: "C++", level: 80 },
      { name: "JavaScript", level: 90 },
      { name: "React", level: 85 },
      { name: "Java", level: 75 }
    ],
    webDev: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Bootstrap", level: 80 }
    ],
    database: [
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "Appwrite", level: 75 }
    ]
  };

  // Projects data
  const projects = [
    {
      title: "Bank Management System",
      description: "Comprehensive banking solution with account management, transaction processing, and security features.",
      technologies: ["Java", "MySQL", "Backend"],
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Blood Management System",
      description: "Healthcare platform for managing blood donations, inventory tracking, and donor coordination.",
      technologies: ["React", "MongoDB", "Full Stack"],
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Hotel Reservation Website",
      description: "Modern booking platform with room management, availability tracking, and payment processing.",
      technologies: ["JavaScript", "HTML/CSS", "Frontend"],
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Quiz App",
      description: "Interactive quiz application with multiple categories, scoring system, and progress tracking.",
      technologies: ["React", "JavaScript", "Interactive"],
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Timer",
      description: "Precision timer application with multiple countdown and stopwatch functionalities.",
      technologies: ["JavaScript", "CSS", "Utility"],
      image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "To-Do List",
      description: "Task management application with priority levels, categories, and completion tracking.",
      technologies: ["React", "Local Storage", "Productivity"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Weather Web App",
      description: "Real-time weather application with location search, forecasts, and interactive maps.",
      technologies: ["JavaScript", "API", "Web App"],
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Movie Search App",
      description: "Movie database search application with detailed information and ratings.",
      technologies: ["JavaScript", "API", "Entertainment"],
      image: "https://images.unsplash.com/photo-1489599843714-2ca471c0d98e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Github Profile App",
      description: "GitHub profile viewer with repository statistics and contribution analysis.",
      technologies: ["React", "GitHub API", "Developer Tools"],
      image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Note App",
      description: "Digital note-taking application with rich text editing and organization features.",
      technologies: ["React", "Local Storage", "Productivity"],
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Password Generator",
      description: "Secure password generator with customizable complexity and strength indicators.",
      technologies: ["JavaScript", "Security", "Utility"],
      image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Running Obstacle Game",
      description: "Interactive browser-based running game with obstacles and score tracking.",
      technologies: ["JavaScript", "Canvas", "Game Development"],
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Scientific Calculator",
      description: "Advanced calculator with scientific functions and mathematical operations.",
      technologies: ["JavaScript", "Math", "Utility"],
      image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Real Estate App",
      description: "Property listing platform with search filters, virtual tours, and agent connectivity.",
      technologies: ["React", "Appwrite", "Full Stack"],
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    }
  ];

  // Achievements data
  const achievements = [
    {
      title: "BUBT Programming Contest Awards",
      items: [
        "Junior Division - BUBT Inter University Programming Contest 2022",
        "Senior Division - BUBT Inter University Programming Contest 2024"
      ],
      icon: Trophy,
      color: "text-yellow-500"
    },
    {
      title: "Community & Leadership",
      items: [
        "Brainstorming Week Participant & Award Winner",
        "BUBT Rover Scout Group Member & Achievement Award"
      ],
      icon: Users,
      color: "text-emerald-500"
    }
  ];

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.id);
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Message Sent!",
          description: "Thank you for your message. I'll get back to you soon."
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error(result.message || "Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  };

  // Scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold text-primary">@istiakar2001</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`transition-colors duration-200 ${
                      activeSection === item.id
                        ? 'text-primary font-medium'
                        : 'text-muted-foreground hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-3 py-2 transition-colors duration-200 ${
                    activeSection === item.id
                      ? 'text-primary font-medium'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-12 lg:mb-0 animate-slide-in-left">
              <div className="mb-6">
                <Badge variant="secondary" className="mb-4">
                  <Code className="w-4 h-4 mr-2" />
                  Full Stack Developer
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Hi, I'm <span className="text-gradient">Istiak Abir</span>
              </h1>
              <div className="mb-4">
                <span className="text-primary font-mono text-lg">@istiakar2001</span>
              </div>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Passionate Full Stack Developer with expertise in modern web technologies. 
                I build scalable applications and solve complex problems with clean, efficient code.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={() => scrollToSection('contact')} className="gradient-primary text-primary-foreground">
                  <Mail className="w-4 h-4 mr-2" />
                  Get In Touch
                </Button>
                <Button variant="outline" onClick={() => scrollToSection('projects')}>
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Projects
                </Button>
              </div>
            </div>
            
            <div className="lg:text-center animate-slide-in-right">
              <div className="relative inline-block">
                <div className="w-80 h-80 mx-auto relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/30 rounded-full animate-pulse-slow"></div>
                  <img 
                    src={profileImage} 
                    alt="Istiak Abir - Full Stack Developer" 
                    className="w-full h-full object-cover rounded-full border-4 border-background shadow-2xl relative z-10"
                  />
                  <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xl border-4 border-background shadow-lg z-20">
                    <Target className="w-8 h-8" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About Me</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dedicated developer with a passion for creating innovative solutions and continuous learning
            </p>
          </div>
          
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-12 lg:mb-0">
              <img 
                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Developer workspace with multiple monitors and code" 
                className="rounded-xl shadow-lg w-full h-auto hover-lift"
              />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Full Stack Developer & Problem Solver</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I'm a passionate full stack developer with a strong foundation in both frontend and backend technologies. 
                My journey in programming has led me to master various languages and frameworks, allowing me to build 
                comprehensive web applications from concept to deployment.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <Brain className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Problem Solver</h4>
                    <p className="text-sm text-muted-foreground">Strong analytical skills with ability to break down complex problems</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mr-4">
                    <Users className="text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Team Player</h4>
                    <p className="text-sm text-muted-foreground">Excellent communication skills and collaborative mindset</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mr-4">
                    <Rocket className="text-purple-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Quick Learner</h4>
                    <p className="text-sm text-muted-foreground">Adaptable to new technologies and frameworks</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mr-4">
                    <Code className="text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Technical Excellence</h4>
                    <p className="text-sm text-muted-foreground">Committed to writing clean, maintainable code</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Technical Skills</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Proficient in modern technologies and frameworks for full-stack development
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Programming Languages */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <Code className="text-primary" />
                  </div>
                  <CardTitle>Programming Languages</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {skillsData.programming.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="skill-bar h-2">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
            
            {/* Web Development */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mr-4">
                    <Globe className="text-emerald-500" />
                  </div>
                  <CardTitle>Web Development</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {skillsData.webDev.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="skill-bar h-2">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
            
            {/* Database */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mr-4">
                    <Database className="text-purple-500" />
                  </div>
                  <CardTitle>Database Technologies</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {skillsData.database.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="skill-bar h-2">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A showcase of my development work and technical capabilities
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="hover-lift overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <Button variant="ghost" size="sm" className="text-primary">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Github className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline">
              <Github className="w-4 h-4 mr-2" />
              View All Projects on GitHub
            </Button>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Achievements & Certifications</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Recognition and accomplishments in competitive programming and community involvement
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4`}>
                      <achievement.icon className="text-white text-xl" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2">{achievement.title}</h3>
                      <div className="space-y-3">
                        {achievement.items.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-center">
                            <Award className={`w-4 h-4 mr-2 ${achievement.color}`} />
                            <span className="text-muted-foreground text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Skills Badges */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">Core Competencies</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="px-4 py-2">
                <Brain className="w-4 h-4 mr-2" />
                Strong Analytical Skills
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                Team Collaboration
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                <Rocket className="w-4 h-4 mr-2" />
                Quick Learning
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                <Lightbulb className="w-4 h-4 mr-2" />
                Adaptable to New Technologies
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 gradient-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Let's Work Together</h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Ready to bring your ideas to life? Let's discuss your next project
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>
              <p className="text-slate-300 mb-8 leading-relaxed">
                I'm always interested in hearing about new opportunities and exciting projects. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 glass rounded-lg flex items-center justify-center mr-4">
                    <Mail className="text-primary" />
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Email</p>
                    <p className="text-white font-medium">istiakar2001@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 glass rounded-lg flex items-center justify-center mr-4">
                    <Phone className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Phone</p>
                    <p className="text-white font-medium">+880 1XXX-XXXXXX</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 glass rounded-lg flex items-center justify-center mr-4">
                    <MapPin className="text-purple-500" />
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Location</p>
                    <p className="text-white font-medium">Dhaka, Bangladesh</p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-4 mt-8">
                <a href="https://linkedin.com/in/istiakar2001" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon" className="glass text-white hover:text-primary">
                    <Linkedin />
                  </Button>
                </a>
                <a href="https://github.com/istiakar2001" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon" className="glass text-white hover:text-primary">
                    <Github />
                  </Button>
                </a>
              </div>
            </div>
            
            <Card className="glass">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">Name *</label>
                      <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="glass border-white/20 text-white placeholder:text-slate-400"
                        placeholder="Your Name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">Email *</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="glass border-white/20 text-white placeholder:text-slate-400"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Subject</label>
                    <Input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="glass border-white/20 text-white placeholder:text-slate-400"
                      placeholder="Project Discussion"
                    />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Message *</label>
                    <Textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="glass border-white/20 text-white placeholder:text-slate-400 resize-none"
                      placeholder="Tell me about your project..."
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full gradient-primary text-primary-foreground">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">@istiakar2001</h3>
              <p className="text-muted-foreground">
                Full Stack Developer passionate about building scalable web applications with modern technologies.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('about')} className="text-muted-foreground hover:text-primary transition-colors">About</button></li>
                <li><button onClick={() => scrollToSection('skills')} className="text-muted-foreground hover:text-primary transition-colors">Skills</button></li>
                <li><button onClick={() => scrollToSection('projects')} className="text-muted-foreground hover:text-primary transition-colors">Projects</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="text-muted-foreground hover:text-primary transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="https://github.com/istiakar2001" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com/in/istiakar2001" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground font-mono">
                  istiakar2001.portfolio.dev
                </p>
              </div>
            </div>
          </div>
          <Separator className="mb-6" />
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 Istiak Abir (@istiakar2001). All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm mt-2 md:mt-0">
              Built with React, TypeScript & PostgreSQL
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
