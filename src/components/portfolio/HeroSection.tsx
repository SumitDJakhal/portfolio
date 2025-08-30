import { motion } from "framer-motion";
import { Github, Linkedin, Download, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  const scrollToNext = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-hero-gradient opacity-5" />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden shadow-glow ring-4 ring-primary/20 hover:ring-primary/40 transition-all duration-300">
                <img
                  src="/lovable-uploads/f06cb523-9070-4c46-bce0-77588d30aa21.png"
                  alt="Sumit Jakhal - Professional Portrait"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Floating animation elements around photo */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-8 h-8 border-2 border-primary/30 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-6 -left-6 w-6 h-6 bg-accent/20 rounded-full"
              />
            </div>
          </motion.div>
          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 text-gradient"
          >
            Sumit Jakhal
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-2xl md:text-3xl text-muted-foreground mb-8 font-light"
          >
            MCA Student & Aspiring Software Engineer
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Passionate about backend development, Linux automation, and AI-driven projects. 
            Currently pursuing MCA with a focus on building scalable, innovative software solutions.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elegant hover:shadow-glow transition-all duration-300 group"
              onClick={() => window.open("https://linkedin.com/in/sumit-jakhal-62133b244/", "_blank")}
            >
              <Linkedin className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
              Connect on LinkedIn
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-soft hover:shadow-elegant transition-all duration-300 group"
              onClick={() => window.open("https://github.com/SumitDJakhal", "_blank")}
            >
              <Github className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
              View GitHub
            </Button>

            <Button
              variant="secondary"
              size="lg"
              className="shadow-soft hover:shadow-elegant transition-all duration-300 group"
              onClick={() => window.open("https://drive.google.com/file/d/1K3w8O3wTL_fOE6-ZIH1KcvtPm6sCyGwm/view?usp=sharing", "_blank")}
            >
              <Download className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
              Download Resume
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-8 mb-16"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">9.45</div>
              <div className="text-sm text-muted-foreground">CGPA (4th Sem)</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">7.61</div>
              <div className="text-sm text-muted-foreground">Overall CGPA</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">5+</div>
              <div className="text-sm text-muted-foreground">Projects</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          onClick={scrollToNext}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle"
        >
          <ChevronDown className="h-8 w-8 text-muted-foreground hover:text-primary transition-colors duration-200" />
        </motion.button>
      </div>

      {/* Floating elements for visual interest */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl"
      />
    </section>
  );
};