import { motion } from "framer-motion";
import { Users, Shield, Calendar, Trophy, BookOpen, Megaphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const LeadershipSection = () => {
  const activities = [
    {
      title: "Robotics Teaching Initiative",
      role: "Instructor & Mentor",
      period: "2022 - 2023",
      icon: BookOpen,
      description: "Led robotics education programs for students, teaching fundamentals of robotics, programming, and STEM concepts.",
      achievements: [
        "Taught 50+ students robotics fundamentals",
        "Developed curriculum for Arduino and sensor programming",
        "Organized hands-on workshops and competitions",
        "Mentored students in project development"
      ],
      skills: ["Teaching", "Robotics", "Arduino", "Project Management"],
      gradient: "from-blue-500/20 to-purple-500/20"
    },
    {
      title: "Cybercrime Awareness Seminars",
      role: "Speaker & Educator",
      period: "2022 - Present",
      icon: Shield,
      description: "Conducted awareness seminars on cybersecurity, digital safety, and cybercrime prevention for students and community members.",
      achievements: [
        "Delivered 10+ cybersecurity awareness sessions",
        "Educated 200+ individuals on digital safety",
        "Created awareness materials and presentations",
        "Collaborated with local authorities on cybercrime prevention"
      ],
      skills: ["Public Speaking", "Cybersecurity", "Education", "Community Outreach"],
      gradient: "from-red-500/20 to-orange-500/20"
    },
    {
      title: "Event Coordination & Management",
      role: "Event Coordinator",
      period: "2021 - Present",
      icon: Calendar,
      description: "Organized and coordinated various technical and cultural events, managing teams and ensuring successful execution.",
      achievements: [
        "Coordinated 15+ technical and cultural events",
        "Managed teams of 10-25 volunteers",
        "Handled budgets and resource allocation",
        "Achieved 95%+ attendee satisfaction rates"
      ],
      skills: ["Event Management", "Team Leadership", "Budget Planning", "Communication"],
      gradient: "from-green-500/20 to-teal-500/20"
    }
  ];

  const timeline = [
    { year: "2021", event: "Started Event Coordination", type: "leadership" },
    { year: "2022", event: "Began Robotics Teaching", type: "education" },
    { year: "2022", event: "First Cybersecurity Seminar", type: "awareness" },
    { year: "2023", event: "Advanced Leadership Roles", type: "growth" },
    { year: "2024", event: "Community Impact Recognition", type: "achievement" }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Leadership & Activities</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Beyond technical skills, I actively contribute to community education, awareness programs, 
            and leadership initiatives that make a positive impact.
          </p>
        </motion.div>

        {/* Main Activities */}
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-elegant hover:shadow-glow transition-all duration-300 border-border bg-card-gradient group hover:scale-105">
                <CardHeader>
                  <div className={`p-3 rounded-full bg-gradient-to-r ${activity.gradient} w-fit mb-4`}>
                    <activity.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      {activity.period}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                    {activity.title}
                  </CardTitle>
                  <p className="text-primary font-semibold">{activity.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {activity.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {activity.achievements.map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: idx * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <Trophy className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          {achievement}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Skills Developed:</h4>
                    <div className="flex flex-wrap gap-2">
                      {activity.skills.map((skill, idx) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <Badge variant="outline" className="text-xs border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-200">
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Card className="shadow-elegant border-border bg-card-gradient">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center text-foreground flex items-center justify-center gap-3">
                <Users className="h-6 w-6 text-primary" />
                Leadership Journey Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary/30" />
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative flex items-center gap-6 pb-6 last:pb-0"
                  >
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center relative z-10">
                      <div className="w-3 h-3 bg-primary-foreground rounded-full" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <Badge variant="outline" className="text-xs font-bold">
                          {item.year}
                        </Badge>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${
                            item.type === 'achievement' ? 'bg-green-500/20 text-green-600' :
                            item.type === 'leadership' ? 'bg-blue-500/20 text-blue-600' :
                            item.type === 'education' ? 'bg-purple-500/20 text-purple-600' :
                            'bg-orange-500/20 text-orange-600'
                          }`}
                        >
                          {item.type}
                        </Badge>
                      </div>
                      <p className="text-foreground font-medium">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};