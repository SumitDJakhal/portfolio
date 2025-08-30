import { motion } from "framer-motion";
import { GraduationCap, Target, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const AboutSection = () => {
  const aboutCards = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "Pursuing MCA with CGPA 9.45 (4th Sem), 7.61 overall. BSc Computer Science graduate with strong foundation in software development.",
    },
    {
      icon: Target,
      title: "Goals",
      description: "Aspiring to become a skilled backend engineer, specializing in scalable systems, microservices, and cloud technologies.",
    },
    {
      icon: BookOpen,
      title: "Interests",
      description: "Passionate about Linux automation, AI-driven projects, open-source development, and emerging technologies.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Profile Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:order-2"
          >
            <div className="relative">
              <div className="w-full max-w-sm md:max-w-md mx-auto">
                <img
                  src="/lovable-uploads/f06cb523-9070-4c46-bce0-77588d30aa21.png"
                  alt="Sumit Jakhal - About Me"
                  className="w-full h-auto rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-500 hover:scale-105"
                />
              </div>
              {/* Decorative elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-full blur-xl"
              />
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/10 rounded-full blur-xl"
              />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:order-1"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">About Me</h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a dedicated MCA student with a passion for backend development and innovative technology solutions. 
                My journey combines academic excellence with hands-on project experience, focusing on Linux systems, 
                AI integration, and scalable software architecture.
              </p>
              <p>
                With a strong foundation in computer science and a drive for continuous learning, I strive to create 
                solutions that make a meaningful impact. My experience spans from voice assistant development to 
                custom ROM creation, always pushing the boundaries of what's possible.
              </p>
              <p>
                When I'm not coding, you'll find me teaching robotics to students, conducting cybersecurity awareness 
                seminars, or coordinating tech events. I believe in giving back to the community and sharing knowledge 
                to inspire the next generation of developers.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {aboutCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-soft hover:shadow-elegant transition-all duration-300 border-border bg-card-gradient group hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                      <card.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{card.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{card.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Personal statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="max-w-4xl mx-auto shadow-elegant border-border bg-card-gradient">
            <CardContent className="p-8">
              <blockquote className="text-xl text-muted-foreground italic leading-relaxed">
                "I believe in the power of technology to solve real-world problems. My goal is to contribute to 
                innovative projects that make a meaningful impact while continuously learning and growing as a developer."
              </blockquote>
              <div className="mt-4 text-primary font-semibold">— Sumit Jakhal</div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};