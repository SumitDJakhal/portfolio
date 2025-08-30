import { motion } from "framer-motion";
import { Code, Database, Server, Cpu, Globe, Terminal, GitBranch, Cloud } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: [
        { name: "Java", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "Python", level: 88 },
        { name: "C++", level: 75 },
        { name: "Bash", level: 80 }
      ],
      gradient: "from-blue-500/20 to-indigo-500/20"
    },
    {
      title: "Frameworks & Libraries",
      icon: Globe,
      skills: [
        { name: "Spring Boot", level: 85 },
        { name: "Next.js", level: 82 },
        { name: "React.js", level: 88 },
        { name: "Express.js", level: 80 },
        { name: "Node.js", level: 83 }
      ],
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "Database & Storage",
      icon: Database,
      skills: [
        { name: "MongoDB", level: 80 },
        { name: "MySQL", level: 75 },
        { name: "PostgreSQL", level: 70 },
        { name: "Redis", level: 65 }
      ],
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "DevOps & Tools",
      icon: Server,
      skills: [
        { name: "Git", level: 88 },
        { name: "GitHub", level: 90 },
        { name: "Linux", level: 92 },
        { name: "Docker", level: 70 },
        { name: "CI/CD", level: 65 }
      ],
      gradient: "from-orange-500/20 to-red-500/20"
    },
    {
      title: "Core Concepts",
      icon: Cpu,
      skills: [
        { name: "Data Structures & Algorithms", level: 85 },
        { name: "Object-Oriented Programming", level: 90 },
        { name: "Microservices Architecture", level: 75 },
        { name: "System Design", level: 70 },
        { name: "API Development", level: 82 }
      ],
      gradient: "from-teal-500/20 to-cyan-500/20"
    },
    {
      title: "Emerging Technologies",
      icon: Cloud,
      skills: [
        { name: "Generative AI", level: 70 },
        { name: "Machine Learning", level: 65 },
        { name: "Cloud Computing", level: 68 },
        { name: "Automation", level: 85 }
      ],
      gradient: "from-yellow-500/20 to-amber-500/20"
    }
  ];

  const getSkillColor = (level: number) => {
    if (level >= 85) return "bg-green-500";
    if (level >= 70) return "bg-blue-500";
    return "bg-yellow-500";
  };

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
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Technical Skills</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise across various domains of software development, 
            from programming languages to emerging technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-elegant hover:shadow-glow transition-all duration-300 border-border bg-card-gradient group hover:scale-105">
                <CardHeader>
                  <div className={`p-3 rounded-full bg-gradient-to-r ${category.gradient} w-fit mb-4`}>
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-foreground">{skill.name}</span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              skill.level >= 85 ? "border-green-500/50 text-green-600" :
                              skill.level >= 70 ? "border-blue-500/50 text-blue-600" :
                              "border-yellow-500/50 text-yellow-600"
                            }`}
                          >
                            {skill.level}%
                          </Badge>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: skillIndex * 0.1, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className={`h-2 rounded-full ${getSkillColor(skill.level)} transition-all duration-300`}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Skills Legend */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-4 h-2 bg-green-500 rounded" />
              <span>Expert (85%+)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-2 bg-blue-500 rounded" />
              <span>Proficient (70-84%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-2 bg-yellow-500 rounded" />
              <span>Intermediate (50-69%)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};