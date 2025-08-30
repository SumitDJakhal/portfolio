import { motion } from "framer-motion";
import { Award, ExternalLink, Calendar, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const CertificationsSection = () => {
  const certifications = [
    {
      title: "Linux Administrator Certification",
      issuer: "Professional Linux Institute",
      status: "Completed",
      date: "2023",
      description: "Comprehensive certification covering Linux system administration, command line operations, and server management.",
      skills: ["Linux Commands", "System Administration", "Server Management", "Shell Scripting"],
      verified: false,
    },
    {
      title: "Getting Started with Artificial Intelligence",
      issuer: "IBM SkillsBuild",
      status: "Completed",
      date: "July 2025",
      description: "Professional certification in artificial intelligence fundamentals and practical applications.",
      skills: ["Machine Learning", "AI Development", "Data Science", "Neural Networks"],
      verified: true,
      certificateImage: "/lovable-uploads/4736d077-5919-441c-848e-f3a8a6d2c76a.png"
    },
    {
      title: "Data Structure and Algorithms using Java",
      issuer: "NPTEL (IIT Kharagpur)",
      status: "Completed",
      date: "Jul-Oct 2024",
      description: "12-week comprehensive course on data structures and algorithms with consolidated score of 47%.",
      skills: ["Data Structures", "Algorithms", "Java Programming", "Problem Solving"],
      verified: true,
      certificateImage: "/lovable-uploads/877223f2-27ac-45fb-8926-db708adff55a.png"
    },
    {
      title: "Alpha (DSA with Java)",
      issuer: "Apna College",
      status: "Completed", 
      date: "2024",
      description: "Complete Data Structures and Algorithms course with Java programming fundamentals.",
      skills: ["DSA", "Java", "Programming", "Problem Solving"],
      verified: true,
      certificateImage: "/lovable-uploads/ca6cb6d7-243c-4781-bf1e-a6d6e8366771.png"
    },
    {
      title: "Solutions Architecture Job Simulation",
      issuer: "AWS (Forage)",
      status: "Completed",
      date: "June 2025",
      description: "Practical tasks in designing simple, scalable, hosting architecture solutions.",
      skills: ["AWS", "Solutions Architecture", "Cloud Computing", "System Design"],
      verified: true,
      certificateImage: "/lovable-uploads/545932cf-3f73-4c8f-89d6-7067783bab23.png"
    },
    {
      title: "Desktop Voice Assistant Internship",
      issuer: "Aryuak Solutions Private Limited",
      status: "Completed",
      date: "Jan 25 - Jun 25, 2025",
      description: "Internship project focused on Desktop Voice Assistant development with SDLC engagement.",
      skills: ["Python", "Voice Recognition", "Desktop Applications", "SDLC"],
      verified: true,
      certificateImage: "/lovable-uploads/c53499da-490a-4870-8019-d2d3fd17603c.png"
    }
  ];

  const researchPapers = [
    {
      title: "LINUX VOICE ASSISTANT: TRANSFORMING DESKTOP COMPUTING WITH VOICE INTERACTION",
      journal: "International Research Journal Of Modernization In Engineering Technology And Science (IRJMETS)",
      date: "June 2025",
      volume: "Volume 07, Issue 06",
      paperId: "IRJMETS7060203841",
      impactFactor: "8.187",
      description: "Research paper on Linux voice assistant technology and its impact on desktop computing interaction.",
      verified: true,
      certificateImage: "/lovable-uploads/20a62a0c-d52a-4b59-9fe8-5b07f5076a7e.png"
    }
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
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Certifications</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Professional certifications and continuous learning achievements that demonstrate my commitment to staying current with industry standards and emerging technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-elegant hover:shadow-glow transition-all duration-300 border-border bg-card-gradient group hover:scale-105">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${
                        cert.status === "Completed" ? "bg-green-500/20" : "bg-yellow-500/20"
                      }`}>
                        <Award className={`h-6 w-6 ${
                          cert.status === "Completed" ? "text-green-600" : "text-yellow-600"
                        }`} />
                      </div>
                      <div>
                        <Badge 
                          variant={cert.status === "Completed" ? "default" : "secondary"}
                          className={cert.status === "Completed" ? "bg-green-500/20 text-green-700" : "bg-yellow-500/20 text-yellow-700"}
                        >
                          {cert.status}
                        </Badge>
                        {cert.verified && (
                          <div className="flex items-center gap-1 mt-1">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-xs text-green-600">Verified</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {cert.date}
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 mt-4">
                    {cert.title}
                  </CardTitle>
                  <p className="text-primary font-semibold">{cert.issuer}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Skills Gained:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, idx) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <Badge variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-200">
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {cert.verified && cert.certificateImage && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                      onClick={() => window.open(cert.certificateImage, "_blank")}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Certificate
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Research Papers Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Research Publications</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Published research papers contributing to the academic community and advancing knowledge in technology.
            </p>
          </div>

          <div className="grid gap-8 max-w-4xl mx-auto">
            {researchPapers.map((paper, index) => (
              <motion.div
                key={paper.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="shadow-elegant hover:shadow-glow transition-all duration-300 border-border bg-card-gradient group hover:scale-105">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full bg-blue-500/20">
                          <Award className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <Badge variant="default" className="bg-blue-500/20 text-blue-700">
                            Published
                          </Badge>
                          {paper.verified && (
                            <div className="flex items-center gap-1 mt-1">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span className="text-xs text-green-600">Verified</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {paper.date}
                      </div>
                    </div>
                    <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 mt-4">
                      {paper.title}
                    </CardTitle>
                    <p className="text-primary font-semibold">{paper.journal}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {paper.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <span className="font-semibold text-foreground">Volume: </span>
                        <span className="text-muted-foreground">{paper.volume}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Paper ID: </span>
                        <span className="text-muted-foreground">{paper.paperId}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Impact Factor: </span>
                        <Badge variant="outline" className="border-primary/30 text-primary">{paper.impactFactor}</Badge>
                      </div>
                    </div>

                    {paper.verified && paper.certificateImage && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                        onClick={() => window.open(paper.certificateImage, "_blank")}
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Publication Certificate
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};