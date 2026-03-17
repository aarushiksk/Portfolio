import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Seraph AI - A next gen AI SaaS application for Interview Preparation ",
    description:
      "Designed a sleek User Interface for realistic interview simulations using NextJS,NeonDB, Drizzle ORM,Shadcn, Clerk. Integrated Gemini Advanced-driven features such as resume-based interviews and detailed feedback mechanisms to personalize and enhance the interview preparation process. Implemented expert bots by fine tuning Mistral 7B and diverse interview rounds to provide more comprehensive feedbacks.",
    tags: ["NextJS", "NeonDB", "Drizzle ORM", "Shadcn", "Clerk", "Mistral 7B"],
    metrics: "92% satisfaction • 85% faster responses",
    image: "gradient-1",
    github: "https://seraph-ai-web.vercel.app/",
    demo: "https://seraph-ai-web.vercel.app/",
    featured: true,
  },
  {
    title: "Chest Adenocarcinoma Predictor Web App",
    description:
      " Utilized pretrained VGG-16 keras model to achieve an exceptional accuracy of 91.6% in predicting Adenocarcinoma form of chest cancer. Leveraged MLFlow to track and manage ML experiments enabling model versioning, logging and performance tracking, leveraged DVC to efficiently track data versions and manage dataset from the cloud.",
    tags: ["Keras", "MLFlow", "DVC", "Python"],
    metrics: "91.6% accuracy",
    image: "gradient-2",
    github: "https://github.com/aarushiksk/AdenoCarcinoma-Prediction",
    demo: "https://github.com/aarushiksk/AdenoCarcinoma-Prediction",
    featured: true,
  },
  {
    title: "PaperBreeze (Agentic RAG app)",
    description:
      "Developed a RAG agent that simplifies research papers using LangGraph for state management, FastAPI backend, and Guardrails AI for toxic language.",
    tags: ["PineCone", "FastAPI", "LangGraph", "LangChain", "Python"],
    metrics: "Fast and Efficient",
    image: "gradient-3",
    github: "https://github.com/aarushiksk/PaperBreeze",
    featured: false,
  },

];

const gradients: Record<string, string> = {
  "gradient-1": "from-primary/40 to-accent/40",
  "gradient-2": "from-secondary to-primary/30",
  "gradient-3": "from-accent/30 to-secondary",
  "gradient-4": "from-primary/30 to-secondary",
  "gradient-5": "from-secondary to-accent/30",
  "gradient-6": "from-accent/40 to-primary/30",
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 md:py-32" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Featured <span className="text-gradient">projects</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Real-world ML solutions that drive measurable business impact.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Image placeholder */}
              <div
                className={`h-48 bg-gradient-to-br ${gradients[project.image]} relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex gap-2">
                  {project.demo && (
                    <a
                      href={project.demo}
                      className="p-2 rounded-full bg-card/90 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                  <a
                    href={project.github}
                    className="p-2 rounded-full bg-card/90 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>
                <p className="text-sm font-semibold text-primary mb-4">
                  {project.metrics}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="group p-5 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradients[project.image]}`}
                />
                <a
                  href={project.github}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                  <Github size={16} className="text-muted-foreground" />
                </a>
              </div>
              <h3 className="font-display font-bold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {project.description}
              </p>
              <p className="text-xs font-semibold text-primary">
                {project.metrics}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;