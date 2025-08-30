import { motion } from "framer-motion";
import { ExternalLink, Github, Code, Shield, Smartphone, Mic } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const ProjectsSection = () => {
  const projects = [
    {
      title: "Real-Time Chat Application",
      description: "A secure messaging platform built with modern web technologies, featuring real-time communication, user authentication, and end-to-end encryption for privacy protection.",
      icon: Code,
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "SHA-256", "Socket.IO"],
      features: [
        "Real-time messaging with Socket.IO",
        "Secure user authentication system",
        "SHA-256 encryption for message security", 
        "Responsive design for all devices",
        "MongoDB for scalable data storage"
      ],
      github: "https://github.com/SumitDJakhal/realtime_chatting_web_app",
      demo: "#",
      gradient: "from-blue-500/20 to-purple-500/20"
    },
    {
      title: "Custom ROM Development",
      description: "Android custom ROM based on AOSP (Android Open Source Project) with performance optimizations, enhanced features, and OTA update system.",
      icon: Smartphone,
      technologies: ["AOSP", "Android Studio", "Git", "Linux", "Java", "C++"],
      features: [
        "AOSP-based custom Android ROM",
        "Performance optimizations and tweaks",
        "OTA (Over-The-Air) update system",
        "Custom features and UI enhancements",
        "Git-based version control and collaboration"
      ],
      github: "https://github.com/SumitDJakhal",
      demo: "#",
      gradient: "from-green-500/20 to-teal-500/20"
    },
    {
      title: "Shree Voice Assistant",
      description: "Cross-platform voice assistant with natural language processing capabilities, available for both Windows and Ubuntu systems, representing an entrepreneurial journey.",
      icon: Mic,
      technologies: ["Python", "NLP", "Speech Recognition", "Windows API", "Linux"],
      features: [
        "Cross-platform compatibility (Windows & Ubuntu)",
        "Natural language processing",
        "Voice command recognition and execution",
        "System automation capabilities",
        "Modular architecture for extensibility"
      ],
      github: "https://github.com/SumitDJakhal",
      demo: "#",
      gradient: "from-orange-500/20 to-red-500/20"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Projects</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A showcase of my technical projects demonstrating skills in full-stack development, 
            Android development, AI integration, and system programming.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-elegant hover:shadow-glow transition-all duration-300 border-border bg-card-gradient group hover:scale-105">
                <CardHeader>
                  <div className={`p-3 rounded-full bg-gradient-to-r ${project.gradient} w-fit mb-4`}>
                    <project.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col h-full">
                  <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge 
                          key={tech} 
                          variant="outline" 
                          className="text-xs border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 mt-auto pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                      onClick={() => window.open(project.github, "_blank")}
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200"
                      onClick={() => window.open(project.demo, "_blank")}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};